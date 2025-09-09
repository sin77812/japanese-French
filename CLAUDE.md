배치와 색감에 집중해서 더 세련되게
🎨 레이아웃 & 컬러 시스템 정제
Grid System - "Ma(間)의 미학"
scss// 일본의 '여백의 미'를 살린 12컬럼 그리드
.container {
  max-width: 1400px; // 넓은 화면에서도 콘텐츠 집중도 유지
  padding: 0 80px; // 충분한 좌우 여백
  margin: 0 auto;
}

// 황금비율 활용
.content-primary { width: 61.8%; }
.content-secondary { width: 38.2%; }
Color System - "Subtle Luxury"
scss// 메인: 극도로 절제된 무채색
$base-black: #0A0A0A;     // 순수한 검정이 아닌 따뜻한 검정
$base-white: #FAFAF8;     // 차가운 흰색이 아닌 따뜻한 흰색
$base-gray: #787878;      // 중간 회색 (텍스트용)

// 포인트: 한 가지 색만 사용 (샴페인 골드)
$accent-gold: #C9A961;    // 채도를 낮춘 샴페인 골드
$accent-hover: #B8924A;   // 호버 시 약간 진해짐

// 서브: 극히 제한적 사용
$sub-warm: #F5F0E8;       // 따뜻한 베이지 (배경용)
$sub-cool: #E8EAE6;       // 차가운 그레이 (구분선용)

📄 CLAUDE.md 파일
markdown# 静寂の美食 - Japanese-French Restaurant Website

## 프로젝트 개요
일본 셰프가 프랑스 요리를 재해석하는 10-20만원대 파인다이닝 레스토랑 웹사이트.
"고요 속의 미식"이라는 컨셉으로, 극도로 절제된 미니멀리즘과 고급스러운 경험을 디지털로 구현.

## 핵심 디자인 원칙
1. **여백의 미**: 일본 미학의 'Ma(間)' 개념 - 비어있음이 주는 긴장감
2. **절제된 럭셔리**: 화려함보다 깊이, 많음보다 정제됨
3. **무음의 소리**: 시각적 고요함으로 맛의 집중도를 높임

## 기술 스택
- HTML5 + CSS3 (SCSS)
- Vanilla JavaScript (가벼움 유지)
- GSAP (스크롤 애니메이션)
- Locomotive Scroll (스무스 스크롤)
- No 3D libraries (의도적 제외)

