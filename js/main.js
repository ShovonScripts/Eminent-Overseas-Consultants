// ======================
// LANGUAGE MANAGEMENT SYSTEM
// ======================

class LanguageManager {
  constructor() {
    this.currentLang = localStorage.getItem('language') || 'en';
    this.marqueeContent = {
      en: [
        "Eminent Overseas & Consultants | Japan & UK Study Guidance | Ethical Visa Support",
        "Japanese Language Training (N5/N4) | UK Higher Education Counseling",
        "No Visa Guarantees | Transparent Process | Guardian-Friendly Approach",
        "Dhaka Office | Sat–Thu, 10:00 AM–6:00 PM | Book Your Free Consultation"
      ],
      ja: [
        "エミネント海外留学コンサルタント | 日本・英国留学サポート | 倫理的ビザガイダンス",
        "日本語研修 (N5/N4) | 英国高等教育カウンセリング",
        "ビザ保証なし | 透明なプロセス | 保護者向けサポート",
        "ダッカオフィス | 土〜木、午前10時〜午後6時 | 無料相談予約"
      ]
    };
  }

  init() {
    this.loadLanguage();
    this.setupEventListeners();
    this.updateMarquee();
  }

  loadLanguage() {
    // Set HTML lang attribute
    document.documentElement.lang = this.currentLang;
    
    // Update language toggle buttons
    this.updateToggleButtons();
    
    // Update all text content
    this.updateAllText();
  }

  updateToggleButtons() {
    const toggleText = this.currentLang === 'en' ? 'EN' : 'JP';
    const toggleMobile = document.getElementById('langToggleMobile');
    const toggleDesktop = document.getElementById('langToggleDesktop');
    
    if (toggleMobile) toggleMobile.textContent = toggleText;
    if (toggleDesktop) toggleDesktop.textContent = toggleText;
  }

  updateAllText() {
    // First, update the current year before any language changes
    this.updateCurrentYear();
    
    // Update all elements with data-en and data-ja attributes
    // BUT skip elements that contain #currentYear
    document.querySelectorAll('[data-en], [data-ja]').forEach(element => {
      // Skip updating if this element contains the current year span
      if (element.innerHTML.includes('currentYear')) {
        return;
      }
      
      const text = element.dataset[this.currentLang];
      if (text) {
        // Check if the text contains the current year placeholder
        if (text.includes('currentYear')) {
          // Replace placeholder with actual year
          const currentYear = new Date().getFullYear();
          element.innerHTML = text.replace('currentYear', `<span id="currentYear">${currentYear}</span>`);
        } else {
          element.innerHTML = text;
        }
      }
    });

    // Update title tag
    const titleElement = document.querySelector('title');
    if (titleElement) {
      if (this.currentLang === 'ja') {
        const jaTitle = titleElement.getAttribute('data-ja') || 'エミネント海外留学コンサルタント | 日本・英国留学ガイダンス';
        titleElement.textContent = jaTitle;
      } else {
        const enTitle = titleElement.getAttribute('data-en') || 'Eminent Overseas & Consultants | Japan & UK Study Abroad Guidance';
        titleElement.textContent = enTitle;
      }
    }
    
    // Update form placeholders
    this.updateFormPlaceholders();
  }

  updateFormPlaceholders() {
    const messageTextarea = document.getElementById('message');
    if (messageTextarea) {
      const placeholder = messageTextarea.getAttribute(`data-${this.currentLang}-placeholder`);
      if (placeholder) {
        messageTextarea.placeholder = placeholder;
      }
    }
  }

