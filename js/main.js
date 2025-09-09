// ===========================
// Ambient Cursor
// ===========================
class AmbientCursor {
  constructor() {
    this.cursor = document.createElement('div');
    this.cursor.className = 'ambient-cursor';
    this.particles = [];
    this.init();
  }
  
  init() {
    document.body.appendChild(this.cursor);
    this.createParticles();
    this.bindEvents();
    this.addStyles();
  }
  
  createParticles() {
    for(let i = 0; i < 5; i++) {
      const particle = document.createElement('span');
      particle.className = 'cursor-particle';
      this.cursor.appendChild(particle);
      this.particles.push({
        element: particle,
        x: 0, y: 0,
        delay: i * 0.05
      });
    }
  }
  
  bindEvents() {
    document.addEventListener('mousemove', (e) => {
      this.updatePosition(e.clientX, e.clientY);
    });
    
    document.addEventListener('mouseleave', () => {
      this.cursor.style.opacity = '0';
    });
    
    document.addEventListener('mouseenter', () => {
      this.cursor.style.opacity = '1';
    });
  }
  
  updatePosition(x, y) {
    this.cursor.style.left = x + 'px';
    this.cursor.style.top = y + 'px';
    
    this.particles.forEach((particle, i) => {
      setTimeout(() => {
        particle.element.style.left = x + 'px';
        particle.element.style.top = y + 'px';
        particle.element.style.transform = `scale(${1 - i * 0.15})`;
        particle.element.style.opacity = 1 - i * 0.2;
      }, particle.delay * 1000);
    });
  }
  
  addStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .ambient-cursor {
        position: fixed;
        width: 20px;
        height: 20px;
        pointer-events: none;
        z-index: 9999;
        transition: opacity 0.3s ease;
        mix-blend-mode: difference;
      }
      
      .cursor-particle {
        position: fixed;
        width: 20px;
        height: 20px;
        background: rgba(201, 169, 97, 0.3);
        border-radius: 50%;
        pointer-events: none;
        transition: all 0.2s ease;
      }
    `;
    document.head.appendChild(style);
  }
}

// ===========================
// Text Reveal Animation
// ===========================
class TextReveal {
  constructor(selector) {
    this.elements = document.querySelectorAll(selector);
    this.init();
  }
  
  init() {
    this.elements.forEach(el => {
      const text = el.textContent;
      el.innerHTML = '';
      el.style.overflow = 'hidden';
      
      text.split('').forEach((char, i) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.opacity = '0';
        span.style.display = 'inline-block';
        span.style.transform = 'translateY(100%)';
        span.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${i * 0.02}s`;
        el.appendChild(span);
      });
    });
    
    this.observe();
  }
  
  observe() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting) {
          entry.target.querySelectorAll('span').forEach((span, i) => {
            setTimeout(() => {
              span.style.opacity = '1';
              span.style.transform = 'translateY(0)';
            }, i * 20);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    this.elements.forEach(el => observer.observe(el));
  }
}

// ===========================
// Menu Slider
// ===========================
class MenuSlider {
  constructor() {
    this.track = document.querySelector('.menu__track');
    this.prevBtn = document.querySelector('.menu__nav-btn--prev');
    this.nextBtn = document.querySelector('.menu__nav-btn--next');
    this.progressBar = document.querySelector('.menu__progress-bar');
    this.counter = document.querySelector('.menu__counter');
    this.courses = document.querySelectorAll('.menu__course');
    
    this.currentIndex = 0;
    this.totalSlides = this.courses.length;
    this.visibleItems = 3; // 한번에 3개 보임
    this.maxIndex = this.totalSlides - this.visibleItems; // 최대 인덱스 (7-3=4)
    
    if (this.track && this.prevBtn && this.nextBtn) {
      this.init();
    }
  }
  
  init() {
    this.updateSlider();
    this.bindEvents();
    this.setupDragScroll();
    
    // Handle window resize
    window.addEventListener('resize', () => {
      this.updateSlider();
    });
  }
  
  bindEvents() {
    this.prevBtn.addEventListener('click', () => this.prevSlide());
    this.nextBtn.addEventListener('click', () => this.nextSlide());
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') this.prevSlide();
      if (e.key === 'ArrowRight') this.nextSlide();
    });
    
    // Touch swipe
    let touchStartX = 0;
    let touchEndX = 0;
    
    this.track.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    });
    
    this.track.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].clientX;
      this.handleSwipe();
    });
    
    const handleSwipe = () => {
      const swipeThreshold = 50;
      const diff = touchStartX - touchEndX;
      
      if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) this.nextSlide();
        else this.prevSlide();
      }
    };
    
    this.handleSwipe = handleSwipe;
  }
  
  setupDragScroll() {
    let isDown = false;
    let startX;
    let scrollLeft;
    let hasMoved = false;
    
    this.track.addEventListener('mousedown', (e) => {
      isDown = true;
      hasMoved = false;
      this.track.style.cursor = 'grabbing';
      startX = e.pageX - this.track.offsetLeft;
      scrollLeft = this.track.scrollLeft;
    });
    
    this.track.addEventListener('mouseleave', () => {
      isDown = false;
      this.track.style.cursor = 'grab';
    });
    
    this.track.addEventListener('mouseup', () => {
      isDown = false;
      this.track.style.cursor = 'grab';
      
      if (hasMoved) {
        this.snapToClosest();
      }
    });
    
    this.track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      hasMoved = true;
      
      const x = e.pageX - this.track.offsetLeft;
      const walk = (x - startX) * 2;
      const slideWidth = 350 + 60; // card width + gap
      const currentTranslate = -this.currentIndex * slideWidth;
      this.track.style.transform = `translateX(${currentTranslate - walk}px)`;
    });
  }
  
  snapToClosest() {
    // Reset to current slide position
    this.updateSlider();
  }
  
  prevSlide() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.updateSlider();
    }
  }
  
  nextSlide() {
    if (this.currentIndex < this.maxIndex) {
      this.currentIndex++;
      this.updateSlider();
    }
  }
  
  updateSlider() {
    // 각 슬라이드의 너비 + gap 계산
    const slideWidth = 350 + 60; // 카드 너비 + gap
    const translateX = -this.currentIndex * slideWidth;
    this.track.style.transform = `translateX(${translateX}px)`;
    
    // Update progress bar
    const progress = this.maxIndex > 0 ? ((this.currentIndex / this.maxIndex) * 100) : 0;
    this.progressBar.style.width = `${progress}%`;
    
    // Update counter - 보이는 아이템 범위 표시
    const startItem = this.currentIndex + 1;
    const endItem = Math.min(this.currentIndex + this.visibleItems, this.totalSlides);
    this.counter.textContent = `${startItem}-${endItem} / ${this.totalSlides}`;
    
    // Update button states
    this.prevBtn.disabled = this.currentIndex === 0;
    this.nextBtn.disabled = this.currentIndex === this.maxIndex;
  }
  
  goToSlide(index) {
    if (index >= 0 && index < this.totalSlides) {
      this.currentIndex = index;
      this.updateSlider();
    }
  }
}

