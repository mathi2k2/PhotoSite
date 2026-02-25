/* ==========================================================================
   Elena Voss Photography — Main Application Script
   ========================================================================== */

(function () {
  'use strict';

  // ──────────────── Preloader ────────────────
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.classList.remove('no-scroll');
      initScrollReveal();
      initPortfolioReveal();
    }, 1200);
  });

  // ──────────────── Header Scroll ────────────────
  const header = document.getElementById('header');
  let lastScroll = 0;

  function handleHeaderScroll() {
    const scrollY = window.scrollY;
    if (scrollY > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });

  // ──────────────── Mobile Navigation ────────────────
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinkElements = document.querySelectorAll('.nav-link');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
  });

  navLinkElements.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
      document.body.classList.remove('no-scroll');
    });
  });

  // ──────────────── Active Section Detection ────────────────
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollY = window.scrollY + 200;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinkElements.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ──────────────── Hero Slideshow ────────────────
  const heroSlides = document.querySelectorAll('.hero-slide');
  const slideDots = document.querySelectorAll('.slide-dot');
  let currentSlide = 0;
  let slideInterval;

  function goToSlide(index) {
    heroSlides.forEach(s => s.classList.remove('active'));
    slideDots.forEach(d => d.classList.remove('active'));
    heroSlides[index].classList.add('active');
    slideDots[index].classList.add('active');
    currentSlide = index;
  }

  function nextSlide() {
    const next = (currentSlide + 1) % heroSlides.length;
    goToSlide(next);
  }

  function startSlideshow() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  slideDots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(slideInterval);
      goToSlide(parseInt(dot.dataset.slide));
      startSlideshow();
    });
  });

  startSlideshow();

  // ──────────────── Scroll Reveal ────────────────
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.scroll-reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(el => observer.observe(el));
  }

  // ──────────────── Portfolio Reveal ────────────────
  function initPortfolioReveal() {
    const items = document.querySelectorAll('.portfolio-item');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -30px 0px'
    });

    items.forEach(el => observer.observe(el));
  }

  // ──────────────── Portfolio Filters ────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      portfolioItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.classList.remove('hidden');
          // Re-trigger reveal
          setTimeout(() => item.classList.add('revealed'), 50);
        } else {
          item.classList.add('hidden');
          item.classList.remove('revealed');
        }
      });
    });
  });

  // ──────────────── Portfolio Lightbox ────────────────
  const lightbox = document.getElementById('lightbox');
  const lightboxContent = document.getElementById('lightboxContent');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let lightboxIndex = 0;
  let visibleItems = [];

  function getVisibleItems() {
    return Array.from(portfolioItems).filter(item => !item.classList.contains('hidden'));
  }

  function openLightbox(index) {
    visibleItems = getVisibleItems();
    lightboxIndex = index;
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.classList.add('no-scroll');
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.classList.remove('no-scroll');
  }

  function updateLightboxContent() {
    const item = visibleItems[lightboxIndex];
    if (!item) return;

    const svg = item.querySelector('.portfolio-image svg');
    const title = item.querySelector('.portfolio-title').textContent;
    const location = item.querySelector('.portfolio-location').textContent;

    if (svg) {
      lightboxContent.innerHTML = svg.outerHTML;
    }

    lightboxCaption.innerHTML = `<h3>${title}</h3><p>${location}</p>`;
  }

  function nextLightbox() {
    lightboxIndex = (lightboxIndex + 1) % visibleItems.length;
    updateLightboxContent();
  }

  function prevLightbox() {
    lightboxIndex = (lightboxIndex - 1 + visibleItems.length) % visibleItems.length;
    updateLightboxContent();
  }

  // Portfolio item click
  portfolioItems.forEach(item => {
    item.addEventListener('click', () => {
      const visible = getVisibleItems();
      const idx = visible.indexOf(item);
      if (idx !== -1) openLightbox(idx);
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxNext.addEventListener('click', nextLightbox);
  lightboxPrev.addEventListener('click', prevLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextLightbox();
    if (e.key === 'ArrowLeft') prevLightbox();
  });

  // ──────────────── Testimonial Carousel ────────────────
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const testimonialDots = document.querySelectorAll('.testimonial-dots .dot');
  const testimonialPrev = document.getElementById('testimonialPrev');
  const testimonialNext = document.getElementById('testimonialNext');
  let currentTestimonial = 0;
  let testimonialInterval;

  function goToTestimonial(index) {
    testimonialCards.forEach(card => {
      card.classList.remove('active');
      card.style.transform = 'translateX(40px)';
    });
    testimonialDots.forEach(dot => dot.classList.remove('active'));

    testimonialCards[index].classList.add('active');
    testimonialCards[index].style.transform = 'translateX(0)';
    testimonialDots[index].classList.add('active');
    currentTestimonial = index;
  }

  function nextTestimonial() {
    const next = (currentTestimonial + 1) % testimonialCards.length;
    goToTestimonial(next);
  }

  function prevTestimonialFn() {
    const prev = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
    goToTestimonial(prev);
  }

  function startTestimonialAutoplay() {
    testimonialInterval = setInterval(nextTestimonial, 6000);
  }

  function resetTestimonialAutoplay() {
    clearInterval(testimonialInterval);
    startTestimonialAutoplay();
  }

  testimonialNext.addEventListener('click', () => {
    nextTestimonial();
    resetTestimonialAutoplay();
  });

  testimonialPrev.addEventListener('click', () => {
    prevTestimonialFn();
    resetTestimonialAutoplay();
  });

  testimonialDots.forEach(dot => {
    dot.addEventListener('click', () => {
      goToTestimonial(parseInt(dot.dataset.index));
      resetTestimonialAutoplay();
    });
  });

  startTestimonialAutoplay();

  // Touch/swipe support for testimonials
  let touchStartX = 0;
  let touchEndX = 0;
  const testimonialTrack = document.getElementById('testimonialTrack');

  testimonialTrack.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  testimonialTrack.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextTestimonial();
      } else {
        prevTestimonialFn();
      }
      resetTestimonialAutoplay();
    }
  }, { passive: true });

  // ──────────────── Animated Counters ────────────────
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const start = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      el.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));

  // ──────────────── Contact Form ────────────────
  const contactForm = document.getElementById('contactForm');
  const submitBtn = contactForm.querySelector('.btn-submit');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simulate form submission
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.classList.add('success');

      setTimeout(() => {
        submitBtn.classList.remove('success');
        submitBtn.disabled = false;
        contactForm.reset();
      }, 3000);
    }, 1500);
  });

  // ──────────────── Newsletter Form ────────────────
  const newsletterForm = document.getElementById('newsletterForm');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    const originalPlaceholder = input.placeholder;
    input.value = '';
    input.placeholder = 'Thank you!';
    setTimeout(() => {
      input.placeholder = originalPlaceholder;
    }, 3000);
  });

  // ──────────────── Back to Top ────────────────
  const backToTop = document.getElementById('backToTop');

  function handleBackToTop() {
    if (window.scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleBackToTop, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ──────────────── Smooth Scroll for Anchor Links ────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = header.offsetHeight;
        const targetPosition = target.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ──────────────── Parallax on Mouse Move (Hero) ────────────────
  const heroSection = document.querySelector('.hero');

  if (window.matchMedia('(min-width: 768px)').matches) {
    heroSection.addEventListener('mousemove', (e) => {
      const xRatio = (e.clientX / window.innerWidth - 0.5) * 2;
      const yRatio = (e.clientY / window.innerHeight - 0.5) * 2;

      const activeSlide = document.querySelector('.hero-slide.active');
      if (activeSlide) {
        activeSlide.style.transform = `scale(1.05) translate(${xRatio * -10}px, ${yRatio * -10}px)`;
      }
    });
  }

  // ──────────────── Cursor Custom Effect ────────────────
  if (window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches) {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.innerHTML = '<div class="cursor-dot"></div><div class="cursor-ring"></div>';
    document.body.appendChild(cursor);

    const cursorDot = cursor.querySelector('.cursor-dot');
    const cursorRing = cursor.querySelector('.cursor-ring');

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`;
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Enlarge on hover over interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .portfolio-item, input, textarea, select');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorRing.style.width = '60px';
        cursorRing.style.height = '60px';
        cursorRing.style.borderColor = 'rgba(201, 169, 110, 0.4)';
      });
      el.addEventListener('mouseleave', () => {
        cursorRing.style.width = '40px';
        cursorRing.style.height = '40px';
        cursorRing.style.borderColor = 'rgba(201, 169, 110, 0.2)';
      });
    });

    // Add cursor styles
    const cursorStyles = document.createElement('style');
    cursorStyles.textContent = `
      .custom-cursor {
        position: fixed;
        top: 0;
        left: 0;
        pointer-events: none;
        z-index: 99999;
        mix-blend-mode: difference;
      }
      .cursor-dot {
        position: fixed;
        width: 8px;
        height: 8px;
        background: #c9a96e;
        border-radius: 50%;
      }
      .cursor-ring {
        position: fixed;
        width: 40px;
        height: 40px;
        border: 1px solid rgba(201, 169, 110, 0.2);
        border-radius: 50%;
        transition: width 0.3s ease, height 0.3s ease, border-color 0.3s ease;
      }
      body { cursor: none; }
      a, button, input, textarea, select { cursor: none; }
    `;
    document.head.appendChild(cursorStyles);
  }

})();
