'use strict';

const CONTACT_EMAIL = 'solutions@kmglobal.com';

/**
 * mobile navigation
 */

const navbar = document.querySelector('[data-navbar]');
const navTogglers = document.querySelectorAll('[data-nav-toggler]');
const navbarLinks = document.querySelectorAll('[data-nav-link]');
const overlay = document.querySelector('[data-overlay]');
const openBtn = document.querySelector('.nav-open-btn');

const setNav = function (open) {
  navbar.classList.toggle('active', open);
  overlay.classList.toggle('active', open);
  if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
  if (open) navbar.querySelector('.nav-close-btn')?.focus();
};

navTogglers.forEach((btn) => btn.addEventListener('click', () => setNav(!navbar.classList.contains('active'))));
navbarLinks.forEach((link) => link.addEventListener('click', () => setNav(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navbar.classList.contains('active')) {
    setNav(false);
    openBtn?.focus();
  }
});

/**
 * header hairline and back-to-top button after 80px of scroll
 */

const header = document.querySelector('[data-header]');
const backTopBtn = document.querySelector('[data-back-top-btn]');

const onScroll = function () {
  const scrolled = window.scrollY > 80;
  header.classList.toggle('active', scrolled);
  backTopBtn.classList.toggle('active', scrolled);
};

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/**
 * open the visitor's email app with the message filled in
 * (used while a form has no endpoint, so nothing is ever claimed as sent when it was not)
 */

const openMail = function (subject, body) {
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

/**
 * tips sign-up (home)
 */

document.querySelectorAll('[data-signup-form]').forEach((form) => {
  const input = form.querySelector('input[type="email"]');
  const help = form.querySelector('[data-form-help]');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const ok = input.checkValidity();
    input.toggleAttribute('aria-invalid', !ok);
    if (!ok) {
      input.setAttribute('aria-describedby', help.id);
      help.textContent = 'That address looks incomplete. Write it as name@business.com.';
      input.focus();
      return;
    }

    const endpoint = form.dataset.formEndpoint?.trim();

    if (!endpoint) {
      openMail('Send me tips', `Please add ${input.value.trim()} to the KM Global tips list.`);
      help.textContent = 'Your email app should open with the request ready to send.';
      return;
    }

    try {
      const response = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Subscribe failed');
      help.textContent = `Thanks. Tips will go to ${input.value.trim()}.`;
      form.reset();
    } catch (error) {
      help.textContent = `That did not go through. Try again in a minute, or write to ${CONTACT_EMAIL}.`;
    }
  });
});

/**
 * contact form
 */

const contactForm = document.querySelector('[data-application-form]');
const contactStatus = document.querySelector('[data-application-status]');

if (contactForm && contactStatus) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const fields = [...contactForm.querySelectorAll('.form-control')];
    let firstInvalid = null;
    fields.forEach((field) => {
      const ok = field.checkValidity();
      field.toggleAttribute('aria-invalid', !ok);
      if (!ok && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      contactStatus.className = 'form-status is-error';
      contactStatus.textContent = 'Please fill in every field. The email needs to look like name@business.com.';
      firstInvalid.focus();
      return;
    }

    const formData = new FormData(contactForm);
    const fullName = String(formData.get('full_name')).trim();
    const endpoint = contactForm.dataset.formEndpoint?.trim();

    if (!endpoint) {
      openMail(
        `Message from ${fullName}`,
        `${formData.get('message')}\n\n${fullName}\n${formData.get('email')}\n${formData.get('contact')}`
      );
      contactStatus.className = 'form-status is-success';
      contactStatus.textContent = `Your email app should open with your message ready to send. If it does not, write to ${CONTACT_EMAIL}.`;
      return;
    }

    const submitBtn = contactForm.querySelector('[type="submit"]');
    submitBtn.disabled = true;

    try {
      const response = await fetch(endpoint, { method: 'POST', body: formData, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Submission failed');
      contactStatus.className = 'form-status is-success';
      contactStatus.textContent = `Thanks, ${fullName}. We got your message and will reply by email.`;
      contactForm.reset();
    } catch (error) {
      contactStatus.className = 'form-status is-error';
      contactStatus.textContent = `We could not send your message right now. Please try again or email ${CONTACT_EMAIL}.`;
    } finally {
      submitBtn.disabled = false;
    }
  });
}
