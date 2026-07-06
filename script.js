const header = document.querySelector('[data-header]');
const nav = document.querySelector('[data-nav]');
const navToggle = document.querySelector('[data-nav-toggle]');
const year = document.querySelector('[data-year]');
const filterButtons = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-category]');
const imageSlots = document.querySelectorAll('[data-image-src]');
const sectionLinks = document.querySelectorAll('[data-section-link]');
const sections = document.querySelectorAll('[data-section]');
const languageButtons = document.querySelectorAll('[data-lang]');
const translatable = document.querySelectorAll('[data-i18n]');
const ariaTranslatable = document.querySelectorAll('[data-i18n-aria-label]');
const metaDescription = document.querySelector('meta[name="description"]');
const ogTitle = document.querySelector('meta[property="og:title"]');
const ogDescription = document.querySelector('meta[property="og:description"]');

const translations = {
  ko: {
    'meta.title': '고마워.Studio | 실시간 엔진 기반 XR 콘텐츠 제작사',
    'meta.description': '고마워.Studio는 Unity와 Unreal Engine 기반 XR 전시, AR 체험, 공연형 미디어, 가상 스튜디오, 교육용 실감 콘텐츠를 제작합니다.',
    'language.label': '언어 선택',
    'nav.open': '메뉴 열기',
    'nav.company': '회사',
    'nav.works': '프로젝트',
    'nav.capability': '제작 범위',
    'nav.training': '교육',
    'nav.contact': '문의',
    'hero.eyebrow': '실시간 엔진 콘텐츠 스튜디오',
    'hero.title1': '실시간 엔진 기반',
    'hero.title2': '콘텐츠 제작사',
    'hero.lead': '고마워.Studio는 Unity와 Unreal Engine으로 XR 전시, AR 체험, 공연형 미디어, 가상 스튜디오, 교육용 실감 콘텐츠를 제작합니다. 화면, 입력, 장치, 현장 운영 조건을 함께 검토해 실제로 작동하는 결과물을 만듭니다.',
    'hero.ctaWorks': '프로젝트 보기',
    'hero.ctaContact': '제작 문의',
    'company.title': '기획을 실행 가능한 구조로 전환합니다.',
    'company.lead': '고마워.Studio는 실시간 3D 엔진 개발을 중심으로 전시, 공연, 상업 공간, 교육 현장에 필요한 인터랙티브 콘텐츠를 설계하고 구현합니다.',
    'company.card1': 'Unity와 Unreal Engine 기반 화면 구성, 입력 처리, 인터랙션, 렌더링, 디바이스 연동을 구현합니다.',
    'company.card2': '전시와 팝업 현장에서 작동하는 VR, AR, XR 체험 구조와 운영 조건을 함께 설계합니다.',
    'company.card3': '가상 스튜디오, 버추얼 캐릭터, 공연형 미디어 등 실시간 그래픽 기반 콘텐츠를 제작합니다.',
    'company.card4': 'Unity, Unreal Engine, XR 개발 교육과 프로젝트 멘토링을 공공기관과 교육기관 대상으로 수행합니다.',
    'works.title': 'Notion 포트폴리오 기준 프로젝트 레퍼런스',
    'works.lead': '공개 Notion 페이지의 프로젝트 순서와 URL을 기준으로 정리했습니다. Notion에 외부 URL이 없는 항목은 임의 링크를 넣지 않고 확인 필요 상태로 표시했습니다.',
    'work.itDaeum': '춘천시 공연예술창업지원센터 해커톤 프로그램 참여작. XR 인형극을 위한 VR/AR 인터랙션과 실시간 3D 장면 구조를 구현했습니다.',
    'work.redsun': '2024 아트코리아랩 페스티벌 쇼케이스 랩들이 ‘무브먼트 챌린지’ 참여작. 콜렉티브 엑스테라토리얼 프로젝트입니다.',
    'work.venom': '성수 팝업 스토어에 적용된 AR 인터랙티브 체험존. 관객 동선과 현장 운영을 고려한 Unity 기반 체험 구조를 제작했습니다.',
    'work.protoverse': '아라아트센터 XR 아트 전시작. 고마워스튜디오 명의로 진행한 Unity 기반 VR 전시 콘텐츠입니다.',
    'work.lalaboo': '네이버 쇼핑 라이브 가상 스튜디오. Unreal Engine 기반 실시간 그래픽 제작 환경을 구성했습니다.',
    'work.seodong': '익산시 공식 버튜버 프로젝트. Unreal Engine 기반 버추얼 캐릭터 콘텐츠 제작에 참여했습니다.',
    'work.rite': '작곡가 김인현의 XR 오라토리오 융합예술 공연. 음악, 공연, 증강현실을 결합한 AR 무대 인터랙션을 구현했습니다.',
    'work.entropy': '서울시-문체부 공공미술 프로젝트 「서울, 25부작;」 마포구 선정작. AR 경험과 디지털 사이니지를 결합했습니다.',
    'work.flyaway': 'KOCCA VR·AR 교육훈련 분야 실감콘텐츠 제작 전문가 양성 과정. Unity 기반 VR 콘텐츠와 교육훈련 시나리오를 구현했습니다.',
    'work.opera': '퓨처데이즈 메타버스 오페라 FUTURE DAYS. ARKO 메타버스예술활동 지원사업으로 진행된 VR 공연예술 콘텐츠입니다.',
    'work.pending': '레퍼런스 확인 필요',
    'work.unavailable': '레퍼런스 링크 비활성',
    'capability.title': '제작 범위',
    'capability.card1Title': 'XR 콘텐츠 개발',
    'capability.card1': 'VR, AR, XR 환경의 입력, 카메라, 공간 인식, 인터랙션 로직을 구현합니다.',
    'capability.card2Title': '전시·팝업 체험존',
    'capability.card2': '관객 동선, 현장 장비, 설치 조건을 고려한 체험형 콘텐츠를 제작합니다.',
    'capability.card3Title': '공연형 미디어',
    'capability.card3': '실시간 그래픽, AR 무대, 공연 장면 전환, 인터랙티브 연출을 엔진 기반으로 구성합니다.',
    'capability.card4Title': '교육·멘토링',
    'capability.card4': 'Unity, Unreal Engine, XR 프로젝트 제작 과정을 실습 중심으로 운영합니다.',
    'training.title': '공공기관·교육기관 대상 엔진 교육 이력',
    'training.lead': 'Notion에 연결된 강의 경력 시트 기준으로 2020년부터 2026년까지 29개 과정, 4,286시간의 강의와 멘토링 이력이 정리되어 있습니다. 2026년 진행 예정 과정도 포함했습니다.',
    'training.courses': 'Unity, Unreal Engine, XR, Hololens2, AR Foundation, Flutter, SQL 과정',
    'training.hours': '공개 강의경력 시트에 등록된 누적 강의·멘토링 시간',
    'training.credentialTitle': '자격 및 교육 수행',
    'training.credential1': 'Unity Certified Instructor 1기',
    'training.credential2': 'Unity / Unreal Engine 클라이언트 개발 교육',
    'training.credential3': 'XR 프로젝트 제작 및 최종 프로젝트 멘토링',
    'contact.title': '프로젝트 문의',
    'contact.lead': 'XR 전시, AR 팝업, 공연형 미디어, 가상 스튜디오, 엔진 교육 관련 문의를 받습니다. 대표 윤지현이 범위와 일정을 검토한 뒤 회신합니다.',
    'contact.rep': '대표 윤지현',
    'footer.tagline': 'Unity / Unreal Engine 기반 XR 콘텐츠 스튜디오.',
  },
  en: {
    'meta.title': '고마워.Studio | Real-time Engine XR Content Studio',
    'meta.description': '고마워.Studio builds Unity and Unreal Engine based XR exhibitions, AR experiences, performance media, virtual studios, and immersive training content.',
    'language.label': 'Language selector',
    'nav.open': 'Open menu',
    'nav.company': 'Company',
    'nav.works': 'Works',
    'nav.capability': 'Capability',
    'nav.training': 'Training',
    'nav.contact': 'Contact',
    'hero.eyebrow': 'Real-time Engine Content Studio',
    'hero.title1': 'Real-time Engine',
    'hero.title2': 'Content Studio',
    'hero.lead': '고마워.Studio develops XR exhibitions, AR experiences, performance media, virtual studios, and immersive training content with Unity and Unreal Engine. We review screens, input, devices, and operating conditions together so the result can run on site.',
    'hero.ctaWorks': 'View projects',
    'hero.ctaContact': 'Project inquiry',
    'company.title': 'We turn concepts into executable systems.',
    'company.lead': '고마워.Studio designs and builds interactive content for exhibitions, performances, commercial spaces, and education, centered on real-time 3D engine development.',
    'company.card1': 'We implement screen composition, input handling, interaction, rendering, and device integration with Unity and Unreal Engine.',
    'company.card2': 'We design VR, AR, and XR experience structures and operating conditions for exhibitions and pop-up sites.',
    'company.card3': 'We create real-time graphics content for virtual studios, virtual characters, and performance media.',
    'company.card4': 'We provide Unity, Unreal Engine, and XR development training and project mentoring for public and educational institutions.',
    'works.title': 'Project references based on the Notion portfolio',
    'works.lead': 'Projects are organized by the public Notion page order and URLs. Items without an external URL in Notion are not given arbitrary links and are marked for confirmation.',
    'work.itDaeum': 'A project from the Chuncheon Performing Arts Startup Support Center hackathon program. We implemented VR/AR interaction and real-time 3D scene structure for an XR puppet performance.',
    'work.redsun': 'A project for the 2024 Art Korea Lab Festival showcase, “Movement Challenge.” A Collective Extraterritorial project.',
    'work.venom': 'An AR interactive experience zone for the Seongsu pop-up store. We built a Unity-based experience structure considering visitor flow and site operation.',
    'work.protoverse': 'An XR art exhibition work at Ara Art Center. A Unity-based VR exhibition content project under 고마워스튜디오.',
    'work.lalaboo': 'A virtual studio for Naver Shopping Live. We configured a real-time graphics production environment based on Unreal Engine.',
    'work.seodong': 'Iksan City official VTuber project. We participated in virtual character content production based on Unreal Engine.',
    'work.rite': 'An XR oratorio convergence art performance by composer Kim Inhyun. We implemented AR stage interaction combining music, performance, and augmented reality.',
    'work.entropy': 'Selected for Mapo-gu in the Seoul and MCST public art project “Seoul, 25 Episodes;”. The work combines AR experience and digital signage.',
    'work.flyaway': 'A KOCCA VR/AR immersive content production expert training project. We implemented Unity-based VR content and an education/training scenario.',
    'work.opera': 'Future Days Metaverse Opera FUTURE DAYS. A VR performing arts content project supported by ARKO metaverse art activity program.',
    'work.pending': 'Reference pending',
    'work.unavailable': 'Reference unavailable',
    'capability.title': 'Production scope',
    'capability.card1Title': 'XR content development',
    'capability.card1': 'We implement input, camera, spatial recognition, and interaction logic for VR, AR, and XR environments.',
    'capability.card2Title': 'Exhibition and pop-up zones',
    'capability.card2': 'We build experiential content around visitor flow, site equipment, and installation conditions.',
    'capability.card3Title': 'Performance media',
    'capability.card3': 'We configure real-time graphics, AR stages, scene transitions, and interactive direction through engine-based production.',
    'capability.card4Title': 'Training and mentoring',
    'capability.card4': 'We run practice-based Unity, Unreal Engine, and XR project production training.',
    'training.title': 'Engine training for public and educational institutions',
    'training.lead': 'Based on the lecture history sheet linked from Notion, 29 courses and 4,286 hours of lectures and mentoring are recorded from 2020 to 2026. This includes an in-progress 2026 course.',
    'training.courses': 'Unity, Unreal Engine, XR, Hololens2, AR Foundation, Flutter, and SQL courses',
    'training.hours': 'Cumulative lecture and mentoring hours recorded in the public lecture history sheet',
    'training.credentialTitle': 'Credentials and training delivery',
    'training.credential1': 'Unity Certified Instructor, 1st cohort',
    'training.credential2': 'Unity / Unreal Engine client development training',
    'training.credential3': 'XR project production and final project mentoring',
    'contact.title': 'Project inquiry',
    'contact.lead': 'We accept inquiries for XR exhibitions, AR pop-ups, performance media, virtual studios, and engine training. Representative 윤지현 will review the scope and schedule before replying.',
    'contact.rep': 'Representative 윤지현',
    'footer.tagline': 'Unity / Unreal Engine based XR content studio.',
  },
};

