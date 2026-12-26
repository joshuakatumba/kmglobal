import { useEffect, useState } from 'react';
import { BorderBeam } from '@/components/magicui/border-beam';
import { Button } from '../components/Button';
import { Mail } from 'lucide-react';
import { Photo } from '../components/Photo';
import { Reply } from '../components/Reply';
import { EMAIL } from '../content';
import { submit } from '../lib/forms';
import { store } from '../lib/utils';

export function Contact() {
  const [message, setMessage] = useState('');
  const [invalid, setInvalid] = useState([]);
  const [reply, setReply] = useState(null);
  const [busy, setBusy] = useState(false);
  const [focused, setFocused] = useState(false);

  // the name typed into the light sign on the home page
  useEffect(() => {
    const name = store.get('km-business');
    if (name) setMessage(`My business is called ${name}. `);
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const wrong = [...form.querySelectorAll('.field')].filter((f) => !f.checkValidity());
    setInvalid(wrong.map((f) => f.name));
    if (wrong.length) {
      setReply({ kind: 'bad', text: 'Please fill in every field. The email needs to look like name@business.com.' });
      wrong[0].focus();
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    setBusy(true);
    const result = await submit(form, `Message from ${d.full_name}`, `${d.message}\n\n${d.full_name}\n${d.email}\n${d.contact}`);
    setBusy(false);
    if (result === 'sent') { form.reset(); setMessage(''); store.set('km-business', ''); }
    setReply({
      sent: { kind: 'good', text: `Thanks, ${d.full_name}. We got your message and will reply by email.` },
      mail: { kind: 'good', text: `Your email app should open with your message ready to send. If it does not, write to ${EMAIL}.` },
      failed: { kind: 'bad', text: `We could not send your message right now. Please try again or email ${EMAIL}.` },
    }[result]);
  };

  const field = (name) => ({ id: name, name, className: 'field', required: true, 'aria-invalid': invalid.includes(name) || undefined });

  return (
    <section className="contact">
      <div className="container contact-layout">
        <div className="contact-info">
          <h1 className="h1">Send us a message</h1>
          <a href={`mailto:${EMAIL}`} className="contact-mail"><span className="icon-chip"><Mail aria-hidden="true" /></span>{EMAIL}</a>
          <Photo name="message" framed ratio={4 / 3} sizes="(min-width: 900px) 460px, 90vw" />
        </div>
        <div className="form-card" onFocus={() => setFocused(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}>
          <form onSubmit={onSubmit} noValidate aria-label="Contact form">
            <div><label htmlFor="full_name">Full name</label><input {...field('full_name')} type="text" autoComplete="name" /></div>
            <div className="form-pair">
              <div><label htmlFor="email">Email</label><input {...field('email')} type="email" inputMode="email" autoCapitalize="none" autoComplete="email" /></div>
              <div><label htmlFor="contact">Phone</label><input {...field('contact')} type="tel" inputMode="tel" autoComplete="tel" /></div>
            </div>
            <div><label htmlFor="message">Message</label><textarea {...field('message')} value={message} onChange={(e) => setMessage(e.target.value)} /></div>
            <Button type="submit" disabled={busy}>Send message</Button>
            <Reply reply={reply} />
          </form>
          {focused && <BorderBeam size={180} duration={7} borderWidth={4} colorFrom="#ffde56" colorTo="#2e2aeb" />}
        </div>
      </div>
    </section>
  );
}
