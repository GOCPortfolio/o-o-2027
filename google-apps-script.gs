/**
 * RSVP collector, entry-pass check-in and memory wall for the Subomi & Damilola wedding site.
 *
 * HOW TO USE (details in README.md):
 *  1. Create a Google Sheet with the client's Google account.
 *  2. Extensions > Apps Script. Delete what is there and paste this whole file.
 *  3. Set the two passcodes below (ADMIN_KEY, USHER_KEY). Make them long and different.
 *  4. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 *  5. Paste the Web app URL (ends in /exec) into script.js (CONFIG.rsvp.endpoint) and admin.html (CFG.endpoint).
 *  6. Every time you change this file: Deploy > Manage deployments > Edit > New version > Deploy.
 *
 * Sheet tabs created automatically:
 *   RSVPs     Received | Name | Phone | Attending | Guests | Message | Code | Checked in | Reminded | Seat
 *   Memories  Received | Name | Caption | File ID | Status   (pictures guests upload; Status Pending/Approved/Hidden)
 *   Deleted   a safety copy of every guest removed from the Guest Desk (Deleted at + the original row)
 */
var SHEET_NAME = 'RSVPs';
var MEM_SHEET = 'Memories';
var HEADERS = ['Received', 'Name', 'Phone', 'Attending', 'Guests', 'Message', 'Code', 'Checked in', 'Reminded', 'Seat'];
var MEM_HEADERS = ['Received', 'Name', 'Caption', 'File ID', 'Status'];
var COL_CODE = 7, COL_CHECKED = 8, COL_REMINDED = 9, COL_SEAT = 10;
var MAX_MEMORIES = 400;                 // safety limit on stored pictures
var MAX_IMAGE_BYTES = 2500000;          // about 2.5 MB per picture after the browser has shrunk it

// Passcodes for the Guest Desk (admin.html). YOU choose them: long phrases, different from each other.
// ADMIN sees everything. USHER can only check guests in. The Guest Desk refuses to open while either still says CHANGE-ME.
// TEMPORARY: both set to GOC123 for now. Change them before you share the Guest Desk with ushers.
// While both are the same, anyone who signs in gets ADMIN access (the usher screen is not restricted).
var ADMIN_KEY = 'GOC123';
var USHER_KEY = 'GOC123';
var CODE_RE = /^OO-[A-HJ-NP-Z2-9]{8}$/;

