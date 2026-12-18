// Goggins website forms: emails each enquiry or sign-up to info@gogginspub.com,
// and saves mailing-list sign-ups in a Google Sheet called "Goggins website mailing list".
//
// One-time setup, signed in to the pub's Google account:
// 1. Go to script.google.com and press New project.
// 2. Delete what is there, paste in all of this, and press Save.
// 3. Press Deploy > New deployment. Click the gear next to "Select type" and pick Web app.
//    Execute as: Me. Who has access: Anyone. Press Deploy.
// 4. Google asks you to authorise it: pick the account and allow. (If it says the app isn't
//    verified, press Advanced, then Go to the project. It is your own script.)
// 5. Copy the Web app URL and send it over. That is the only thing the website needs.

const TO = 'info@gogginspub.com';
const MAX_PER_HOUR = 30; // spam guard

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const email = String(d.email || '').trim().slice(0, 200);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return out({ ok: false });

    const cache = CacheService.getScriptCache();
    const count = Number(cache.get('count') || 0);
    if (count >= MAX_PER_HOUR) return out({ ok: false });
    cache.put('count', String(count + 1), 3600);

    const kind = String(d.kind || 'Enquiry').slice(0, 60);
    const name = String(d.name || '').slice(0, 100);
    const lines = (Array.isArray(d.lines) ? d.lines : []).slice(0, 20).map(function (l) { return String(l).slice(0, 2000); });

    MailApp.sendEmail({
      to: TO,
      replyTo: email,
      name: 'Goggins website',
      subject: 'Website: ' + kind + (name ? ' from ' + name : ''),
      body: lines.join('\n') + '\n\nSent from the form on gogginspub.com. Press reply to answer ' + (name || 'them') + '.',
    });

    if (kind === 'Mailing list signup') {
      try { saveSignup(name, email); } catch (err) { /* the email has gone; the sheet is a bonus */ }
    }
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false });
  }
}

function saveSignup(name, email) {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('sheet');
  let ss;
  if (id) {
    ss = SpreadsheetApp.openById(id);
  } else {
    ss = SpreadsheetApp.create('Goggins website mailing list');
    ss.getSheets()[0].appendRow(['Date', 'Name', 'Email']);
    props.setProperty('sheet', ss.getId());
  }
  const safe = function (s) { return /^[=+\-@]/.test(s) ? "'" + s : s; };
  ss.getSheets()[0].appendRow([new Date(), safe(name), safe(email)]);
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
