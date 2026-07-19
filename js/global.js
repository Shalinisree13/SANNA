/**
 * Sanna Innovations - Enterprise Global Script
 */

document.addEventListener('DOMContentLoaded', () => {
  setupPreloader();
  setupStickyHeader();
  setupMobileNav();
  setupAccordions();
  setupPricingSwitch();
  setupHorizontalSlider();
  setupActiveNavLink();
  setupScrollAnimations();
  setupCounters();
});

/* =========================================================================
   1. PRELOADER FADE-OUT CONTROLLER
   ========================================================================= */
function setupPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  // Wait for page to fully load, with a max safety timeout of 3.5 seconds
  const fadeOut = () => {
    preloader.style.opacity = '0';
    preloader.style.visibility = 'hidden';
    setTimeout(() => {
      preloader.remove();
    }, 600); // Matches CSS transition duration
  };

  window.addEventListener('load', fadeOut);
  
  // Backup timeout
  setTimeout(fadeOut, 3500);
}

/* =========================================================================
   2. STICKY HEADER SCROLL CONTROL
   ========================================================================= */
function setupStickyHeader() {
  const nav = document.querySelector('.header-nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
}

/* =========================================================================
   3. MOBILE NAVIGATION HAMBURGER DRAWER
   ========================================================================= */
function setupMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  
  if (!toggle || !menu) return;

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    toggle.classList.toggle('active');
    menu.classList.toggle('active');
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) {
      toggle.classList.remove('active');
      menu.classList.remove('active');
    }
  });

  // Close menu when clicking a link
  menu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      menu.classList.remove('active');
    });
  });
}

/* =========================================================================
   4. HOMEPAGE ACCORDION COMPONENT
   ========================================================================= */
function setupAccordions() {
  const accordionItems = document.querySelectorAll('.accordion-item');
  if (accordionItems.length === 0) return;

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    const content = item.querySelector('.accordion-content');

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other items
      accordionItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherContent = otherItem.querySelector('.accordion-content');
        if (otherContent) otherContent.style.maxHeight = '0';
      });

      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
        // Set dynamic height based on scrollHeight
        content.style.maxHeight = `${content.scrollHeight}px`;
      } else {
        item.classList.remove('active');
        content.style.maxHeight = '0';
      }
    });
  });

  // Open first item by default
  const firstItem = accordionItems[0];
  if (firstItem) {
    firstItem.classList.add('active');
    const firstContent = firstItem.querySelector('.accordion-content');
    if (firstContent) {
      firstContent.style.maxHeight = `${firstContent.scrollHeight}px`;
    }
  }
}

/* =========================================================================
   5. HI PAPA CLOUD PRICING MATRIX TOGGLE
   ========================================================================= */
function setupPricingSwitch() {
  const switchInput = document.getElementById('billing-toggle') || document.getElementById('plan-toggle');
  if (!switchInput) return;

  // Handle plan-toggle (Monthly/Annual hidden toggle)
  if (switchInput.id === 'plan-toggle') {
    const monthlyLabel = document.getElementById('label-monthly');
    const annualLabel  = document.getElementById('label-annual');

    switchInput.addEventListener('change', () => {
      const isAnnual = switchInput.checked;
      document.querySelectorAll('.price-monthly').forEach((el) => {
        el.classList.toggle('hidden', isAnnual);
      });
      document.querySelectorAll('.price-annual').forEach((el) => {
        el.classList.toggle('hidden', !isAnnual);
      });
      if (monthlyLabel) monthlyLabel.classList.toggle('active', !isAnnual);
      if (annualLabel)  annualLabel.classList.toggle('active', isAnnual);
    });
    return;
  }

  // Handle billing-toggle (Object updates)
  const monthlyPrices = {
    'host': '$4.99 <span>/ mo</span>',
    'ssd': '$29.99 <span>/ mo</span>',
    'domain': '$9.99 <span>/ yr</span>',
    'ssl': 'FREE <span>w/ Hosting</span>',
    'backup': '$3.99 <span>/ mo</span>',
    'support': 'FREE <span>24/7 Priority</span>'
  };

  const annualPrices = {
    'host': '$3.99 <span>/ mo (billed annually)</span>',
    'ssd': '$24.99 <span>/ mo (billed annually)</span>',
    'domain': '$7.99 <span>/ yr</span>',
    'ssl': 'FREE <span>w/ Hosting</span>',
    'backup': '$2.99 <span>/ mo (billed annually)</span>',
    'support': 'FREE <span>24/7 Priority</span>'
  };

  const priceElements = {
    'host': document.getElementById('price-host'),
    'ssd': document.getElementById('price-ssd'),
    'domain': document.getElementById('price-domain'),
    'ssl': document.getElementById('price-ssl'),
    'backup': document.getElementById('price-backup'),
    'support': document.getElementById('price-support')
  };

  switchInput.addEventListener('change', () => {
    const prices = switchInput.checked ? annualPrices : monthlyPrices;
    
    for (const key in priceElements) {
      const el = priceElements[key];
      if (el) {
        el.style.opacity = '0';
        setTimeout(() => {
          el.innerHTML = prices[key];
          el.style.opacity = '1';
        }, 150);
      }
    }
  });
}