// Stops spreadsheet formulas such as =HYPERLINK(...) being run from a guest's text.
function safe_(v) {
  v = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim();
  if (v.length > 500) v = v.slice(0, 500);
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

function makeCode_() {
  var A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = 'OO-';
  for (var i = 0; i < 8; i++) s += A.charAt(Math.floor(Math.random() * A.length));
  return s;
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  // Create the header row, or bring an older sheet up to date (adds any missing columns).
  var have = sheet.getLastRow() === 0 ? [] : sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  if (have.join('|') !== HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  sheet.getRange(1, 3, Math.max(sheet.getMaxRows(), 2), 1).setNumberFormat('@');   // Phone column stays plain text
  return sheet;
}

function getMemSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(MEM_SHEET) || ss.insertSheet(MEM_SHEET);
  var have = sheet.getLastRow() === 0 ? [] : sheet.getRange(1, 1, 1, MEM_HEADERS.length).getValues()[0];
  if (have.join('|') !== MEM_HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, MEM_HEADERS.length).setValues([MEM_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function getDeletedSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Deleted');
  if (!sheet) {
    sheet = ss.insertSheet('Deleted');
    sheet.getRange(1, 1, 1, HEADERS.length + 1).setValues([['Deleted at'].concat(HEADERS)]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheet.getRange(1, 4, sheet.getMaxRows(), 1).setNumberFormat('@');   // Phone column (shifted by one) stays text
  }
  return sheet;
}

function memFolder_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('MEM_FOLDER');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) { /* recreate below */ } }
  var f = DriveApp.createFolder('Subomi & Damilola wedding memories');
  props.setProperty('MEM_FOLDER', f.getId());
  return f;
}

function findCodeRow_(sheet, code) {
  var last = sheet.getLastRow();
  if (last < 2) return 0;
  var vals = sheet.getRange(2, COL_CODE, last - 1, 1).getValues();
  for (var i = 0; i < vals.length; i++) if (String(vals[i][0]).toUpperCase() === code) return i + 2;
  return 0;
}

function ok_(msg) { return ContentService.createTextOutput(msg).setMimeType(ContentService.MimeType.TEXT); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function iso_(d) { try { return d ? new Date(d).toISOString() : ''; } catch (e) { return ''; } }

/* ---------------- RUN THIS ONCE after pasting the script ----------------
 * Select "setupWedding" in the toolbar and press Run. Google asks you to allow access
 * (Sheets and Drive). This creates the RSVPs tab, the Memories tab and the Drive folder for guest pictures. */
function setupWedding() {
  getSheet_();
  getMemSheet_();
  var f = memFolder_();
  Logger.log('Ready. Pictures will be saved in the Drive folder: ' + f.getName());
}

/* ---------------- POST: RSVPs and memory uploads (from the website) ---------------- */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (data.website) return ok_('ignored');                      // honeypot field was filled: a bot
    if (data.type === 'memory') return saveMemory_(data);

    var sheet = getSheet_();
    var attending = safe_(data.attending);

    // Only guests who accept get a code. Use the one the website made (it is already on their QR code).
    var code = '';
    if (attending === 'Joyfully accept') {
      code = String(data.code || '').toUpperCase().trim();
      if (!CODE_RE.test(code)) code = makeCode_();               // site did not send a valid one
      if (findCodeRow_(sheet, code)) return ok_('duplicate');    // same submission sent twice: keep the first
    }

    var row = sheet.getLastRow() + 1;
    sheet.getRange(row, 3).setNumberFormat('@');                  // text format keeps the leading zero in phone numbers
    sheet.getRange(row, 1, 1, HEADERS.length).setValues([[
      new Date(),
      safe_(data.name),
      safe_(data.phone),
      attending,
      Number(data.guests) || 0,
      safe_(data.message),
      code,
      '',
      '',
      ''
    ]]);
    return ok_('saved');
  } catch (err) {
    return ok_('error');
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function saveMemory_(data) {
  var mem = getMemSheet_();
  if (mem.getLastRow() - 1 >= MAX_MEMORIES) return ok_('full');
  if (String(data.mime) !== 'image/jpeg') return ok_('type');
  var bytes = Utilities.base64Decode(String(data.image || ''));
  if (!bytes || bytes.length < 500 || bytes.length > MAX_IMAGE_BYTES) return ok_('size');
  if (bytes[0] !== -1 || bytes[1] !== -40) return ok_('type');   // JPEG files begin with FF D8
  var stamp = Utilities.formatDate(new Date(), 'Africa/Lagos', 'yyyyMMdd-HHmmss');
  var blob = Utilities.newBlob(bytes, 'image/jpeg', 'memory-' + stamp + '-' + Math.floor(Math.random() * 1e6) + '.jpg');
  var file = memFolder_().createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  mem.appendRow([new Date(), safe_(data.name).slice(0, 60), safe_(data.caption).slice(0, 140), file.getId(), 'Pending']);
  return ok_('saved');
}

/* ---------------- GET: Guest Desk API ---------------- */
function role_(k) {
  k = String(k || '');
  // refuse to authenticate while a passcode is still the CHANGE-ME placeholder
  if (ADMIN_KEY.indexOf('CHANGE-ME') !== -1 || USHER_KEY.indexOf('CHANGE-ME') !== -1) return '';
  if (k && k === ADMIN_KEY) return 'admin';
  if (k && k === USHER_KEY) return 'usher';
  return '';
}

// ?action=auth|list|checkin|remind|seat|memlist|memstatus&key=PASSCODE   (and the public ?action=memories)
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (!p.action) return ok_('RSVP endpoint is live');
  if (p.action === 'memories') return publicMemories_();
  var role = role_(p.key);
  if (!role) return json_({ ok: false, error: 'auth' });
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    if (p.action === 'auth') return json_({ ok: true, role: role });
    var sheet = getSheet_();
    if (p.action === 'checkin') return json_(checkinCode_(sheet, p.code));
    if (role !== 'admin') return json_({ ok: false, error: 'auth' });
    if (p.action === 'list') {
      var last = sheet.getLastRow();
      var vals = last < 2 ? [] : sheet.getRange(2, 1, last - 1, HEADERS.length).getValues();
      return json_({ ok: true, rows: vals.map(function (v, i) {
        return { id: i + 2, received: iso_(v[0]), name: v[1], phone: String(v[2]), attending: v[3], guests: v[4], message: v[5], code: v[6], checkedIn: iso_(v[7]), reminded: iso_(v[8]), seat: v[9] };
      }) });
    }
    if (p.action === 'remind') {
      var n = Number(p.row);
      if (!(n >= 2 && n <= sheet.getLastRow())) return json_({ ok: false, error: 'row' });
      var t = new Date();
      sheet.getRange(n, COL_REMINDED).setValue(t).setNumberFormat('d MMM yyyy, h:mm a');
      return json_({ ok: true, at: t.toISOString() });
    }
    if (p.action === 'seat') {
      var m = Number(p.row);
      if (!(m >= 2 && m <= sheet.getLastRow())) return json_({ ok: false, error: 'row' });
      var seat = safe_(p.seat).slice(0, 30);
      sheet.getRange(m, COL_SEAT).setNumberFormat('@').setValue(seat);
      return json_({ ok: true, seat: seat });
    }
    if (p.action === 'delete') {
      // Removes one guest row. The Guest Desk sends the name and received time it is looking at; if the row
      // has moved or changed since the list was loaded, nothing is deleted. A copy is kept in the Deleted tab.
      var dr = Number(p.row);
      if (!(dr >= 2 && dr <= sheet.getLastRow())) return json_({ ok: false, error: 'changed' });
      var rv = sheet.getRange(dr, 1, 1, HEADERS.length).getValues()[0];
      if (String(rv[1]) !== String(p.name || '') || iso_(rv[0]) !== String(p.received || '')) return json_({ ok: false, error: 'changed' });
      getDeletedSheet_().appendRow([new Date()].concat(rv));
      sheet.deleteRow(dr);
      return json_({ ok: true });
    }
    if (p.action === 'memlist') {
      var ms = getMemSheet_(), ml = ms.getLastRow();
      var mv = ml < 2 ? [] : ms.getRange(2, 1, ml - 1, MEM_HEADERS.length).getValues();
      return json_({ ok: true, rows: mv.map(function (v, i) {
        return { id: i + 2, received: iso_(v[0]), name: v[1], caption: v[2], fileId: v[3], status: v[4] };
      }) });
    }
    if (p.action === 'memstatus') {
      var ms2 = getMemSheet_(), r2 = Number(p.row), st = String(p.status);
      if (!(r2 >= 2 && r2 <= ms2.getLastRow()) || ['Approved', 'Hidden', 'Pending'].indexOf(st) < 0) return json_({ ok: false, error: 'row' });
      ms2.getRange(r2, 5).setValue(st);
      return json_({ ok: true, status: st });
    }
    return json_({ ok: false, error: 'action' });
  } catch (err) {
    return json_({ ok: false, error: 'server' });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// Shared by the Guest Desk scanner and the Wedding menu. Call it only while holding the script lock.
function checkinCode_(sheet, raw) {
  var code = String(raw || '').toUpperCase().replace(/\s+/g, '');
  var row = CODE_RE.test(code) ? findCodeRow_(sheet, code) : 0;
  if (!row) return { ok: true, status: 'notfound' };
  var r = sheet.getRange(row, 1, 1, HEADERS.length).getValues()[0];
  if (r[COL_CHECKED - 1]) return { ok: true, status: 'already', name: r[1], guests: r[4], seat: r[COL_SEAT - 1], at: iso_(r[COL_CHECKED - 1]) };
  var now = new Date();
  sheet.getRange(row, COL_CHECKED).setValue(now).setNumberFormat('d MMM yyyy, h:mm a');
  sheet.getRange(row, 1, 1, HEADERS.length).setBackground('#d9ead3');
  return { ok: true, status: 'checked', name: r[1], guests: r[4], seat: r[COL_SEAT - 1], at: now.toISOString() };
}

function publicMemories_() {
  try {
    var ms = getMemSheet_(), ml = ms.getLastRow();
    var mv = ml < 2 ? [] : ms.getRange(2, 1, ml - 1, MEM_HEADERS.length).getValues();
    var items = [];
    for (var i = mv.length - 1; i >= 0 && items.length < 60; i--) {
      if (mv[i][4] === 'Approved') items.push({ id: mv[i][3], name: mv[i][1], caption: mv[i][2] });
    }
    return json_({ ok: true, items: items });
  } catch (err) {
    return json_({ ok: false, error: 'server' });
  }
}

/* ---------------- Day-of check-in (from the Google Sheet on a laptop or tablet) ---------------- */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Wedding').addItem('Check in a guest', 'checkIn').addToUi();
}

function checkIn() {
  var ui = SpreadsheetApp.getUi();
  var ask = ui.prompt('Check in a guest', 'Scan the QR code or type the code (for example OO-K7M4Q9XP):', ui.ButtonSet.OK_CANCEL);
  if (ask.getSelectedButton() !== ui.Button.OK) return;
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  var res;
  try { res = checkinCode_(getSheet_(), ask.getResponseText()); } finally { try { lock.releaseLock(); } catch (x) {} }
  if (res.status === 'notfound') { ui.alert('NOT FOUND', 'No RSVP has that code. Check the code or look the guest up by name.', ui.ButtonSet.OK); return; }
  var who = res.name + ' (admits ' + res.guests + (res.guests === 1 ? ' guest)' : ' guests)') + (res.seat ? '\nSeat: ' + res.seat : '\nNo seat assigned yet');
  if (res.status === 'already') {
    ui.alert('ALREADY CHECKED IN', who + '\nwas checked in at ' + Utilities.formatDate(new Date(res.at), Session.getScriptTimeZone(), 'd MMM yyyy, h:mm a') + '.', ui.ButtonSet.OK);
    return;
  }
  ui.alert('WELCOME', who + '\nis now checked in.', ui.ButtonSet.OK);
}
