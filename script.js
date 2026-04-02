// ================================
// DECLARATIONS
// ================================
const navbar = document.querySelector('#navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('.nav-links');

// ================================
// 1. NAVBAR SCROLL
// ================================
window.addEventListener('scroll', function() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ================================
// 2. ACTIVE NAV LINK
// ================================
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', function() {
  let current = '';

  sections.forEach(function(section) {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(function(link) {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// ================================
// 3. SMOOTH SCROLL
// ================================
document.querySelectorAll('a[href^="#"]')
  .forEach(function(link) {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
      }
    });
  });

// ================================
// 4. HAMBURGER MENU
// ================================
hamburger.addEventListener('click', function() {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

// ================================
// 5. SCROLL FADE IN
// ================================
const fadeElements =
  document.querySelectorAll(
    '.why-card, .tier-card, .demo-card, ' +
    '.blog-card, .promise-step, ' +
    '.featured-card, .addon-banner'
  );

fadeElements.forEach(function(el) {
  el.classList.add('fade-in');
});

const fadeObserver = new IntersectionObserver(
  function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

fadeElements.forEach(function(el) {
  fadeObserver.observe(el);
});

// ================================
// 6. STAGGERED CARD ANIMATIONS
// ================================
const cardGroups = [
  '.why-grid .why-card',
  '.tiers-grid .tier-card',
  '.demos-grid .demo-card',
  '.blog-grid .blog-card'
];

cardGroups.forEach(function(selector) {
  const cards = document.querySelectorAll(selector);
  cards.forEach(function(card, index) {
    card.style.transitionDelay = (index * 0.1) + 's';
  });
});

// ================================
// 7. COUNTER ANIMATION
// ================================
function animateCounter(element, target, duration) {
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    element.textContent = current;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target;
    }
  }

  requestAnimationFrame(update);
}

// ================================
// 8. FORM SUBMISSION
// ================================
function submitForm() {
  const name =
    document.querySelector('#athlete-name-input')
    .value.trim();
  const sport =
    document.querySelector('#sport-input')
    .value.trim();
  const email =
    document.querySelector('#email-input')
    .value.trim();
  const phone =
    document.querySelector('#phone-input')
    .value.trim();
  const tier =
    document.querySelector('#tier-select')
    .value;
  const message =
    document.querySelector('#message-input')
    .value.trim();

  // Basic validation
  if (!name || !email || !tier) {
    showFormMessage(
      'Please fill in athlete name, ' +
      'email, and tier selection.',
      'error'
    );
    return;
  }

  if (!isValidEmail(email)) {
    showFormMessage(
      'Please enter a valid email address.',
      'error'
    );
    return;
  }

  // Build mailto link
  const subject =
    encodeURIComponent(
      'EliteRecruitPages Inquiry — ' + name
    );
  const body = encodeURIComponent(
    'Athlete Name: ' + name + '\n' +
    'Sport & Position: ' + sport + '\n' +
    'Email: ' + email + '\n' +
    'Phone: ' + phone + '\n' +
    'Tier Interest: ' + tier + '\n\n' +
    'Message:\n' + message
  );

  window.location.href =
    'mailto:your@email.com' +
    '?subject=' + subject +
    '&body=' + body;

  showFormMessage(
    '✅ Opening your email client. ' +
    'We will respond within 24 hours!',
    'success'
  );
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFormMessage(message, type) {
  const existing =
    document.querySelector('.form-message');
  if (existing) existing.remove();

  const msg = document.createElement('div');
  msg.className = 'form-message';
  msg.textContent = message;
  msg.style.cssText = `
    padding: 14px 20px;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 600;
    margin-top: 8px;
    background-color: ${
      type === 'success'
      ? 'rgba(26, 122, 74, 0.2)'
      : 'rgba(204, 0, 0, 0.2)'
    };
    border: 1px solid ${
      type === 'success' ? '#1a7a4a' : '#cc0000'
    };
    color: ${
      type === 'success' ? '#4ade80' : '#ff6666'
    };
  `;

  const btn =
    document.querySelector('.submit-btn');
  btn.parentNode.insertBefore(msg, btn.nextSibling);

  setTimeout(function() {
    if (msg.parentNode) msg.remove();
  }, 6000);
}

// ================================
// 9. TICKER PAUSE ON HOVER
// ================================
const ticker = document.querySelector('.ticker');

if (ticker) {
  ticker.addEventListener(
    'mouseenter', function() {
      ticker.style.animationPlayState = 'paused';
    }
  );
  ticker.addEventListener(
    'mouseleave', function() {
      ticker.style.animationPlayState = 'running';
    }
  );
}

// ================================
// 10. ACTIVE TIER HIGHLIGHT
// ================================
const tierCards =
  document.querySelectorAll('.tier-card');

tierCards.forEach(function(card) {
  card.addEventListener(
    'mouseenter', function() {
      tierCards.forEach(function(c) {
        if (c !== card) {
          c.style.opacity = '0.6';
        }
      });
    }
  );

  card.addEventListener(
    'mouseleave', function() {
      tierCards.forEach(function(c) {
        c.style.opacity = '1';
      });
    }
  );
});

// ================================
// 11. YEAR IN FOOTER
// ================================
const yearEl =
  document.querySelector('.footer-bottom p');
if (yearEl) {
  const currentYear = new Date().getFullYear();
  yearEl.textContent =
    '© ' + currentYear +
    ' EliteRecruitPages.com — ' +
    'All Rights Reserved';
}