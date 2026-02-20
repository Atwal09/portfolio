/**
 * STUDENT PORTFOLIO - script.js
 * Author: Alex Morgan
 * Description: JavaScript for interactions, animations, and form validation
 */

/* ============================================
   PAGE LOADER
   ============================================ */
window.addEventListener('load', () => {
  const loader = document.getElementById('page-loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
      // Remove from DOM after fade
      setTimeout(() => loader.remove(), 500);
    }, 600);
  }
});

/* ============================================
   NAVBAR: Scroll shrink + active page highlight
   ============================================ */
const navbar = document.querySelector('.navbar');

// Shrink navbar on scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }

  // Show/hide scroll-to-top button
  const scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) {
    if (window.scrollY > 400) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  }
});

// Highlight active nav link based on current page
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

/* ============================================
   SCROLL-TO-TOP BUTTON
   ============================================ */
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================================
   SCROLL REVEAL ANIMATIONS
   ============================================ */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Optionally unobserve after animation
      // revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));

/* ============================================
   SKILL BAR ANIMATION (Skills Page)
   ============================================ */
const skillBars = document.querySelectorAll('.skill-bar-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = entry.target;
      const percent = target.getAttribute('data-percent');
      // Animate the width
      setTimeout(() => {
        target.style.width = percent + '%';
      }, 200);
      skillObserver.unobserve(target);
    }
  });
}, { threshold: 0.5 });

skillBars.forEach(bar => skillObserver.observe(bar));

/* ============================================
   COUNTER ANIMATION (Hero stats)
   ============================================ */
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    element.textContent = Math.floor(start) + (element.getAttribute('data-suffix') || '');
  }, 16);
}

const counters = document.querySelectorAll('.counter-num');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target'));
      animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

counters.forEach(c => counterObserver.observe(c));

/* ============================================
   TYPEWRITER EFFECT (Hero Subtitle)
   ============================================ */
function typeWriter(elementId, texts, speed = 100) {
  const el = document.getElementById(elementId);
  if (!el) return;

  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentText = texts[textIndex];

    if (isDeleting) {
      el.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? speed / 2 : speed;

    if (!isDeleting && charIndex === currentText.length) {
      // Pause at end
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  type();
}

// Initialize typewriter on home page
typeWriter('typewriter-text', [
  'Front-End Developer',
  'UI/UX Enthusiast',
  'Bootstrap Expert',
  'CS Student'
]);

/* ============================================
   PROJECT FILTER (Projects Page)
   ============================================ */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.style.display = 'block';
        // Small fade-in
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
          card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 50);
      } else {
        card.style.display = 'none';
      }
    });
  });
});

/* ============================================
   CONTACT FORM VALIDATION (Contact Page)
   ============================================ */
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent default form submission (static site)

    let isValid = true;

    // Helper: show error
    function showError(fieldId, errorId, message) {
      const field = document.getElementById(fieldId);
      const errorEl = document.getElementById(errorId);
      if (!field || !errorEl) return;

      field.classList.add('is-invalid');
      field.classList.remove('is-valid');
      errorEl.textContent = message;
      errorEl.classList.add('show');
      isValid = false;
    }

    // Helper: clear error
    function clearError(fieldId, errorId) {
      const field = document.getElementById(fieldId);
      const errorEl = document.getElementById(errorId);
      if (!field || !errorEl) return;

      field.classList.remove('is-invalid');
      field.classList.add('is-valid');
      errorEl.classList.remove('show');
    }

    // Reset all
    document.querySelectorAll('.form-control-custom').forEach(f => {
      f.classList.remove('is-invalid', 'is-valid');
    });
    document.querySelectorAll('.form-error').forEach(e => e.classList.remove('show'));

    // Validate Name
    const name = document.getElementById('contactName').value.trim();
    if (name.length < 2) {
      showError('contactName', 'nameError', 'Name must be at least 2 characters.');
    } else {
      clearError('contactName', 'nameError');
    }

    // Validate Email
    const email = document.getElementById('contactEmail').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showError('contactEmail', 'emailError', 'Please enter a valid email address.');
    } else {
      clearError('contactEmail', 'emailError');
    }

    // Validate Subject
    const subject = document.getElementById('contactSubject').value.trim();
    if (subject.length < 3) {
      showError('contactSubject', 'subjectError', 'Subject must be at least 3 characters.');
    } else {
      clearError('contactSubject', 'subjectError');
    }

    // Validate Message
    const message = document.getElementById('contactMessage').value.trim();
    if (message.length < 10) {
      showError('contactMessage', 'messageError', 'Message must be at least 10 characters.');
    } else {
      clearError('contactMessage', 'messageError');
    }

    // If valid — show success
    if (isValid) {
      const successMsg = document.getElementById('formSuccess');
      if (successMsg) {
        successMsg.style.display = 'block';
        contactForm.reset();
        document.querySelectorAll('.form-control-custom').forEach(f => {
          f.classList.remove('is-valid');
        });
        // Hide after 5 seconds
        setTimeout(() => {
          successMsg.style.display = 'none';
        }, 5000);
      }
    }
  });

  // Live validation on blur
  document.querySelectorAll('.form-control-custom').forEach(field => {
    field.addEventListener('blur', function () {
      if (this.value.trim()) {
        this.classList.add('is-valid');
        this.classList.remove('is-invalid');
      }
    });
  });
}

/* ============================================
   TOOLTIP INITIALIZATION (Bootstrap tooltips)
   ============================================ */
const tooltipTriggers = document.querySelectorAll('[data-bs-toggle="tooltip"]');
tooltipTriggers.forEach(el => {
  new bootstrap.Tooltip(el);
});

/* ============================================
   SMOOTH ANCHOR SCROLLING
   ============================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