  updateMarquee() {
    const marqueeTrack = document.querySelector('.marquee-track');
    if (!marqueeTrack) return;

    const content = this.marqueeContent[this.currentLang];
    
    // Clear existing content
    marqueeTrack.innerHTML = '';
    
    // Create duplicate content for seamless loop (2 sets)
    const items = [...content, ...content].map(item => {
      const div = document.createElement('div');
      div.className = 'marquee-item';
      div.innerHTML = `
        <span class="marquee-dot"></span>
        ${item}
      `;
      return div;
    });
    
    // Append all items
    items.forEach(item => marqueeTrack.appendChild(item));
    
    // Restart animation
    marqueeTrack.style.animation = 'none';
    requestAnimationFrame(() => {
      marqueeTrack.style.animation = 'marqueeMove 25s linear infinite';
    });
  }

  updateCurrentYear() {
    const yearElements = document.querySelectorAll('#currentYear');
    if (yearElements.length > 0) {
      const currentYear = new Date().getFullYear();
      yearElements.forEach(element => {
        element.textContent = currentYear;
      });
    }
  }

  switchLanguage() {
    const newLang = this.currentLang === 'en' ? 'ja' : 'en';
    this.currentLang = newLang;
    localStorage.setItem('language', newLang);
    this.loadLanguage();
    this.updateMarquee();
  }

  setupEventListeners() {
    // Language toggle buttons
    const langToggleMobile = document.getElementById('langToggleMobile');
    const langToggleDesktop = document.getElementById('langToggleDesktop');
    
    if (langToggleMobile) {
      langToggleMobile.addEventListener('click', () => this.switchLanguage());
    }
    
    if (langToggleDesktop) {
      langToggleDesktop.addEventListener('click', () => this.switchLanguage());
    }
  }
}

// ======================
// THEME MANAGEMENT
// ======================

class ThemeManager {
  constructor() {
    this.currentTheme = localStorage.getItem('theme') || 'light';
  }

  init() {
    this.applyTheme(this.currentTheme);
    this.setupEventListeners();
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    this.setToggleIcon(theme);
  }

  setToggleIcon(theme) {
    const icon = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    document.querySelectorAll('.theme-toggle i').forEach(el => {
      el.className = icon;
    });
  }

  toggleTheme() {
    const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.currentTheme = newTheme;
    this.applyTheme(newTheme);
  }

  setupEventListeners() {
    document.querySelectorAll('.theme-toggle').forEach(toggle => {
      toggle.addEventListener('click', () => this.toggleTheme());
    });
  }
}

// ======================
// HERO 50/50 TEXT + VIDEO
// ======================

class HeroVideoSection {
  constructor() {
    this.videos = [
      { id: '6q9yHDoIu14', title: 'Interview with Sheikh Abdur Rashid Shawon' },
      { id: 'QQqzbgUUEDQ', title: 'Friends Inspired Him to Study in Japan | Shahin\'s Story' },
      { id: 'XwrIWm7762M', title: 'Japan Success Story | Shafiqul' },
      { id: 'CiQMyWfAoWs', title: 'Zihad Inspired His Cousins to Follow Him to Japan' },
      { id: 'UVZ7toQM6ww', title: 'Girls Can Dream Big Too | Shimu\'s Inspiring Japan Story' },
      { id: 'ysWcU0Nwq7Q', title: 'All 3 Brothers Are Now in Japan! | Nayem & Father\'s Interview' },
      { id: 'lp5LtB3mr2o', title: 'Japan Student Visa Success | Arnab Interview' },
      { id: 'Mou3fk3h5_Q', title: 'Father\'s Happiness After Son\'s Japan Visa | Faisal Jamil' },
      { id: 'WQAiuGR2YVs', title: 'How Tafimul Sufian Started His Japan Journey' },
      { id: 'eva75SM3b9I', title: 'Why I Chose Japan Over Europe | MD Rafi' },
      { id: 'M7iB3xNJSdg', title: 'Transparent Loan Support for Japan Study | Md Anik' },
      { id: 'zdYyIGONFkY', title: 'How Mehedi Islam Sajib Achieved His Japan Dream' },
      { id: 'PVNtPaOgRBM', title: 'How Kayas Loskor Achieved His Japan Student Visa' },
      { id: 'fHcyF5RHpq0', title: 'Tazim Chowdhury Interview | July Session 2026' },
      { id: 'TNqaPvTK8_0', title: 'Mithila\'s Visa Success | A Family\'s Japan Dream' },
      { id: 'qgDBN857kVE', title: 'How I Got My Japan Student Visa | Real Student Experience' },
    ];
    this.currentIndex = 0;
    this.ytReady = false;
  }

