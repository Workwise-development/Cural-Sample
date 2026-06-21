// DERURU — Main Script

document.addEventListener('DOMContentLoaded', () => {

  // ── Mobile Navigation ──
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  const navOverlay = document.getElementById('navOverlay');

  function toggleNav() {
    hamburger.classList.toggle('active');
    nav.classList.toggle('open');
    navOverlay.classList.toggle('open');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', toggleNav);
  }
  if (navOverlay) {
    navOverlay.addEventListener('click', toggleNav);
  }

  // Close nav on link click
  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('open')) toggleNav();
    });
  });

  // ── Header Scroll Effect ──
  const header = document.getElementById('header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add shadow class
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });

  // ── Scroll to Top Button ──
  const scrollTopBtn = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Animated Counter ──
  const counters = document.querySelectorAll('.stat__num');

  function animateCounters() {
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-count'));
      const duration = 2000;
      const step = Math.ceil(target / (duration / 16));
      let current = 0;

      function update() {
        current += step;
        if (current >= target) {
          counter.textContent = target.toLocaleString();
          return;
        }
        counter.textContent = current.toLocaleString();
        requestAnimationFrame(update);
      }

      update();
    });
  }

  // Trigger counter animation when hero is in view
  const heroStats = document.querySelector('.hero__stats');
  if (heroStats) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    observer.observe(heroStats);
  }

  // ── Newsletter Form ──
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterSuccess = document.getElementById('newsletterSuccess');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector('input[type="email"]').value;
      if (email) {
        newsletterForm.style.display = 'none';
        newsletterSuccess.classList.add('visible');
      }
    });
  }

  // ── Quick View Modal ──
  const modal = document.getElementById('quickViewModal');
  const modalClose = document.getElementById('modalClose');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalPrice = document.getElementById('modalPrice');

  const products = [
    {
      name: 'Ivory Cotton Kurta Set',
      price: '₹1,299',
      original: '₹2,499',
      discount: '48% OFF',
      image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80&auto=format&fit=crop',
      tag: 'Best Seller'
    },
    {
      name: 'Mint Green A-Line Kurti',
      price: '₹999',
      original: '₹1,799',
      discount: '44% OFF',
      image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&q=80&auto=format&fit=crop',
      tag: 'New'
    },
    {
      name: 'Maroon Festive Anarkali',
      price: '₹2,499',
      original: '₹4,999',
      discount: '50% OFF',
      image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80&auto=format&fit=crop',
      tag: 'Trending'
    },
    {
      name: 'Beige Straight-Cut Kurta',
      price: '₹849',
      original: '₹1,599',
      discount: '47% OFF',
      image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&q=80&auto=format&fit=crop',
      tag: 'Best Seller'
    }
  ];

  document.querySelectorAll('.product-card__quick-view').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.product);
      const product = products[index];
      if (!product) return;

      modalImage.src = product.image;
      modalImage.alt = product.name;
      modalTitle.textContent = product.name;

      const tagEl = modal.querySelector('.modal__tag');
      if (tagEl) tagEl.textContent = product.tag;

      const priceEl = modal.querySelector('.modal__price');
      if (priceEl) {
        priceEl.querySelector('.price-current').textContent = product.price;
        priceEl.querySelector('.price-original').textContent = product.original;
        priceEl.querySelector('.price-discount').textContent = product.discount;
      }

      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  modal.querySelector('.modal__backdrop').addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // ── Size & Color Selection in Modal ──
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.parentElement.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  document.querySelectorAll('.color-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.parentElement.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // ── Smooth Scroll for Nav Links ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    });
  });

  // ── Intersection Observer for Fade-in Animations ──
  const animateElements = document.querySelectorAll(
    '.feature-card, .review-card, .product-card, .collection-card, .instagram__item'
  );

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    fadeObserver.observe(el);
  });

});
