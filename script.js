// DOM Ready
(function(){

// 1. Mobile nav: hamburger click toggles .nav-open on body; clicking nav links closes menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navAnchors = navLinks.querySelectorAll('a');

hamburger.addEventListener('click', () => {
  document.body.classList.toggle('nav-open');
});

navAnchors.forEach(link => {
  link.addEventListener('click', () => {
    document.body.classList.remove('nav-open');
  });
});

// 2. Navbar scroll: add .scrolled class to #navbar when scrollY > 50
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// 3. Smooth scroll: all <a href="#..."> links smoothly scroll to target section
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// 4. Scroll animations: IntersectionObserver on all .fade-in-up elements → add .visible class
const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in-up').forEach(el => fadeObserver.observe(el));

// 5. Active nav highlight: update .active class on nav links as user scrolls past sections
const sections = document.querySelectorAll('section[id]');
const navLinksArr = document.querySelectorAll('.nav-links a[href^="#"]');

const highlightNav = () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinksArr.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
};

window.addEventListener('scroll', highlightNav);
highlightNav(); // initial call

// 6. Contact form: validate all fields (required, email format), show inline .error-msg on invalid, show .toast success message on valid submit, reset form
const contactForm = document.getElementById('contact-form');
const toast = document.createElement('div');
toast.className = 'toast';
document.body.appendChild(toast);

function showToast(msg, success = true) {
  toast.textContent = msg;
  toast.className = success ? 'toast success' : 'toast error';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();
  let valid = true;

  // Clear previous errors
  contactForm.querySelectorAll('.error-msg').forEach(el => el.remove());
  contactForm.querySelectorAll('input, textarea').forEach(el => el.classList.remove('form-error'));

  // Validate name
  if (!name) {
    showFieldError(contactForm.name, 'Name is required');
    valid = false;
  }

  // Validate email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    showFieldError(contactForm.email, 'Email is required');
    valid = false;
  } else if (!emailPattern.test(email)) {
    showFieldError(contactForm.email, 'Please enter a valid email');
    valid = false;
  }

  // Validate message
  if (!message) {
    showFieldError(contactForm.message, 'Message is required');
    valid = false;
  }

  if (valid) {
    showToast('Message sent successfully!');
    contactForm.reset();
  }
});

function showFieldError(field, msg) {
  field.classList.add('form-error');
  const err = document.createElement('span');
  err.className = 'error-msg';
  err.textContent = msg;
  field.parentNode.insertBefore(err, field.nextSibling);
}

// 7. Domain-specific features for fashion ecommerce

// 7a. Stats counter animation
const statNumbers = document.querySelectorAll('.stat-number');
const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
      entry.target.classList.add('counted');
      const final = entry.target.textContent;
      const numeric = parseInt(final.replace(/\D/g, ''), 10);
      animateCounter(entry.target, 0, numeric, 1500, final);
    }
  });
}, { threshold: 0.6 });

statNumbers.forEach(el => statObserver.observe(el));

function animateCounter(el, start, end, duration, suffix) {
  const range = end - start;
  const increment = end > start ? 1 : -1;
  const stepTime = Math.abs(Math.floor(duration / range));
  let current = start;
  const timer = setInterval(() => {
    current += increment;
    el.textContent = current + suffix.replace(/\d/g, '');
    if (current === end) {
      clearInterval(timer);
    }
  }, stepTime);
}

// 7b. Pricing card hover effect: pulse glow
const pricingCards = document.querySelectorAll('.pricing-card');
pricingCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.animation = 'pulse-glow 1.2s infinite';
  });
  card.addEventListener('mouseleave', () => {
    card.style.animation = '';
  });
});

// 7c. Add to cart simulation on "Get Started" buttons inside pricing
document.querySelectorAll('.pricing-card .btn-primary').forEach(btn => {
  btn.addEventListener('click', () => {
    const plan = btn.closest('.pricing-card').querySelector('h3').textContent;
    showToast(`${plan} plan added to cart!`, true);
    // Simulate cart badge update
    updateCartBadge();
  });
});

let cartCount = 0;
function updateCartBadge() {
  cartCount++;
  let badge = document.querySelector('.cart-badge');
  if (!badge) {
    badge = document.createElement('span');
    badge.className = 'cart-badge';
    const ctaBtn = document.querySelector('.btn-cta');
    ctaBtn.appendChild(badge);
  }
  badge.textContent = cartCount;
  badge.classList.add('pop');
  setTimeout(() => badge.classList.remove('pop'), 300);
}

// 7d. Newsletter signup in footer
document.addEventListener('DOMContentLoaded', () => {
  const footer = document.querySelector('footer');
  const newsletter = document.createElement('div');
  newsletter.className = 'newsletter';
  newsletter.innerHTML = `
    <h4>Stay in Style</h4>
    <p>Subscribe to our newsletter for the latest fashion trends and exclusive offers.</p>
    <form id="newsletter-form">
      <input type="email" placeholder="Enter your email" required />
      <button type="submit" class="btn-primary">Subscribe</button>
    </form>
  `;
  footer.insertBefore(newsletter, footer.firstChild);

  document.getElementById('newsletter-form').addEventListener('submit', e => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    if (email) {
      showToast('Thank you for subscribing!', true);
      e.target.reset();
    }
  });
});

// 7e. Image lazy loading for feature cards (simulate product images)
document.querySelectorAll('.feature-card').forEach((card, idx) => {
  const img = document.createElement('img');
  img.dataset.src = `https://source.unsplash.com/400x300/?fashion,clothing&sig=${idx}`;
  img.alt = 'Fashion item';
  img.className = 'lazy-img';
  card.insertBefore(img, card.firstChild);
});

const imgObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.onload = () => img.classList.add('loaded');
      imgObserver.unobserve(img);
    }
  });
});

document.querySelectorAll('.lazy-img').forEach(img => imgObserver.observe(img));

// 7f. Scroll to top button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.className = 'scroll-top';
scrollTopBtn.innerHTML = '↑';
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
  if (window.scrollY > 600) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

})();