  init() {
    this.wrap = document.getElementById('heroVideoWrap');
    this.thumb = document.getElementById('heroVideoThumb');
    this.frame = document.getElementById('heroVideoFrame');
    this.playBtn = document.getElementById('heroVideoPlay');
    this.titleEl = document.getElementById('heroVideoTitle');
    this.countEl = document.getElementById('heroVideoCount');
    this.prevBtn = document.getElementById('heroVideoPrev');
    this.nextBtn = document.getElementById('heroVideoNext');
    this.thumbsRow = document.getElementById('heroThumbsRow');

    this.buildThumbs();
    this.loadVideo(this.currentIndex);
    this.setupListeners();
    this.loadYouTubeAPI();
  }

  loadYouTubeAPI() {
    if (window.YT && window.YT.Player) { this.ytReady = true; return; }
    if (document.getElementById('youtube-api-script')) return;
    const tag = document.createElement('script');
    tag.id = 'youtube-api-script';
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
    window.onYouTubeIframeAPIReady = () => { this.ytReady = true; };
  }

  buildThumbs() {
    this.thumbsRow.innerHTML = '';
    this.videos.forEach(function(v, i) {
      const el = document.createElement('div');
      el.className = 'hero-thumb-item' + (i === 0 ? ' active' : '');
      el.innerHTML = '<img src="https://img.youtube.com/vi/' + v.id + '/mqdefault.jpg" alt="" loading="lazy"><div class="thumb-overlay"><i class="fas fa-play"></i></div>';
      el.addEventListener('click', function() { this.selectVideo(i); }.bind(this));
      this.thumbsRow.appendChild(el);
    }, this);
  }

  loadVideo(index) {
    const v = this.videos[index];
    if (!v) return;
    this.currentIndex = index;
    this.thumb.src = 'https://img.youtube.com/vi/' + v.id + '/maxresdefault.jpg';
    this.thumb.alt = v.title;
    this.titleEl.textContent = v.title;
    this.countEl.textContent = (index + 1) + '/' + this.videos.length;
    this.wrap.classList.remove('playing');
    this.frame.innerHTML = '';

    const items = this.thumbsRow.querySelectorAll('.hero-thumb-item');
    items.forEach(function(el, i) { el.classList.toggle('active', i === index); });
    const active = items[index];
    if (active) active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
  }

  playCurrent() {
    if (!this.ytReady) return;
    const v = this.videos[this.currentIndex];
    if (!v || this.wrap.classList.contains('playing')) return;
    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube.com/embed/' + v.id + '?autoplay=1&rel=0&modestbranding=1&origin=' + window.location.origin;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.setAttribute('allowfullscreen', 'true');
    this.frame.appendChild(iframe);
    this.wrap.classList.add('playing');
  }

  selectVideo(index) {
    if (index === this.currentIndex) { this.playCurrent(); return; }
    this.loadVideo(index);
  }

  nextVideo() { this.loadVideo((this.currentIndex + 1) % this.videos.length); }
  prevVideo() { this.loadVideo((this.currentIndex - 1 + this.videos.length) % this.videos.length); }

  setupListeners() {
    this.playBtn.addEventListener('click', function() { this.playCurrent(); }.bind(this));
    this.wrap.addEventListener('click', function() { this.playCurrent(); }.bind(this));
    this.prevBtn.addEventListener('click', function() { this.prevVideo(); }.bind(this));
    this.nextBtn.addEventListener('click', function() { this.nextVideo(); }.bind(this));
  }
}

