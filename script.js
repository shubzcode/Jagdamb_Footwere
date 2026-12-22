/* ==========================================
   Jagdamb Premium Footwear - Scroll Animations
   ========================================== */

// Initialize Intersection Observer for scroll reveal animations
document.addEventListener('DOMContentLoaded', function() {
  // Initialize all reveal elements
  initRevealAnimations();

  // Sticky navigation blur effect on scroll
  initScrollBlurEffect();

  // Smooth scroll for navigation links
  initSmoothScroll();

  // Parallax effect on hero section
  initParallaxEffect();

  // Mobile menu toggle
  initMobileMenu();
});

// Mobile menu toggle
function initMobileMenu() {
  const toggler = document.getElementById('navbarToggler');
  const navLinks = document.querySelector('.nav-links');

  if (!toggler || !navLinks) return;

  toggler.addEventListener('click', () => {
    toggler.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close menu when clicking a nav link
  const links = navLinks.querySelectorAll('.nav-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      toggler.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
}

// Reveal elements as they enter viewport
function initRevealAnimations() {
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
}

// Sticky navigation blur effect on scroll
function initScrollBlurEffect() {
  const navbar = document.querySelector('.navbar');

  const scrollEffect = () => {
    if (window.scrollY > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  // Throttle scroll events for performance
  let ticking = false;
  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        scrollEffect();
        ticking = false;
      });
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
}

// Smooth scroll for navigation links
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();

      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    });
  });
}

// Parallax effect on hero section
function initParallaxEffect() {
  const hero = document.querySelector('.hero');

  if (!hero) return;

  document.addEventListener('mousemove', (e) => {
    if (window.innerWidth > 768) {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;

      const parallaxElements = hero.querySelectorAll('[data-parallax]');

      parallaxElements.forEach(el => {
        const factor = el.getAttribute('data-parallax') || 20;
        const xOffset = x * factor;
        const yOffset = y * factor;

        el.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
      });
    }
  });
}