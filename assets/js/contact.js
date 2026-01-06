(() => {
  async function getCaptcha() {
    try {
      const res = await fetch('captcha.php', { credentials: 'same-origin' });
      if (!res.ok) throw new Error('CAPTCHA ophalen mislukt');
      return await res.json();
    } catch (e) {
      return { error: e.message || 'CAPTCHA fout' };
    }
  }

  function setStatus(block, type, message) {
    if (!block) return;
    block.textContent = message || '';
    block.dataset.type = type || '';
    block.hidden = !message;
  }

  function wireForm(form) {
    if (!form) return;
    const status = form.querySelector('.form-status');
    const submitBtn = form.querySelector('button[type="submit"]');
    const captchaQuestionEl = form.querySelector('.captcha-question');
    const captchaKeyInput = form.querySelector('input[name="captcha_key"]');
    const usesMathCaptcha = !!captchaKeyInput;

    async function refreshCaptcha() {
      setStatus(status, '', '');
      if (captchaQuestionEl) captchaQuestionEl.textContent = 'Laden…';
      const cap = await getCaptcha();
      if (cap && cap.key && cap.question) {
        if (captchaQuestionEl) captchaQuestionEl.textContent = cap.question;
        if (captchaKeyInput) captchaKeyInput.value = cap.key;
      } else {
        if (captchaQuestionEl) captchaQuestionEl.textContent = 'Kon CAPTCHA niet laden, ververs a.u.b.';
      }
    }

    if (usesMathCaptcha) {
      refreshCaptcha();
    }

    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      setStatus(status, 'info', 'Verzenden…');
      submitBtn && (submitBtn.disabled = true);

      try {
        const formData = new FormData(form);
        const res = await fetch(form.action || 'contact.php', {
          method: 'POST',
          body: formData,
          credentials: 'same-origin'
        });

        const data = await res.json().catch(() => ({ ok: false, message: 'Onverwacht antwoord van server.' }));

        if (res.ok && data.ok) {
          setStatus(status, 'success', data.message || 'Bedankt! Je bericht is verzonden.');
          form.reset();
          if (usesMathCaptcha) {
            await refreshCaptcha();
          }
          if (window.grecaptcha) {
            try { window.grecaptcha.reset(); } catch (e) {}
          }
        } else {
          const msg = (data && data.message) ? data.message : 'Verzenden mislukt.';
          setStatus(status, 'error', msg);
          if (usesMathCaptcha) {
            await refreshCaptcha();
          }
          if (window.grecaptcha) {
            try { window.grecaptcha.reset(); } catch (e) {}
          }
        }
      } catch (e) {
        setStatus(status, 'error', 'Er ging iets mis bij het verzenden.');
      } finally {
        submitBtn && (submitBtn.disabled = false);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Support multiple forms across the site
    document.querySelectorAll('form[data-contact-form]').forEach(wireForm);
  });
})();