const storageKey = 'gomawo-language';

const readStoredLanguage = () => {
  try {
    return window.localStorage.getItem(storageKey);
  } catch {
    return null;
  }
};

const storeLanguage = (language) => {
  try {
    window.localStorage.setItem(storageKey, language);
  } catch {
    // Language choice still applies for the current page if storage is unavailable.
  }
};

const translate = (language, key) => translations[language]?.[key] ?? translations.ko[key] ?? '';

const setLanguage = (language, shouldStore = true) => {
  const nextLanguage = translations[language] ? language : 'ko';
  document.documentElement.lang = nextLanguage;
  document.title = translate(nextLanguage, 'meta.title');
  metaDescription?.setAttribute('content', translate(nextLanguage, 'meta.description'));
  ogTitle?.setAttribute('content', '고마워.Studio');
  ogDescription?.setAttribute('content', translate(nextLanguage, 'meta.description'));

  translatable.forEach((element) => {
    const value = translate(nextLanguage, element.dataset.i18n);
    if (value) element.textContent = value;
  });

  ariaTranslatable.forEach((element) => {
    const value = translate(nextLanguage, element.dataset.i18nAriaLabel);
    if (value) element.setAttribute('aria-label', value);
  });

  languageButtons.forEach((button) => {
    const isActive = button.dataset.lang === nextLanguage;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });

  if (shouldStore) storeLanguage(nextLanguage);
};