// ======================
// COMPANY OVERVIEW SLIDER
// ======================

class CompanyOverviewSlider {
  constructor() {
    this.currentSlide = 0;
    this.slides = [];
    this.totalSlides = 0;
    this.autoSlideInterval = null;
    this.autoSlideDelay = 5000;
    this.isAutoPlaying = true;
  }

  init() {
    this.getSlides();
    if (this.totalSlides === 0) return;
    
    this.setupEventListeners();
    this.updateSliderPosition();
    this.startAutoSlide();
    this.updateCounter();
  }

  getSlides() {
    this.slides = document.querySelectorAll('.overview-slide');
    this.totalSlides = this.slides.length;
    return this.totalSlides;
  }

  goToSlide(index) {
    if (index >= this.totalSlides) {
      this.currentSlide = 0;
    } else if (index < 0) {
      this.currentSlide = this.totalSlides - 1;
    } else {
      this.currentSlide = index;
    }
    
    this.updateSliderPosition();
    this.updateActiveDot();
    this.updateProgressBar();
    this.updateCounter();
  }

  nextSlide() {
    this.goToSlide(this.currentSlide + 1);
  }

  prevSlide() {
    this.goToSlide(this.currentSlide - 1);
  }

  updateSliderPosition() {
    const track = document.getElementById('overviewSliderTrack');
    if (track) {
      const slideWidth = 100;
      track.style.transform = `translateX(-${this.currentSlide * slideWidth}%)`;
      
      this.slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === this.currentSlide);
      });
    }
  }

  updateActiveDot() {
    const dots = document.querySelectorAll('.slider-dot');
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === this.currentSlide);
    });
  }

  updateProgressBar() {
    const progressBar = document.getElementById('progressBar');
    if (progressBar && this.totalSlides > 0) {
      const progress = ((this.currentSlide + 1) / this.totalSlides) * 100;
      progressBar.style.width = `${progress}%`;
    }
  }

  updateCounter() {
    const currentSlideEl = document.getElementById('currentSlide');
    const totalSlidesEl = document.getElementById('totalSlides');
    
    if (currentSlideEl) {
      currentSlideEl.textContent = this.currentSlide + 1;
    }
    
    if (totalSlidesEl) {
      totalSlidesEl.textContent = this.totalSlides;
    }
  }

  startAutoSlide() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
    
    this.autoSlideInterval = setInterval(() => {
      if (this.isAutoPlaying) {
        this.nextSlide();
      }
    }, this.autoSlideDelay);
  }

  stopAutoSlide() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
      this.autoSlideInterval = null;
    }
  }

  setupEventListeners() {
    const prevBtn = document.getElementById('overviewSliderPrev');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        this.prevSlide();
        this.restartAutoSlide();
      });
    }

    const nextBtn = document.getElementById('overviewSliderNext');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.nextSlide();
        this.restartAutoSlide();
      });
    }

    const dots = document.querySelectorAll('.slider-dot');
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        this.goToSlide(index);
        this.restartAutoSlide();
      });
    });

    const sliderWrapper = document.querySelector('.overview-slider-wrapper');
    if (sliderWrapper) {
      sliderWrapper.addEventListener('mouseenter', () => {
        this.isAutoPlaying = false;
      });
      
      sliderWrapper.addEventListener('mouseleave', () => {
        this.isAutoPlaying = true;
        this.startAutoSlide();
      });
    }

    let touchStartX = 0;
    let touchEndX = 0;
    
    const sliderContainer = document.querySelector('.slider-aspect-ratio');
    if (sliderContainer) {
      sliderContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      
      sliderContainer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        this.handleSwipe(touchStartX, touchEndX);
      }, { passive: true });
    }
  }

  handleSwipe(startX, endX) {
    const swipeThreshold = 50;
    const diff = startX - endX;
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        this.nextSlide();
      } else {
        this.prevSlide();
      }
      this.restartAutoSlide();
    }
  }

  restartAutoSlide() {
    this.stopAutoSlide();
    this.startAutoSlide();
  }
}

