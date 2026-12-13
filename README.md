# Subomi & Damilola: wedding invitation, RSVP, entry passes and Guest Desk
**#TheOOSTORY · For His Glory · Saturday, 2 January 2027 · Wedding ceremony 10:00 AM · Reception 12:00 noon, Apata Memorial High School, Isolo, Lagos (only the reception venue is shown on the site)**

This folder is a plain website. No building, no installing. Upload it to a host and it works.

## 1. What each file is
| File | What it does |
|---|---|
| `index.html` | The invitation page guests see |
| `styles.css` | Colours (Mauve, Burgundy, Cream, White) and layout. The colours are at the very top |
| `script.js` | **The CONFIG box at the top holds every detail** (names, date, venue, order of the day, FAQ, gift account, contacts, story, music) |
| `qr.js` | Makes the QR code in the browser (nothing to install) |
| `admin.html` | The **Guest Desk** (private page: guest list, seats, WhatsApp reminders, check-in scanner, memory approvals) |
| `google-apps-script.gs` | The code that goes into your Google Sheet. It saves RSVPs and pictures |
| `assets/` | Photos, flowers, music, favicon, share image |

## 2. Change details
Open `script.js` in any text editor. Only change what is **between the quotes** inside the CONFIG box at the top. Items marked `TO CONFIRM` or `ASSUMED` need your real details (see section 10).

## 3. Set your two passcodes
You choose these. I did not invent any. Use long phrases with several words (for example four unrelated words and a number). The Guest Desk shows guest names and phone numbers, so short or guessable passcodes are a real risk.
- **TEMPORARY:** both passcodes are currently `GOC123` (as requested). That is weak and guessable, and while both are the same every login has admin access. Change `ADMIN_KEY` and `USHER_KEY` in `google-apps-script.gs` before the ushers get the link, then deploy a New version.
- Admin sees everything. Usher sees only the check-in screen (no guest list, no phone numbers).

## 4. Create the Sheet and turn on RSVPs (client's Google account)
1. Sign in with the Google account that should **own** everything. Create a new Google Sheet.
2. **Extensions > Apps Script**. Delete the sample code. Paste all of `google-apps-script.gs` (with your passcodes set). Save.
3. Select **setupWedding** in the toolbar and press **Run**. Click Review permissions, choose the account, Advanced > Go to project (unsafe) > Allow. This is what lets the site save pictures to Google Drive.
4. **Deploy > New deployment > Web app.** Execute as: **Me**. Who has access: **Anyone**. Deploy. Allow the permissions when asked (the memory wall needs permission to save pictures to Google Drive).
5. Copy the **Web app URL** (ends in `/exec`). Paste it into **two** places:
   - `script.js`: `CONFIG.rsvp.endpoint`
   - `admin.html`: the `CFG` box at the bottom, `endpoint`
6. Opening that URL in a browser should show: *RSVP endpoint is live*.

> **Every time `google-apps-script.gs` changes:** Deploy > Manage deployments > pencil (Edit) > Version: **New version** > Deploy. Changes do not go live otherwise.

The sheet creates two tabs by itself: **RSVPs** (Received, Name, Phone, Attending, Guests, Message, Code, Checked in, Reminded, Seat) and **Memories**.

## 5. Publish
Repository: `https://github.com/GOCPortfolio/o-o-2027.git`. Upload all files to it, then Settings > Pages > Deploy from branch `main`, folder `/ (root)`.
**ASSUMED live address:** `https://gocportfolio.github.io/o-o-2027/`. If yours is different, change it in **all** of these, or WhatsApp previews will break:
- `index.html`: `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image` (4 places)
- `script.js`: `CONFIG.site.url`
- `admin.html`: `CFG.site`

## 6. Sending invitations
- General link: your live address.
- Personal link: add `?guest=Name`, e.g. `https://…/o-o-2027/?guest=Aunty%20Joy` (use `%20` for spaces). It greets the guest on the envelope and invitation and pre-fills the RSVP name.
- For testing, add `?nointro` to skip the envelope. `?now=2027-01-02T10:00:00%2B01:00` pretends it is the wedding time.
- The envelope opens on a tap, then music starts (phones will not play sound until the guest taps). A speaker button mutes it.