setLanguage(readStoredLanguage() || 'ko', false);

languageButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setLanguage(button.dataset.lang || 'ko');
  });
});

if (year) year.textContent = new Date().getFullYear();

const setHeaderState = () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 24);
};

setHeaderState();
window.addEventListener('scroll', setHeaderState, { passive: true });

const closeNav = () => {
  nav?.classList.remove('is-open');
  navToggle?.classList.remove('is-open');
  navToggle?.setAttribute('aria-expanded', 'false');
};

navToggle?.addEventListener('click', () => {
  const isOpen = nav?.classList.toggle('is-open');
  navToggle.classList.toggle('is-open', Boolean(isOpen));
  navToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeNav);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeNav();
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle('is-active', item === button));

    cards.forEach((card) => {
      const categories = (card.dataset.category ?? '').split(/\s+/);
      const visible = filter === 'all' || categories.includes(filter);
      card.classList.toggle('is-hidden', !visible);
    });
  });
});

imageSlots.forEach((slot) => {
  const src = slot.getAttribute('data-image-src');
  if (!src) return;

  const probe = new Image();
  probe.addEventListener('load', () => {
    slot.style.setProperty('--thumb-photo', `url("${src}")`);
    slot.classList.add('has-image');
  });
  probe.src = src;
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute('data-section');
      sectionLinks.forEach((link) => {
        link.classList.toggle('is-active', link.dataset.sectionLink === id);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

  sections.forEach((section) => sectionObserver.observe(section));
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
}
