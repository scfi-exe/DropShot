/* ============================================
   DropShot Landing Page
   ============================================ */

(function () {
  'use strict';

  // --- Nav: glass background on scroll ---
  var nav = document.querySelector('.nav');

  function updateNav() {
    if (window.scrollY > 20) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // --- Scroll reveal ---
  var reveals = document.querySelectorAll('.reveal');

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach(function (el) {
    observer.observe(el);
  });

  // --- Copy button ---
  var copyBtn = document.querySelector('.copy-btn');

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var command = this.getAttribute('data-command');
      var btn = this;

      navigator.clipboard.writeText(command).then(function () {
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(function () {
          btn.textContent = 'Copy';
          btn.classList.remove('copied');
        }, 2000);
      });
    });
  }
})();