## 7. RSVP deadline and entry pass
**RSVP closes at the end of 25 December 2026 (Lagos time).** A countdown shows above the form; afterwards the form is replaced by a polite "RSVP is now closed" message with the WhatsApp and Call buttons, and guests who already RSVP'd can still open their pass. Change it in `CONFIG.rsvp.deadlineISO` (set `''` for no deadline). The deadline is checked on the guest's phone, so a wrong phone clock can show the wrong state; late RSVPs that still get through will appear in the Sheet as normal.

Guests who accept get a unique QR pass (`OO-` + 8 characters) on screen, with **Save pass as image**. Declines get no pass. The QR holds only the code, no personal data. Returning guests on the same phone see "I have already RSVP'd: show my entry pass".
**Anyone who RSVPs before you add a feature, or whose phone cleared its storage, may have no pass.** Find their row in the Sheet; if the Code column is empty, type any code in the format `OO-` + 8 letters/digits (no 0, 1, O, I) and send them the code to show the usher by typing it in.

## 8. Memory Wall (guests add pictures)
Guests choose up to 4 pictures; they are shrunk on their phone and saved to a Google Drive folder, and listed in the **Memories** tab as *Pending*. Nothing is shown publicly until you press **Approve** in Guest Desk > Memories. Hide removes it again. If your Google account blocks "anyone with the link" sharing for Drive, approved pictures will not show.

## 9. On the day: Guest Desk
Open `admin.html` on your site. Sign in with the **usher** passcode on the usher's phone (https is required for the camera).
- **Check-in > Start camera.** Green = welcome (name, party size, seat). Orange = already checked in (shows when). Red = not found.
- If the camera fails, type the code and press Enter. Always works.
- Admin passcode: guest list, search and filters, seat boxes (save when you tap away), **Send reminder** (opens WhatsApp ready to send and stamps the Reminded column), arrivals progress.
- Sheet fallback: the **Wedding > Check in a guest** menu in the Google Sheet.

**Checklist:** passcodes set and different · script re-deployed as a New version · both endpoint URLs pasted · test RSVP and a test scan with a phone · seats entered · ushers have the usher passcode and a charged phone · spare typed-code list printed from the Sheet · photos approved.

## 10. Assumptions and things still to do
- **ASSUMED** live address `https://gocportfolio.github.io/o-o-2027/` (from your repository name).
- **ASSUMED** event length 6 hours (calendar entry only). Order of the day: Wedding Ceremony 10:00 AM to 12:00 noon at the church; **ASSUMED** the engagement and the reception are together at Apata Memorial High School from 12:00 noon.
- **ASSUMED** hero photo = the standing full-length shot; envelope card = the close portrait; 5 story photos chosen by me. Swap files in `assets/` (same names) to change.
- Max 4 guests per RSVP (`CONFIG.rsvp.maxGuests`); set `askGuests:false` for invitation-only.
- **ASSUMED** gift message wording, and the title "Comfort and strength" for the third story beat.
- **TO CONFIRM:** parents' names (not used: the card says "With the consent and blessings of both families"), Father of the Day (section hidden until filled), vendors (hidden until filled), parking, accommodation, website developer credit, passcodes, hosting address.
- The top corner of each photo was trimmed slightly; photography credit to 703 Media is in the page and footer.
- Music: Calum Scott, "Biblical" (`assets/music.mp3`). It is a commercial recording; public posting may need a licence. Delete the file and set `CONFIG.music.src` to `''` to switch it off.
- Not tested live: the real Apps Script and a real phone camera. Test both before the day (section 9 checklist).

## 11. Extras
- **Guest list download:** Guest Desk > Guests > **Download guest list (CSV)** (admin only). Opens in Excel or Google Sheets.
- **Delete a guest:** Guest Desk > Guests > **Delete** beside any guest (admin only; asks you to confirm). The row is removed from the **RSVPs** tab and a copy is kept in a **Deleted** tab of the Sheet, so nothing is lost by accident. The script must be re-deployed as a **New version** for this to work.
- **Memory Wall downloads:** each approved picture has a download button, and the full-size viewer has a **Download picture** button.
- **Aso Ebi, Cap & Gele notice** appears under the RSVP (`CONFIG.asoEbi`): contact 0813 946 0144, deadline 15th of December.
- **Credit:** the FAQ "Who created this beautiful wedding website?" has a button that opens WhatsApp +234 802 713 4537. The Vendors section stays hidden until `CONFIG.vendors` has entries.
