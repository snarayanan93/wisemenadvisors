/* ═══════════════════════════════════════════════════════
   CONTACT FORM — VALIDATION + FORMSPREE SUBMISSION
   Replace YOUR_FORMSPREE_ENDPOINT with your actual endpoint from
   formspree.io (e.g. https://formspree.io/f/abcxyz12) before this form
   can actually deliver messages.
═══════════════════════════════════════════════════════════ */
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/meeyjnrq';

(function initContactForm() {
  const form = document.getElementById('contact-form');
  const btn = document.getElementById('cf-submit');
  const success = document.getElementById('form-success');

  const fields = {
    name: { el: () => document.getElementById('cf-name'), err: () => document.getElementById('err-name'), label: 'Name' },
    email: { el: () => document.getElementById('cf-email'), err: () => document.getElementById('err-email'), label: 'Email' },
    topic: { el: () => document.getElementById('cf-topic'), err: () => document.getElementById('err-topic'), label: 'Topic' },
    msg: { el: () => document.getElementById('cf-msg'), err: () => document.getElementById('err-msg'), label: 'Message' },
  };

  function clearErrors() {
    Object.values(fields).forEach((f) => {
      f.el().classList.remove('invalid');
      f.err().textContent = '';
    });
  }

  function validate() {
    let valid = true;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    Object.entries(fields).forEach(([key, f]) => {
      const val = f.el().value.trim();
      if (!val) {
        f.el().classList.add('invalid');
        f.err().textContent = f.label + ' is required.';
        valid = false;
      } else if (key === 'email' && !emailRe.test(val)) {
        f.el().classList.add('invalid');
        f.err().textContent = 'Please enter a valid email address.';
        valid = false;
      } else {
        f.el().classList.remove('invalid');
        f.err().textContent = '';
      }
    });
    return valid;
  }

  Object.values(fields).forEach((f) => {
    f.el().addEventListener('input', () => { f.el().classList.remove('invalid'); f.err().textContent = ''; });
    f.el().addEventListener('change', () => { f.el().classList.remove('invalid'); f.err().textContent = ''; });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();
    if (!validate()) return;

    btn.textContent = 'Sending…';
    btn.disabled = true;

    try {
      const phoneEl = document.getElementById('cf-phone');

      const data = {
        name: fields.name.el().value.trim(),
        email: fields.email.el().value.trim(),
        phone: phoneEl ? phoneEl.value.trim() : '',
        topic: fields.topic.el().value.trim(),
        message: fields.msg.el().value.trim(),
      };

      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        form.reset();
        success.style.display = 'block';
        btn.textContent = '✓ Sent!';
        btn.style.background = 'linear-gradient(130deg,#3a7d44,#52a85f)';
        setTimeout(() => {
          success.style.display = 'none';
          btn.textContent = 'Send Message';
          btn.style.background = '';
          btn.disabled = false;
        }, 6000);
      } else {
        throw new Error('Server error');
      }
    } catch {
      btn.textContent = 'Send Message';
      btn.disabled = false;
      alert('Something went wrong. Please try again or email us directly.');
    }
  });
})();

/* Floating-label effect: highlights the field label while focused/filled. */
(function initFloatingLabels() {
  document.querySelectorAll('.finp, .ftxt, .fsel').forEach((input) => {
    const fg = input.closest('.fg');
    if (!fg) return;
    const lbl = fg.querySelector('.flbl');
    if (!lbl) return;

    function updateLabel() {
      const filled = input.value && input.value.trim() !== '' && input.value !== '0';
      lbl.style.color = (filled || document.activeElement === input) ? 'var(--gold)' : '';
      lbl.style.fontSize = (filled || document.activeElement === input) ? '.68rem' : '';
    }

    input.addEventListener('focus', updateLabel);
    input.addEventListener('blur', updateLabel);
    input.addEventListener('input', updateLabel);
    input.addEventListener('change', updateLabel);
  });
})();