// ======================
// CONTACT FORM HANDLER
// ======================

class ContactFormHandler {
  constructor() {
    this.form = document.getElementById('enquiryForm');
    this.isSubmitting = false;
  }

  init() {
    if (!this.form) return;
    
    this.setupFormValidation();
    this.setupFormSubmission();
  }

  setupFormValidation() {
    // HTML5 validation with custom styling
    this.form.addEventListener('submit', (e) => {
      if (this.form.checkValidity() === false) {
        e.preventDefault();
        e.stopPropagation();
      }
      this.form.classList.add('was-validated');
    });

    // Real-time validation for better UX
    const inputs = this.form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
      input.addEventListener('blur', () => {
        if (input.value) {
          input.classList.add('was-validated');
        }
      });
    });
  }

  setupFormSubmission() {
    this.form.addEventListener('submit', (e) => {
      // Only prevent default if validation fails or already submitting
      if (!this.form.checkValidity() || this.isSubmitting) {
        e.preventDefault();
        e.stopPropagation();
        this.form.classList.add('was-validated');
        return;
      }

      // If validation passes, show loading state but let form submit normally
      this.isSubmitting = true;
      this.showLoadingState();
      
      // The form will submit normally to send_email.php
      // PHP will handle the redirect
    });
  }

  showLoadingState() {
    const submitBtn = this.form.querySelector('button[type="submit"]');
    if (!submitBtn) return;

    const currentLang = document.documentElement.lang || 'en';
    const originalContent = submitBtn.innerHTML;
    
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';
    submitBtn.style.cursor = 'not-allowed';
    
    if (currentLang === 'ja') {
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>送信中...';
    } else {
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
    }

    // Reset after 10 seconds (fallback in case something goes wrong)
    setTimeout(() => {
      if (this.isSubmitting) {
        submitBtn.innerHTML = originalContent;
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        submitBtn.style.cursor = 'pointer';
        this.isSubmitting = false;
      }
    }, 10000);
  }
}

// ======================
// MAIN APPLICATION
// ======================

class App {
  constructor() {
    this.languageManager = new LanguageManager();
    this.themeManager = new ThemeManager();
    this.heroVideoSection = new HeroVideoSection();
    this.companyOverviewSlider = new CompanyOverviewSlider();
    this.contactFormHandler = new ContactFormHandler();
  }

  init() {
    // Initialize managers
    this.languageManager.init();
    this.themeManager.init();
    
    // Initialize hero video section if exists
    if (document.querySelector('.hero-section')) {
      this.heroVideoSection.init();
    }
    
    // Initialize company overview slider if exists
    if (document.querySelector('.overview-slider-track')) {
      this.companyOverviewSlider.init();
    }

    // Initialize contact form handler
    this.contactFormHandler.init();

    // Initialize other components
    this.initScrollAnimations();
    this.initNavbarScroll();
    this.initCounters();
    this.initBackToTop();
    this.initEventListeners();
    this.initCurrentYear();
    this.initMobileMenu();
    this.initFAQAccordion();
    this.initSmoothScroll();
    this.initScrollProgress();
    this.initParallax();
    this.initButtonRipple();
    this.initTabTransitions();
    // Hook language switch to update heading text and re-init rotating text
    const origSwitch = this.languageManager.switchLanguage.bind(this.languageManager);
    this.languageManager.switchLanguage = () => {
      origSwitch();
      setTimeout(() => this.updateHeadingText(), 50);
    };
    // Also update heading on initial load
    this.updateHeadingText();

    // Force update current year on load
    setTimeout(() => {
      this.languageManager.updateCurrentYear();
    }, 100);
  }

