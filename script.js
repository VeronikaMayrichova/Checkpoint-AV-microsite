(function () {
  // ---- Mobile menu ----
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('main-nav');
  if (burger && menu) {
    const setOpen = (open) => {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Zavřít menu' : 'Otevřít menu');
      menu.classList.toggle('is-open', open);
    };
    burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  }

  // ---- Anchor scrolling: account for the sticky header ----
  const header = document.querySelector('.site-header');
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href').slice(1);
      if (!id) return e.preventDefault();
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const offset = id === 'top' ? 0 : header.offsetHeight;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
      history.replaceState(null, '', '#' + id);
    });
  });

  // ---- FAQ: keep only one item open ----
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) faqItems.forEach((other) => { if (other !== item) other.open = false; });
    });
  });

  // ---- Contact form validation ----
  const form = document.querySelector('.contact-form');
  if (form) {
    const status = form.querySelector('.form-status');
    const markField = (el) => {
      const wrap = el.closest('.field') || el.closest('.consent');
      if (wrap) wrap.classList.toggle('is-invalid', !el.checkValidity());
    };
    form.querySelectorAll('input, select, textarea').forEach((el) => {
      el.addEventListener('blur', () => markField(el));
      el.addEventListener('change', () => markField(el));
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = [...form.querySelectorAll('input, select, textarea')];
      fields.forEach(markField);
      const firstInvalid = fields.find((el) => !el.checkValidity());
      if (firstInvalid) {
        status.textContent = 'Vyplňte prosím všechna povinná pole a potvrďte souhlas se zpracováním údajů.';
        status.classList.add('is-error');
        firstInvalid.focus();
        return;
      }
      // No backend is connected yet – hook the submission up to your endpoint here.
      status.classList.remove('is-error');
      status.textContent = 'Děkujeme, vaši poptávku jsme přijali. Brzy se vám ozveme.';
      form.reset();
    });
  }
})();
