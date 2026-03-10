/* ============================================================
   GooseRent – Main JavaScript
   ============================================================ */

/* ---------- Navbar: scroll shadow + sticky ---------- */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function updateNavbar() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();
})();


/* ---------- Mobile hamburger menu ---------- */
(function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
})();


/* ---------- Contact Form Submission ---------- */
(function initContactForm() {
  const form       = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');
  const submitBtn  = document.getElementById('submitBtn');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Honeypot check
    const honeypot = form.querySelector('input[name="_gotcha"]');
    if (honeypot && honeypot.value) return;

    // Disable button while submitting
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    try {
      const formData = new FormData(form);
      const response = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        // Show success message
        form.style.display = 'none';
        successMsg.style.display = 'block';

        // Scroll success message into view
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        const data = await response.json();
        const errMsg = data.errors
          ? data.errors.map(err => err.message).join(', ')
          : 'Something went wrong. Please try again or contact us directly.';
        showFormError(errMsg);
        resetBtn();
      }
    } catch (err) {
      showFormError('Network error. Please check your connection and try again.');
      resetBtn();
    }

    function resetBtn() {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Inquiry';
    }
  });

  function showFormError(message) {
    let errEl = form.querySelector('.form-error');
    if (!errEl) {
      errEl = document.createElement('p');
      errEl.className = 'form-error';
      errEl.style.cssText = 'color:#DC2626;font-size:.875rem;margin-top:8px;text-align:center;';
      submitBtn.insertAdjacentElement('afterend', errEl);
    }
    errEl.textContent = message;
  }
})();


/* ---------- Video Cards: open YouTube on thumb click ---------- */
(function initVideoThumbs() {
  const thumbs = document.querySelectorAll('.video-thumb[data-video-url]');

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      const url = thumb.dataset.videoUrl;
      if (url && !url.includes('YOUR_VIDEO_ID')) {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    });
  });
})();


/* ---------- Smooth scroll for anchor links (fallback for older browsers) ---------- */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 70;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ---------- Scroll-in animation (fade up) ---------- */
(function initScrollAnimations() {
  if (!('IntersectionObserver' in window)) return;

  const style = document.createElement('style');
  style.textContent = `
    .anim-fade-up {
      opacity: 0;
      transform: translateY(24px);
      transition: opacity 0.5s ease, transform 0.5s ease;
    }
    .anim-fade-up.visible {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(style);

  // Apply animation class to key elements
  const targets = document.querySelectorAll(
    '.room-card, .video-card, .feature-item, .contact-item, .about-text p'
  );

  targets.forEach((el, i) => {
    el.classList.add('anim-fade-up');
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach(el => observer.observe(el));
})();