  initScrollAnimations() {
    if (this._scrollObserver) this._scrollObserver.disconnect();

    const observerOptions = { 
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    this._scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    const animateEls = document.querySelectorAll('.animate-on-scroll');
    animateEls.forEach(el => {
      const variant = el.getAttribute('data-animate');
      if (variant) el.classList.add(variant);
      this._scrollObserver.observe(el);
    });

    if (!this._scrollLoadInit) {
      this._scrollLoadInit = true;
      window.addEventListener('load', () => {
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight - 50) {
            el.classList.add('visible');
          }
        });
      });
    }
  }

  initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    }
    
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    if (counters.length === 0) return;
    
    let counterStarted = false;

    const animateCounter = () => {
      const speed = 200;

      counters.forEach(counter => {
        const target = Number(counter.getAttribute('data-count') || 0);
        const suffix = counter.getAttribute('data-suffix') || '';
        const currentText = counter.innerText;
        const current = Number(currentText.replace(/[^0-9]/g, '') || 0);
        const increment = target / speed;

        if (current < target) {
          const newValue = Math.ceil(current + increment);
          counter.innerText = newValue + suffix;
        } else {
          counter.innerText = target + suffix;
        }
      });

      const stillCounting = Array.from(counters).some(c => {
        const target = Number(c.getAttribute('data-count') || 0);
        const value = Number(c.innerText.replace(/[^0-9]/g, '') || 0);
        return value < target;
      });

      if (stillCounting) {
        requestAnimationFrame(animateCounter);
      }
    };

    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counterStarted) {
          counterStarted = true;
          animateCounter();
        }
      });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) statsObserver.observe(statsSection);
  }

  initBackToTop() {
    const backTopBtn = document.getElementById('backTop');
    if (!backTopBtn) return;

    const updateBackTopVisibility = () => {
      if (window.scrollY > 300) {
        backTopBtn.classList.add('show');
      } else {
        backTopBtn.classList.remove('show');
      }
    };

    updateBackTopVisibility();

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateBackTopVisibility();
          ticking = false;
        });
        ticking = true;
      }
    });

    backTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  initEventListeners() {
    const marquee = document.querySelector('.top-marquee');
    if (marquee) {
      marquee.addEventListener('mouseenter', () => {
        const track = marquee.querySelector('.marquee-track');
        if (track) track.style.animationPlayState = 'paused';
      });
      
      marquee.addEventListener('mouseleave', () => {
        const track = marquee.querySelector('.marquee-track');
        if (track) track.style.animationPlayState = 'running';
      });
    }
  }

  initCurrentYear() {
    if (this.languageManager && this.languageManager.updateCurrentYear) {
      this.languageManager.updateCurrentYear();
    } else {
      const yearEl = document.getElementById('currentYear');
      if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    }
  }

  initMobileMenu() {
    const regularNavLinks = document.querySelectorAll('.nav-link:not(.dropdown-toggle)');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (regularNavLinks && navbarCollapse) {
      regularNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
          if (window.innerWidth < 992) {
            if (e.target.closest('.dropdown-menu')) {
              return;
            }
            
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
            if (bsCollapse) {
              bsCollapse.hide();
            }
          }
        });
      });
    }
    
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    dropdownToggles.forEach(toggle => {
      toggle.addEventListener('click', function(e) {
        if (window.innerWidth < 992) {
          e.stopPropagation();
          
          const dropdownMenu = this.nextElementSibling;
          if (dropdownMenu && dropdownMenu.classList.contains('dropdown-menu')) {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            
            document.querySelectorAll('.dropdown-toggle').forEach(otherToggle => {
              if (otherToggle !== this) {
                otherToggle.setAttribute('aria-expanded', 'false');
                const otherMenu = otherToggle.nextElementSibling;
                if (otherMenu && otherMenu.classList.contains('dropdown-menu')) {
                  otherMenu.style.display = 'none';
                }
              }
            });
            
            if (isExpanded) {
              this.setAttribute('aria-expanded', 'false');
              dropdownMenu.style.display = 'none';
            } else {
              this.setAttribute('aria-expanded', 'true');
              dropdownMenu.style.display = 'block';
            }
          }
        }
      });
    });
    
    document.addEventListener('click', (e) => {
      if (window.innerWidth < 992) {
        const isDropdownToggle = e.target.closest('.dropdown-toggle');
        const isDropdownMenu = e.target.closest('.dropdown-menu');
        
        if (!isDropdownToggle && !isDropdownMenu) {
          document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
            toggle.setAttribute('aria-expanded', 'false');
            const menu = toggle.nextElementSibling;
            if (menu && menu.classList.contains('dropdown-menu')) {
              menu.style.display = 'none';
            }
          });
        }
      }
    });
  }

  initFAQAccordion() {
    const accordionButtons = document.querySelectorAll('.accordion-button');
    
    accordionButtons.forEach(button => {
      button.addEventListener('click', () => {
        const collapseElement = button.nextElementSibling;
        if (collapseElement.classList.contains('show')) {
          collapseElement.style.maxHeight = collapseElement.scrollHeight + 'px';
          setTimeout(() => {
            collapseElement.style.maxHeight = '0';
          }, 10);
        } else {
          collapseElement.style.maxHeight = collapseElement.scrollHeight + 'px';
          setTimeout(() => {
            collapseElement.style.maxHeight = 'none';
          }, 300);
        }
      });
    });
  }

  initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
          const marqueeHeight = document.querySelector('.top-marquee')?.offsetHeight || 0;
          const heroHeight = document.querySelector('.hero-section')?.offsetHeight || 0;
          let offsetTop = targetElement.offsetTop;
          
          if (heroHeight > 0 && targetId !== '#home') {
            offsetTop = offsetTop - navbarHeight - marqueeHeight;
          } else {
            offsetTop = offsetTop - navbarHeight - marqueeHeight - heroHeight;
          }
          
          window.scrollTo({
            top: Math.max(offsetTop, 0),
            behavior: 'smooth'
          });
        }
      });
    });
  }

  initScrollProgress() {
    const bar = document.createElement('div');
    bar.id = 'scrollProgress';
    document.body.prepend(bar);

    const update = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = h > 0 ? (window.scrollY / h * 100) + '%' : '0%';
    };

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => { update(); ticking = false; });
        ticking = true;
      }
    });
  }

  updateHeadingText() {
    const h1 = document.querySelector('.lang-heading');
    if (!h1) return;
    const lang = document.documentElement.lang || 'en';
    if (lang === 'ja') {
      h1.innerHTML = '日本と英国への旅はここから始まります';
    } else if (!h1.querySelector('.hero-rotate-text')) {
      h1.innerHTML = 'Your Journey to <span class="hero-rotate-text" data-words="Japan|the UK|Your Future" data-period="2600">Japan</span> Starts Here';
      this.initRotatingText();
    } else {
      this.initRotatingText();
    }
  }

  initRotatingText() {
    const el = document.querySelector('.hero-rotate-text');
    if (!el) return;

    if (this._rotateInterval) clearInterval(this._rotateInterval);

    const words = (el.getAttribute('data-words') || '').split('|').map(w => w.trim());
    const period = parseInt(el.getAttribute('data-period')) || 2500;
    if (words.length < 2) return;

    let i = words.indexOf(el.textContent);
    if (i < 0) i = 0;

    this._rotateInterval = setInterval(() => {
      i = (i + 1) % words.length;
      el.style.opacity = '0';
      setTimeout(() => {
        el.textContent = words[i];
        el.style.opacity = '1';
      }, 150);
    }, period);
  }

  initParallax() {
    const els = document.querySelectorAll('[data-parallax-speed]');
    if (els.length === 0) return;

    const update = () => {
      const sy = window.scrollY;
      els.forEach(el => {
        const speed = parseFloat(el.getAttribute('data-parallax-speed')) || 0.1;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        if (center < window.innerHeight + 200 && center > -200) {
          el.style.transform = `translateY(${sy * speed}px)`;
        }
      });
    };

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => { update(); ticking = false; });
        ticking = true;
      }
    });
  }

  initButtonRipple() {
    document.querySelectorAll('.btn:not([disabled])').forEach(btn => {
      btn.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        const ripple = document.createElement('span');
        ripple.className = 'btn-ripple';
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        this.appendChild(ripple);
        ripple.addEventListener('animationend', () => ripple.remove());
      });
    });
  }

  initTabTransitions() {
    const container = document.querySelector('.team-tabs');
    if (!container) return;
    container.classList.add('tab-fade');

    container.addEventListener('click', e => {
      const btn = e.target.closest('.team-tab-btn');
      if (!btn) return;

      const tabId = btn.getAttribute('data-tab');
      const allBtns = container.querySelectorAll('.team-tab-btn');
      const allContents = container.querySelectorAll('.team-tab-content');

      allBtns.forEach(b => b.classList.remove('active'));
      allContents.forEach(c => {
        c.classList.remove('active');
        c.style.display = 'none';
      });

      btn.classList.add('active');
      const target = document.getElementById(tabId + '-tab');
      if (target) {
        target.style.display = 'block';
        requestAnimationFrame(() => target.classList.add('active'));
      }
    });
  }

}

