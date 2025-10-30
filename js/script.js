/* Main interactive behaviors for the portfolio.
   - initializes AOS
   - typed.js for the hero typing animation
   - mobile nav toggle
   - small UI helpers
*/

document.addEventListener('DOMContentLoaded', function () {
  // Init AOS
  if (window.AOS) {
    AOS.init({
      duration: 700,
      once: true,
      offset: 100
    });
  }

  // Typed.js (hero)
  if (window.Typed) {
    new Typed('#typed', {
      strings: [
        'I design modern spaces…',
        'and craft intuitive digital experiences.'
      ],
      typeSpeed: 45,
      backSpeed: 25,
      backDelay: 1500,
      startDelay: 400,
      loop: true,
      showCursor: true,
      cursorChar: '|'
    });
  }

  // Year in footer
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle && navToggle.addEventListener('click', function () {
    if (mainNav.style.display === 'flex') {
      mainNav.style.display = 'none';
    } else {
      mainNav.style.display = 'flex';
      mainNav.style.flexDirection = 'column';
      mainNav.style.gap = '12px';
      mainNav.style.background = '#fff';
      mainNav.style.padding = '12px';
      mainNav.style.position = 'absolute';
      mainNav.style.right = '20px';
      mainNav.style.top = '66px';
      mainNav.style.boxShadow = '0 14px 40px rgba(10,25,47,0.08)';
      mainNav.style.borderRadius = '10px';
    }
  });

  // Smooth scroll for 'View Project' links: they point to the same card IDs.
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('data-target');
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Brief highlight animation
        targetEl.style.transition = 'box-shadow .45s ease';
        targetEl.style.boxShadow = '0 0 0 6px rgba(212,175,55,0.12)';
        setTimeout(() => { targetEl.style.boxShadow = ''; }, 900);
      }
    });
  });

  // Close nav when clicking a nav link (mobile)
  document.querySelectorAll('.main-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 640 && mainNav) mainNav.style.display = 'none';
    });
  });
});

function openGallery(id) {
  document.getElementById(id).style.display = 'block';
}

function closeGallery(id) {
  document.getElementById(id).style.display = 'none';
}

 function changePDF(file) {
  document.getElementById('pdfViewer').src = file;
 }
                