## 색상 팔레트
```scss
$color-primary: #0A0A0A;    // Warm Black
$color-secondary: #FAFAF8;  // Warm White  
$color-accent: #C9A961;     // Muted Champagne Gold
$color-text: #787878;       // Mid Gray
$color-bg-warm: #F5F0E8;    // Warm Beige
$color-divider: #E8EAE6;    // Cool Gray
타이포그래피
scss// 주 제목 - 세리프 (프랑스 감성)
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&display=swap');

// 본문 - 산세리프 (일본 미니멀)  
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500&display=swap');

// 사용 규칙
h1, h2 { font-family: 'Playfair Display', serif; }
body, p { font-family: 'Noto Sans KR', 'Noto Sans JP', sans-serif; }
페이지 구조
1. HERO SECTION
html<section class="hero">
  <video class="hero__video" autoplay muted loop playsinline>
    <source src="silent-plating.mp4" type="video/mp4">
  </video>
  <div class="hero__overlay"></div>
  <div class="hero__content">
    <h1 class="hero__title" data-aos="fade-up">
      <span class="jp">静寂の美食</span>
      <span class="en">Poetry of France, Written in Japanese Silence</span>
    </h1>
  </div>
  <div class="scroll-indicator">
    <div class="scroll-indicator__wheel"></div>
  </div>
</section>
핵심 스타일링:

비디오: 5초 루프, 무음, 슬로우모션 플레이팅
오버레이: linear-gradient(180deg, rgba(10,10,10,0.3) 0%, transparent 100%)
타이틀 애니메이션: 한 글자씩 fade-up (50ms 간격)

2. PHILOSOPHY SECTION
html<section class="philosophy">
  <div class="container">
    <div class="philosophy__grid">
      <div class="philosophy__image">
        <img src="chef-portrait-bw.jpg" alt="Chef" loading="lazy">
        <img src="chef-portrait-color.jpg" alt="Chef" class="hover-reveal">
      </div>
      <div class="philosophy__text">
        <p class="philosophy__line" data-aos="fade-up" data-aos-delay="0">
          파리에서 배운 것은 기술이 아닌 철학이었습니다
        </p>
        <p class="philosophy__line" data-aos="fade-up" data-aos-delay="200">
          도쿄로 돌아와 깨달은 것은 침묵의 힘이었습니다
        </p>
        <p class="philosophy__line" data-aos="fade-up" data-aos-delay="400">
          서울에서 완성한 것은 두 문화의 조화였습니다
        </p>
      </div>
    </div>
  </div>
</section>
레이아웃 비율: 38.2% (이미지) : 61.8% (텍스트) - 황금비율
3. SPACE SECTION (3D 대신 갤러리)
html<section class="space">
  <div class="space__gallery">
    <div class="space__item" data-space="entrance">
      <img src="entrance.jpg" alt="Entrance">
      <div class="space__caption">입구 - 시작의 고요함</div>
    </div>
    <div class="space__item" data-space="main">
      <img src="main-hall.jpg" alt="Main Hall">
      <div class="space__caption">메인 홀 - 빛과 그림자의 대화</div>
    </div>
    <div class="space__item" data-space="private">
      <img src="private-room.jpg" alt="Private Room">
      <div class="space__caption">프라이빗 룸 - 은밀한 만찬</div>
    </div>
  </div>
</section>
레이아웃: Masonry 그리드 (불규칙한 크기로 리듬감)
4. MENU - Seven Acts
html<section class="menu">
  <div class="menu__container">
    <h2 class="menu__title">Seven Acts of Silence</h2>
    <div class="menu__scroll-container">
      <div class="menu__track">
        <!-- 각 코스 -->
        <article class="menu__course" data-course="1">
          <div class="menu__course-number">第一幕</div>
          <h3 class="menu__course-title">Amuse-bouche</h3>
          <p class="menu__course-subtitle">첫 인사</p>
          <div class="menu__course-details">
            <p class="ingredients">홋카이도 성게, 프랑스 캐비어, 와사비 폼</p>
            <p class="wine-pairing">Champagne Laurent-Perrier</p>
          </div>
        </article>
        <!-- 반복... -->
      </div>
    </div>
  </div>
</section>
인터랙션:

가로 스크롤 (마우스 휠로도 작동)
호버 시 재료 정보 reveal
클릭 시 와인 페어링 슬라이드

5. RESERVATION - Floating Orb
html<div class="reservation-orb" id="reservationOrb">
  <div class="reservation-orb__default">
    <span class="reservation-orb__pulse"></span>
  </div>
  <div class="reservation-orb__hover">
    <span>予約</span>
  </div>
</div>

<!-- 예약 모달 -->
<div class="reservation-modal" id="reservationModal">
  <div class="reservation-modal__content">
    <button class="reservation-modal__close">&times;</button>
    <h2>Reservation</h2>
    <form class="reservation-form">
      <!-- 폼 내용 -->
    </form>
  </div>
</div>
6. TESTIMONIALS as HAIKU
html<section class="testimonials">
  <div class="container">
    <div class="haiku-grid">
      <article class="haiku">
        <p class="haiku__line">한 접시 위에</p>
        <p class="haiku__line">파리와 도쿄가 만나</p>
        <p class="haiku__line">서울이 된다</p>
        <cite class="haiku__author">- 미슐랭 가이드</cite>
      </article>
    </div>
  </div>
</section>
JavaScript 주요 기능
1. Smooth Scroll
javascript// Locomotive Scroll 초기화
const scroll = new LocomotiveScroll({
  el: document.querySelector('[data-scroll-container]'),
  smooth: true,
  multiplier: 0.8,
  lerp: 0.05
});
2. Ambient Cursor
javascriptclass AmbientCursor {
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
  }
  
  updatePosition(x, y) {
    this.cursor.style.transform = `translate(${x}px, ${y}px)`;
    this.particles.forEach((particle, i) => {
      setTimeout(() => {
        particle.element.style.transform = 
          `translate(${x}px, ${y}px) scale(${1 - i * 0.1})`;
      }, particle.delay * 1000);
    });
  }
}
3. Text Reveal Animation
javascriptclass TextReveal {
  constructor(selector) {
    this.elements = document.querySelectorAll(selector);
    this.init();
  }
  
  init() {
    this.elements.forEach(el => {
      const text = el.textContent;
      el.innerHTML = '';
      
      text.split('').forEach((char, i) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.opacity = '0';
        span.style.transform = 'translateY(20px)';
        span.style.transition = `all 0.5s ease ${i * 0.03}s`;
        el.appendChild(span);
      });
    });
    
    this.observe();
  }
  
  observe() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting) {
          entry.target.querySelectorAll('span').forEach(span => {
            span.style.opacity = '1';
            span.style.transform = 'translateY(0)';
          });
        }
      });
    });
    
    this.elements.forEach(el => observer.observe(el));
  }
}
4. Horizontal Scroll for Menu
javascriptclass MenuScroll {
  constructor() {
    this.container = document.querySelector('.menu__scroll-container');
    this.track = document.querySelector('.menu__track');
    this.init();
  }
  
  init() {
    // 마우스 휠로 가로 스크롤
    this.container.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.container.scrollLeft += e.deltaY;
    });
    
    // 터치 디바이스 대응
    let isDown = false;
    let startX;
    let scrollLeft;
    
    this.container.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - this.container.offsetLeft;
      scrollLeft = this.container.scrollLeft;
    });
    
    this.container.addEventListener('mousemove', (e) => {
      if(!isDown) return;
      e.preventDefault();
      const x = e.pageX - this.container.offsetLeft;
      const walk = (x - startX) * 2;
      this.container.scrollLeft = scrollLeft - walk;
    });
    
    this.container.addEventListener('mouseup', () => {
      isDown = false;
    });
  }
}
5. Reservation Orb
javascriptclass ReservationOrb {
  constructor() {
    this.orb = document.getElementById('reservationOrb');
    this.modal = document.getElementById('reservationModal');
    this.init();
  }
  
  init() {
    this.orb.addEventListener('click', () => {
      this.openModal();
    });
    
    this.modal.querySelector('.reservation-modal__close')
      .addEventListener('click', () => {
        this.closeModal();
      });
  }
  
  openModal() {
    this.modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  
  closeModal() {
    this.modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}
6. Sound Design (Optional)
javascriptclass SoundDesign {
  constructor() {
    this.sounds = {
      enter: new Audio('/sounds/soft_chime.mp3'),
      scroll: new Audio('/sounds/paper_slide.mp3'),
      hover: new Audio('/sounds/water_drop.mp3'),
      click: new Audio('/sounds/wood_tap.mp3')
    };
    
    this.muted = localStorage.getItem('soundMuted') === 'true';
    this.init();
  }
  
  init() {
    // 볼륨 설정
    Object.values(this.sounds).forEach(sound => {
      sound.volume = 0.1;
    });
    
    // 이벤트 바인딩
    document.addEventListener('DOMContentLoaded', () => {
      if(!this.muted) this.play('enter');
    });
    
    document.querySelectorAll('button, a').forEach(el => {
      el.addEventListener('mouseenter', () => {
        if(!this.muted) this.play('hover');
      });
      
      el.addEventListener('click', () => {
        if(!this.muted) this.play('click');
      });
    });
  }
  
  play(soundName) {
    if(this.sounds[soundName]) {
      this.sounds[soundName].currentTime = 0;
      this.sounds[soundName].play().catch(e => {
        console.log('Sound play failed:', e);
      });
    }
  }
  
  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('soundMuted', this.muted);
  }
}
초기화 코드
javascriptdocument.addEventListener('DOMContentLoaded', () => {
  // 스무스 스크롤
  const scroll = new LocomotiveScroll({
    el: document.querySelector('[data-scroll-container]'),
    smooth: true
  });
  
  // 앰비언트 커서
  new AmbientCursor();
  
  // 텍스트 애니메이션
  new TextReveal('.hero__title span');
  new TextReveal('.philosophy__line');
  
  // 메뉴 스크롤
  new MenuScroll();
  
  // 예약 시스템
  new ReservationOrb();
  
  // 사운드 (옵션)
  const sound = new SoundDesign();
  
  // AOS 초기화
  AOS.init({
    duration: 1200,
    once: true,
    offset: 100
  });
});
반응형 디자인
scss// 브레이크포인트
$desktop: 1440px;
$laptop: 1024px;
$tablet: 768px;
$mobile: 480px;

@mixin responsive($breakpoint) {
  @if $breakpoint == 'desktop' {
    @media (min-width: $desktop) { @content; }
  }
  @else if $breakpoint == 'laptop' {
    @media (max-width: $laptop) { @content; }
  }
  @else if $breakpoint == 'tablet' {
    @media (max-width: $tablet) { @content; }
  }
  @else if $breakpoint == 'mobile' {
    @media (max-width: $mobile) { @content; }
  }
}

// 사용 예시
.container {
  padding: 0 80px;
  
  @include responsive('tablet') {
    padding: 0 40px;
  }
  
  @include responsive('mobile') {
    padding: 0 20px;
  }
}
성능 최적화

이미지: WebP 포맷 사용, lazy loading
비디오: 5초 이하 루프, 5MB 이하
폰트: font-display: swap
애니메이션: will-change 속성 활용
스크립트: defer/async 속성 사용

접근성

모든 인터랙티브 요소에 aria-label
키보드 네비게이션 지원
고대비 모드 대응
모션 감소 설정 존중

브라우저 지원

Chrome 90+
Safari 14+
Firefox 88+
Edge 90+

배포 체크리스트

 이미지 최적화 완료
 비디오 압축 완료
 CSS/JS 압축
 오픈그래프 메타태그
 구조화된 데이터 (레스토랑 스키마)
 사이트맵 생성
 robots.txt 설정
 SSL 인증서
 404 페이지
 속도 테스트 (Lighthouse 90+)


 이모지는 사용 금지, 필요시 톤앤무드에 맞도록 제작해서 사용.