// ===========================
// Reservation System
// ===========================
class ReservationOrb {
  constructor() {
    this.orb = document.getElementById('reservationOrb');
    this.modal = document.getElementById('reservationModal');
    this.form = document.querySelector('.reservation-form');
    if (this.orb && this.modal) {
      this.init();
    }
  }
  
  init() {
    this.orb.addEventListener('click', () => {
      this.openModal();
    });
    
    const closeBtn = this.modal.querySelector('.reservation-modal__close');
    closeBtn.addEventListener('click', () => {
      this.closeModal();
    });
    
    // Close on background click
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) {
        this.closeModal();
      }
    });
    
    // Handle form submission
    if (this.form) {
      this.form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleSubmit();
      });
    }
    
    // Set minimum date to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.setAttribute('min', today);
    }
  }
  
  openModal() {
    this.modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  
  closeModal() {
    this.modal.classList.remove('active');
    document.body.style.overflow = '';
  }
  
  handleSubmit() {
    // In a real application, this would send data to a server
    const formData = new FormData(this.form);
    const data = Object.fromEntries(formData.entries());
    
    console.log('Reservation request:', data);
    
    // Show success message
    alert('예약 신청이 완료되었습니다. 확인 후 연락드리겠습니다.');
    
    this.form.reset();
    this.closeModal();
  }
}

// ===========================
// Smooth Parallax Effect
// ===========================
class SmoothParallax {
  constructor() {
    this.elements = document.querySelectorAll('[data-parallax]');
    if (this.elements.length > 0) {
      this.init();
    }
  }
  
  init() {
    window.addEventListener('scroll', () => {
      this.updateParallax();
    });
    
    this.updateParallax();
  }
  
  updateParallax() {
    const scrolled = window.pageYOffset;
    
    this.elements.forEach(element => {
      const speed = element.dataset.parallax || 0.5;
      const yPos = -(scrolled * speed);
      
      element.style.transform = `translateY(${yPos}px)`;
    });
  }
}

// ===========================
// Image Lazy Loading Enhancement
// ===========================
class LazyImageObserver {
  constructor() {
    this.images = document.querySelectorAll('img[loading="lazy"]');
    if (this.images.length > 0) {
      this.init();
    }
  }
  
  init() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          
          // 페이드인 효과
          img.style.opacity = '0';
          img.style.transition = 'opacity 0.8s ease, filter 0.8s ease';
          img.style.filter = 'blur(5px)';
          
          // 이미지 로드 완료시
          const onLoad = () => {
            img.style.opacity = '1';
            img.style.filter = 'blur(0)';
            img.removeEventListener('load', onLoad);
          };
          
          // 이미지가 캐시되어 있는 경우
          if (img.complete) {
            onLoad();
          } else {
            img.addEventListener('load', onLoad);
          }
          
          // 에러 처리
          img.addEventListener('error', () => {
            img.style.opacity = '1';
            img.style.filter = 'blur(0)';
            console.warn('이미지 로딩 실패:', img.src);
          });
          
