import { useState } from 'react';
import { Button } from '../../components/Button';
import { Reply } from '../../components/Reply';
import { EMAIL } from '../../content';
import { submit } from '../../lib/forms';

export function Tips() {
  const [reply, setReply] = useState(null);
  const bad = reply?.kind === 'bad' && reply.field;

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget, input = form.elements.email, email = input.value.trim();
    if (!input.checkValidity()) {
      setReply({ kind: 'bad', field: true, text: 'That address looks incomplete. Write it as name@business.com.' });
      input.focus();
      return;
    }
    const result = await submit(form, 'Send me tips', `Please add ${email} to the kmglobal tips list.`);
    if (result === 'sent') form.reset();
    setReply({
      sent: { kind: 'good', text: `Thanks. Tips will go to ${email}.` },
      mail: { kind: 'good', text: `Your email app should open with the request ready to send. If it does not, write to ${EMAIL}.` },
      failed: { kind: 'bad', text: `That did not go through. Try again in a minute, or write to ${EMAIL}.` },
    }[result]);
  };

  return (
    <section className="tips">
      <div className="container split">
        <h2 className="h2">Get simple tips on business branding and useful tech</h2>
        <form onSubmit={onSubmit} noValidate>
          <label htmlFor="tips-email">Your work email</label>
          <div className="field-row">
            <input id="tips-email" name="email" className="field" type="email" autoComplete="email" placeholder="name@business.com" required aria-invalid={bad || undefined} />
            <Button type="submit">Subscribe</Button>
          </div>
          <Reply reply={reply} />
        </form>
      </div>
    </section>
  );
}
