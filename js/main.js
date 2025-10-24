// header.js
document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const heroTrigger = document.querySelector('.hero') || document.querySelector('header'); // fallback
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');

  // Toggle mobile menu
  hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true' || false;
    hamburger.setAttribute('aria-expanded', !expanded);
    hamburger.classList.toggle('is-open');
    mobileNav.classList.toggle('open');
  });

  // Close mobile menu when clicking a link
  mobileNav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('open');
    }
  });

  // Sticky behavior: activate header when user scrolls past hero visible area.
  // Using IntersectionObserver for performance.
  const options = { root: null, threshold: 0, rootMargin: "-80px 0px 0px 0px" }; // trigger slightly before top
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // when hero is not intersecting, add sticky
      if (!entry.isIntersecting) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }, options);

  // Observe hero section if present, otherwise fallback to listening to scroll
  if (heroTrigger) {
    observer.observe(heroTrigger);
  } else {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 80) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    });
  }

  // Close mobile nav on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('open');
    }
  });
});

// Apparition douce du hero et du formulaire au scroll
document.addEventListener('DOMContentLoaded', () => {
  const bookingBar = document.getElementById('booking-bar');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        bookingBar.classList.add('visible');
      }
    });
  });
  observer.observe(bookingBar);
});

// Apparition fluide de la section "À propos"
document.addEventListener("DOMContentLoaded", () => {
  const aboutSection = document.querySelector(".about");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        aboutSection.classList.add("visible");
      }
    });
  });
  observer.observe(aboutSection);
});

// Animation apparition Restaurant
document.addEventListener("DOMContentLoaded", () => {
  const restaurant = document.querySelector(".restaurant");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) restaurant.classList.add("visible");
    });
  });
  observer.observe(restaurant);
});

document.addEventListener("DOMContentLoaded", () => {
  const galleryItems = document.querySelectorAll(".gallery-item");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.2 });
  
  galleryItems.forEach(item => observer.observe(item));
});

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const status = document.getElementById('form-status');
  status.textContent = "Envoi du message...";
  status.style.color = "#1a73e8";

  setTimeout(() => {
    status.textContent = "✅ Message envoyé avec succès ! Nous vous répondrons très bientôt.";
    status.style.color = "green";
    this.reset();
  }, 1500);
});

// Année dynamique
document.getElementById("year").textContent = new Date().getFullYear();

// Simulation newsletter
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const status = document.getElementById("newsletter-status");
  status.textContent = "Inscription en cours...";
  setTimeout(() => {
    status.textContent = "✅ Merci ! Vous êtes maintenant abonné.";
  }, 1500);
});