          observer.unobserve(img);
        }
      });
    }, {
      rootMargin: '50px', // 뷰포트에서 50px 전에 로딩 시작
      threshold: 0.1
    });
    
    this.images.forEach(img => imageObserver.observe(img));
  }
}

// ===========================
// Navigation Controller
// ===========================
class NavigationController {
  constructor() {
    this.nav = document.querySelector('.nav');
    this.navLinks = document.querySelectorAll('.nav__link');
    this.sections = document.querySelectorAll('section[id]');
    this.lastScrollTop = 0;
    
    if (this.nav) {
      this.init();
    }
  }
  
  init() {
    this.bindEvents();
    this.updateActiveLink();
  }
  
  bindEvents() {
    // 스무스 스크롤
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
          const navHeight = this.nav.offsetHeight;
          const targetPosition = targetSection.offsetTop - navHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
    
    // 스크롤 이벤트
    window.addEventListener('scroll', () => {
      this.handleScroll();
      this.updateActiveLink();
    });
  }
  
  handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // 네비게이션 숨김/표시
    if (scrollTop > this.lastScrollTop && scrollTop > 100) {
      this.nav.classList.add('nav--hidden');
    } else {
      this.nav.classList.remove('nav--hidden');
    }
    
    // 스크롤시 배경 변화
    if (scrollTop > 50) {
      this.nav.classList.add('nav--scrolled');
    } else {
      this.nav.classList.remove('nav--scrolled');
    }
    
    this.lastScrollTop = scrollTop;
  }
  
  updateActiveLink() {
    const scrollPos = window.scrollY + this.nav.offsetHeight + 100;
    
    this.sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      const correspondingLink = document.querySelector(`a[href="#${sectionId}"]`);
      
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        // 모든 링크에서 active 클래스 제거
        this.navLinks.forEach(link => link.classList.remove('nav__link--active'));
        // 현재 섹션 링크에 active 클래스 추가
        if (correspondingLink) {
          correspondingLink.classList.add('nav__link--active');
        }
      }
    });
  }
}

// ===========================
// Navigation Scroll Effect
// ===========================
class ScrollEffects {
  constructor() {
    this.lastScroll = 0;
    this.init();
  }
  
  init() {
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      
      // Add parallax to hero content - keep centered
      const heroContent = document.querySelector('.hero__content');
      if (heroContent) {
        heroContent.style.transform = `translate(-50%, -50%) translateY(${currentScroll * 0.3}px)`;
        heroContent.style.opacity = 1 - currentScroll / 600;
      }
      
      this.lastScroll = currentScroll;
    });
  }
}

// ===========================
// Haiku Animation Observer
// ===========================
class HaikuAnimator {
  constructor() {
    this.haikus = document.querySelectorAll('.haiku');
    if (this.haikus.length > 0) {
      this.init();
    }
  }
  
  init() {
    // 초기에 애니메이션 비활성화
    this.haikus.forEach(haiku => {
      const lines = haiku.querySelectorAll('.haiku__line');
      const author = haiku.querySelector('.haiku__author');
      
      lines.forEach(line => {
        line.style.animation = 'none';
        line.style.opacity = '0';
        line.style.transform = 'translateY(10px)';
      });
      
      if (author) {
        author.style.animation = 'none';
        author.style.opacity = '0';
        author.style.transform = 'translateY(10px)';
      }
    });
    
    // Intersection Observer로 뷰포트 진입시 애니메이션
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const haiku = entry.target;
          const lines = haiku.querySelectorAll('.haiku__line');
          const author = haiku.querySelector('.haiku__author');
          
          lines.forEach((line, i) => {
            setTimeout(() => {
              line.style.animation = 'fadeInUp 0.6s ease forwards';
            }, i * 100);
          });
          
          if (author) {
            setTimeout(() => {
              author.style.animation = 'fadeInUp 0.6s ease forwards';
            }, lines.length * 100 + 100);
          }
          
          observer.unobserve(haiku);
        }
      });
    }, { threshold: 0.3 });
    
    this.haikus.forEach(haiku => observer.observe(haiku));
  }
}

// ===========================
// Initialize Everything
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize custom components
  new NavigationController(); // 네비게이션 추가
  new AmbientCursor();
  new TextReveal('.hero__title span');
  new TextReveal('.philosophy__line');
  new MenuSlider();
  new ReservationOrb();
  new SmoothParallax();
  new LazyImageObserver();
  new ScrollEffects();
  new HaikuAnimator(); // 하이쿠 애니메이션 추가
  
  // Initialize AOS
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 1200,
      once: true,
      offset: 100,
      easing: 'ease-out-cubic'
    });
  }
  
  // Add loaded class to body for animations
  document.body.classList.add('loaded');
  
  // Prevent right click on images
  document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'IMG') {
      e.preventDefault();
    }
  });
});

// ===========================
// Performance Monitoring
// ===========================
if ('performance' in window) {
  window.addEventListener('load', () => {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log(`Page load time: ${pageLoadTime}ms`);
  });
}