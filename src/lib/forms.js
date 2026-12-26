import { EMAIL, FORM_ENDPOINT } from '../content';

/** Sends the form, or opens the visitor's email app when no address is set in content.js. Returns 'sent', 'mail' or 'failed'. */
export async function submit(form, subject, body) {
  if (!FORM_ENDPOINT) {
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return 'mail';
  }
  try {
    const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    return res.ok ? 'sent' : 'failed';
  } catch { return 'failed'; }
}