/* =========================================================================
   6. INDUSTRIES SERVED - HORIZONTAL CAROUSEL SLIDER
   ========================================================================= */
function setupHorizontalSlider() {
  // Generic h-slider-track mouse drag scrolling
  const scrollTracks = document.querySelectorAll('.h-slider-track');
  scrollTracks.forEach(track => {
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    track.addEventListener('mousedown', (e) => {
      isDown = true;
      track.style.scrollBehavior = 'auto';
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });

    track.addEventListener('mouseleave', () => { isDown = false; });
    track.addEventListener('mouseup',    () => { isDown = false; });
    
    track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.5;
      track.scrollLeft = scrollLeft - walk;
    });
  });

  const container = document.getElementById('slider-container');
  const track = document.getElementById('slider-track');
  const btnPrev = document.getElementById('slider-prev');
  const btnNext = document.getElementById('slider-next');

  if (!container || !track || !btnPrev || !btnNext) return;

  let isDragging = false;
  let startX;
  let scrollLeft;
  let currentTranslate = 0;
  let maxTranslate = 0;

  function updateLimits() {
    const containerWidth = container.offsetWidth;
    const trackWidth = track.scrollWidth;
    maxTranslate = Math.min(0, containerWidth - trackWidth);
  }
  updateLimits();
  window.addEventListener('resize', updateLimits);

  track.addEventListener('mousedown', (e) => {
    isDragging = true;
    track.style.transition = 'none';
    startX = e.pageX - track.offsetLeft;
    scrollLeft = currentTranslate;
  });

  window.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    track.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    
    if (currentTranslate > 0) {
      currentTranslate = 0;
    } else if (currentTranslate < maxTranslate) {
      currentTranslate = maxTranslate;
    }
    track.style.transform = `translateX(${currentTranslate}px)`;
  });

  track.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = x - startX;
    currentTranslate = scrollLeft + walk;

    if (currentTranslate > 0) {
      currentTranslate = currentTranslate * 0.3;
    } else if (currentTranslate < maxTranslate) {
      currentTranslate = maxTranslate + (currentTranslate - maxTranslate) * 0.3;
    }
    
    track.style.transform = `translateX(${currentTranslate}px)`;
  });

  track.addEventListener('touchstart', (e) => {
    isDragging = true;
    track.style.transition = 'none';
    startX = e.touches[0].pageX - track.offsetLeft;
    scrollLeft = currentTranslate;
  }, { passive: true });

  track.addEventListener('touchend', () => {
    if (!isDragging) return;
    isDragging = false;
    track.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    if (currentTranslate > 0) {
      currentTranslate = 0;
    } else if (currentTranslate < maxTranslate) {
      currentTranslate = maxTranslate;
    }
    track.style.transform = `translateX(${currentTranslate}px)`;
  });

  track.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const x = e.touches[0].pageX - track.offsetLeft;
    const walk = x - startX;
    currentTranslate = scrollLeft + walk;
    if (currentTranslate > 0) {
      currentTranslate = currentTranslate * 0.3;
    } else if (currentTranslate < maxTranslate) {
      currentTranslate = maxTranslate + (currentTranslate - maxTranslate) * 0.3;
    }
    track.style.transform = `translateX(${currentTranslate}px)`;
  }, { passive: true });

  const slideWidth = 410;
  
  btnNext.addEventListener('click', () => {
    updateLimits();
    currentTranslate = Math.max(maxTranslate, currentTranslate - slideWidth);
    track.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    track.style.transform = `translateX(${currentTranslate}px)`;
  });

  btnPrev.addEventListener('click', () => {
    currentTranslate = Math.min(0, currentTranslate + slideWidth);
    track.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    track.style.transform = `translateX(${currentTranslate}px)`;
  });
}

/* =========================================================================
   7. AUTO HIGHLIGHT CURRENT NAV LINK BASED ON ACTIVE PAGE
   ========================================================================= */
function setupActiveNavLink() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* =========================================================================
   8. SCROLL INTERSECTION OBSERVER ANIMATIONS
   ========================================================================= */
function setupScrollAnimations() {
  const animEls = document.querySelectorAll('.animate-in, .animate-left, .animate-right, .animate-scale');
  if (animEls.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  animEls.forEach(el => observer.observe(el));
}

/* =========================================================================
   9. STATS COUNTER ANIMATION
   ========================================================================= */
function setupCounters() {
  const counterEls = document.querySelectorAll('[data-counter]');
  if (counterEls.length === 0) return;

  function runCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 2000;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = prefix + Math.round(eased * target).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.done) {
        entry.target.dataset.done = 'true';
        runCounter(entry.target);
      }
    });
  }, { threshold: 0.6 });

  counterEls.forEach(el => counterObserver.observe(el));
}