// ======================
// INITIALIZE APP
// ======================

document.addEventListener('DOMContentLoaded', () => {
  try {
    const app = new App();
    app.init();
    window.app = app;
    
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    if (tooltipTriggerList.length > 0 && typeof bootstrap !== 'undefined') {
      tooltipTriggerList.forEach(tooltipTriggerEl => {
        new bootstrap.Tooltip(tooltipTriggerEl);
      });
    }
    
    const navbarCollapse = document.querySelector('.navbar-collapse');
    if (navbarCollapse && typeof bootstrap !== 'undefined') {
      new bootstrap.Collapse(navbarCollapse, {
        toggle: false
      });
    }
    
  } catch (error) {
    console.error('Error initializing app:', error);
  }
});

// ======================
// CURRENT YEAR UPDATER
// ======================

(function() {
  function updateCurrentYear() {
    const yearElements = document.querySelectorAll('#currentYear');
    if (yearElements.length > 0) {
      const currentYear = new Date().getFullYear();
      yearElements.forEach(element => {
        if (element.textContent !== currentYear.toString()) {
          element.textContent = currentYear;
        }
      });
    }
  }
  
  document.addEventListener('DOMContentLoaded', updateCurrentYear);
  setInterval(updateCurrentYear, 1000);
})();

// Alumni Modal Logic
document.addEventListener('DOMContentLoaded', function() {
  const alumniModal = document.getElementById('alumniModal');
  const alumniModalImg = document.getElementById('alumniModalImg');
  const alumniModalContent = document.getElementById('alumniModalContent');
  const alumniModalClose = document.getElementById('alumniModalClose');
  
  if(alumniModal) {
    const marqueeImages = document.querySelectorAll('.marquee-image-item img, .custom-gallery-item img, .gallery-item img');
    marqueeImages.forEach(img => {
      img.parentElement.addEventListener('click', () => {
        alumniModalImg.src = img.src;
        alumniModal.style.display = 'flex';
        // Trigger reflow to restart animation
        void alumniModalContent.offsetWidth;
        alumniModalContent.classList.add('flip-in');
      });
    });

    const closeModal = () => {
      alumniModalContent.classList.remove('flip-in');
      setTimeout(() => {
        alumniModal.style.display = 'none';
      }, 600);
    };

    if(alumniModalClose) {
      alumniModalClose.addEventListener('click', closeModal);
    }

    alumniModal.addEventListener('click', (e) => {
      if (e.target === alumniModal) {
        closeModal();
      }
    });
  }
});
