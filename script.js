const header = document.querySelector('[data-header]');
const nav = document.querySelector('[data-nav]');
const navToggle = document.querySelector('[data-nav-toggle]');
const year = document.querySelector('[data-year]');
const filterButtons = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-category]');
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
    'about.base': '소재지',
    'about.engine': '개발 엔진',
    'about.est': '설립',
    'about.lead': '친구와 함께 대회에 나서는 마음, 기사를 쓰는 기자의 책임, 동료를 믿을지 망설이는 순간. 고마워.Studio는 그 안에서 플레이어가 직접 선택할 수 있는 이야기를 만듭니다.',
    'about.platform': '플랫폼',
    'about.rep': '대표',
    'about.seoul': '서울, 대한민국',
    'about.tech': '서울에서 Unreal Engine 5와 Unity로 PC 게임을 개발합니다. 전시와 공연, XR 프로젝트에서 쌓은 실시간 3D 기술을 게임 제작에 활용합니다.',
    'about.title': '사람 사이에서',
    'about.title2': '게임의 이야기를 찾습니다.',
    'back.top': '맨 위로',
    'brand.home': '고마워.Studio 홈',
    'contact.clear': '게임 선택 해제',
    'contact.hint': '문의 유형을 선택하면 메일 앱이 열립니다.',
    'contact.lead': '퍼블리싱부터 공동 개발까지, 관심 있는 게임과 제안을 보내주세요. 윤지현 대표가 직접 읽고 답합니다.',
    'contact.selected': '선택한 게임',
    'contact.subject.game': '퍼블리싱·투자·공동 개발 문의',
    'contact.subject.gameAll': '게임',
    'contact.subject.press': '[프레스] 게임 관련 문의',
    'contact.subject.project': '[프로젝트] 실시간 3D·XR 제작 및 엔진 교육 문의',
    'contact.title': '함께 게임을 만들어요.',
    'contact.type1': '게임 퍼블리싱·투자·공동 개발',
    'contact.type2': '프레스·게임 일반 문의',
    'contact.type3': 'XR 프로젝트·엔진 교육',
    'dialog.close': '닫기',
    'footer.steam': 'Steam 및 Steam 로고는 미국 및 기타 국가에서 Valve Corporation의 상표 또는 등록 상표입니다.',
    'game.abysscala.genre': '다크 내러티브 · 선택형 드라마',
    'game.abysscala.intro': '견습 기자 키키가 쓴 기사 한 장이 성문 밖 사람들의 운명을 바꿉니다. 기록하고, 고르고, 그 결과에 이름을 남기는 스토리 게임.',
    'game.abysscala.kicker': '다크 내러티브 · 선택형 드라마 · Unreal Engine 5',
    'game.abysscala.play': '견습 기자 키키의 시선으로 성문 밖 사람들의 이야기를 기록하세요. 무엇을 기사에 담을지 고르고, 그 선택이 각자의 삶에 남긴 결과를 마주합니다.',
    'game.abysscala.question': '누구의 이야기를 신문에 실을까요?',
    'game.abysscala.tag1': '다크 저널리즘',
    'game.abysscala.tag2': '선택의 대가',
    'game.abysscala.tag3': '분기형 엔딩',
    'game.greatHer.genre': '일상 내러티브 어드벤처',
    'game.greatHer.intro': '108계단 위 동네의 열아홉 살 신애가 먹는 재능 하나로 친구들과 대회에 나서며 가족과 동네의 내일을 바꿔 가는 이야기.',
    'game.greatHer.kicker': '일상 내러티브 어드벤처 · Unity',
    'game.greatHer.play': '대회에 나서는 신애의 선택을 따라가 보세요. 식탁에서 시작한 도전이 친구들과의 관계를 거쳐 가족과 동네의 이야기로 이어집니다.',
    'game.greatHer.question': '신애와 친구들은 동네의 내일을 바꿀 수 있을까요?',
    'game.greatHer.tag1': '선택형 스토리',
    'game.greatHer.tag2': '인물 관계',
    'game.greatHer.tag3': '우리 동네 이야기',
    'game.pentrayal.genre': '5인 Co-op 소셜 디덕션 생존',
    'game.pentrayal.intro': '다섯 용병이 7일 동안 던전을 공략하고 밤마다 금화를 나누며 서로를 의심합니다. 그중 한 명은 정체를 숨긴 리치입니다.',
    'game.pentrayal.kicker': '5인 Co-op 소셜 디덕션 생존 · Unity',
    'game.pentrayal.play': '낮에는 다섯 명이 힘을 합쳐 던전을 공략하고, 밤에는 모은 금화를 나눕니다. 동료로 위장한 리치를 의심하면서도 함께 7일을 버텨야 합니다.',
    'game.pentrayal.question': '오늘 밤, 금화를 누구와 나눌까요?',
    'game.pentrayal.tag1': '5인 협동',
    'game.pentrayal.tag2': '7일 생존',
    'game.pentrayal.tag3': '숨은 배신자',
    'games.detail': '상세 보기',
    'games.inquiry': '퍼블리싱·협업 문의',
    'games.lead': '세 작품 모두 PC(Steam) 출시를 준비하고 있습니다.',
    'games.platformSteam': 'Steam 출시 예정',
    'games.statusDev': '개발 중',
    'games.title': '게임 라인업',
    'hero.ctaAbout': '스튜디오 소개',
    'hero.ctaGames': '게임 라인업 보기',
    'hero.eyebrow': 'Indie Game Studio',
    'hero.lead': '누구를 믿고, 어떤 길을 고를까요?',
    'hero.lead2': '당신의 선택으로 달라지는 이야기를 만듭니다.',
    'hero.lineupLabel': '대표 게임 이미지',
    'hero.next': '다음 게임',
    'hero.prev': '이전 게임',
    'hero.show': '게임 카드로 이동',
    'hero.title1': '게임을 만드는',
    'hero.title2': '고마워.Studio',
    'language.label': '언어 선택',
    'meta.description': '고마워.Studio는 Unreal Engine 5와 Unity로 자체 타이틀을 개발하는 게임 스튜디오입니다. 위대한 그녀, ABYSSCALA, PENTRAYAL을 개발하고 있습니다.',
    'meta.title': '고마워.Studio | 게임을 만드는 인디 스튜디오',
    'nav.close': '메뉴 닫기',
    'nav.label': '주요 메뉴',
    'nav.open': '메뉴 열기',
    'nav.skip': '본문으로 건너뛰기',
    'spec.engine': '엔진',
    'spec.genre': '장르',
    'spec.platform': '플랫폼',
    'spec.stage': '개발 단계',
    'training.courses': '교육 과정',
    'training.credential1': 'Unity Certified Instructor 1기',
    'training.hours': '강의·멘토링 시간',
    'training.lead': '2020–2026',
    'training.partners': '주요 교육·협력 기관',
    'training.title': '엔진 교육과 멘토링',
    'work.entropy': '서울시-문체부 공공미술 프로젝트 「서울, 25부작;」 마포구 선정작. AR 경험과 디지털 사이니지를 결합했습니다.',
    'work.flyaway': 'KOCCA VR·AR 교육훈련 분야 실감콘텐츠 제작 전문가 양성 과정. Unity 기반 VR 콘텐츠와 교육훈련 시나리오를 구현했습니다.',
    'work.itDaeum': '춘천시 공연예술창업지원센터 해커톤 프로그램 참여작. XR 인형극을 위한 VR/AR 인터랙션과 실시간 3D 장면 구조를 구현했습니다.',
    'work.lalaboo': '네이버 쇼핑 라이브 가상 스튜디오. Unreal Engine 기반 실시간 그래픽 제작 환경을 구성했습니다.',
    'work.opera': '퓨처데이즈 메타버스 오페라 FUTURE DAYS. ARKO 메타버스예술활동 지원사업으로 진행된 VR 공연예술 콘텐츠입니다.',
    'work.pending': '세부 자료 준비 중',
    'work.protoverse': '아라아트센터 XR 아트 전시작. 고마워스튜디오 명의로 진행한 Unity 기반 VR 전시 콘텐츠입니다.',
    'work.redsun': '2024 아트코리아랩 페스티벌 쇼케이스 랩들이 ‘무브먼트 챌린지’ 참여작. 콜렉티브 엑스테라토리얼 프로젝트입니다.',
    'work.rite': '작곡가 김인현의 XR 오라토리오 융합예술 공연. 음악, 공연, 증강현실을 결합한 AR 무대 인터랙션을 구현했습니다.',
    'work.seodong': '익산시 공식 버튜버 프로젝트. Unreal Engine 기반 버추얼 캐릭터 콘텐츠 제작에 참여했습니다.',
    'work.unavailable': '외부 자료 준비 중',
    'work.venom': '성수 팝업 스토어에 적용된 AR 인터랙티브 체험존. 관객 동선과 현장 운영을 고려한 Unity 기반 체험 구조를 제작했습니다.',
    'works.filter': '프로젝트 필터',
    'works.lead': '전시와 공연, 브랜드 공간에서 관객이 직접 체험한 프로젝트입니다.',
    'works.less': '대표작 4개만 보기',
    'works.more': '프로젝트 6개 더 보기',
    'works.title': '실시간 3D와 XR',
  },
  en: {
    'about.base': 'Based in',
    'about.engine': 'Engines',
    'about.est': 'Founded',
    'about.lead': 'The courage to enter a contest with friends. The responsibility of a reporter. A moment of doubt about a teammate. At 고마워.Studio, we turn these moments into choices for players.',
    'about.platform': 'Platform',
    'about.rep': 'Representative',
    'about.seoul': 'Seoul, Korea',
    'about.tech': 'We develop original PC games in Seoul with Unreal Engine 5 and Unity, drawing on our real-time 3D work in exhibitions, live performances and XR.',
    'about.title': 'Between people,',
    'about.title2': 'we find our stories.',
    'back.top': 'Back to top',
    'brand.home': '고마워.Studio home',
    'contact.clear': 'Clear game selection',
    'contact.hint': 'Choose a topic to open your email app.',
    'contact.lead': 'Interested in publishing or collaborating on a game? Send your proposal to 윤지현, our studio representative.',
    'contact.selected': 'Selected game',
    'contact.subject.game': 'Publishing / investment / co-development inquiry',
    'contact.subject.gameAll': 'Game',
    'contact.subject.press': '[Press] Game inquiry',
    'contact.subject.project': '[Project] Real-time 3D / XR production and engine training inquiry',
    'contact.title': 'Let’s make games together.',
    'contact.type1': 'Publishing, investment & co-development',
    'contact.type2': 'Press & game inquiries',
    'contact.type3': 'XR projects & engine training',
    'dialog.close': 'Close',
    'footer.steam': 'Steam and the Steam logo are trademarks and/or registered trademarks of Valve Corporation in the U.S. and/or other countries.',
    'game.abysscala.genre': 'Dark narrative · choice-driven drama',
    'game.abysscala.intro': 'One article by Kiki, a rookie reporter, changes the fate of the people outside the city gate. What will you put in print under your name?',
    'game.abysscala.kicker': 'Dark narrative · choice-driven drama · Unreal Engine 5',
    'game.abysscala.play': 'As apprentice reporter Kiki, document the lives of people outside the gate. Decide what goes into print and see how your choices change their lives.',
    'game.abysscala.question': 'Whose story will you put in print?',
    'game.abysscala.tag1': 'Dark journalism',
    'game.abysscala.tag2': 'The price of choice',
    'game.abysscala.tag3': 'Branching endings',
    'game.greatHer.genre': 'Slice-of-life narrative adventure',
    'game.greatHer.intro': 'At the top of 108 steps lives Shinae, 19. Her talent for eating leads her and her friends into a contest that could change their neighborhood’s future.',
    'game.greatHer.kicker': 'Slice-of-life narrative adventure · Unity',
    'game.greatHer.play': 'Follow Shinae’s choices as she enters the contest. What starts at the dinner table becomes a story about friends, family and a whole neighborhood.',
    'game.greatHer.question': 'Can Shinae and her friends change their neighborhood’s future?',
    'game.greatHer.tag1': 'Choice-driven story',
    'game.greatHer.tag2': 'Relationships',
    'game.greatHer.tag3': 'Neighborhood tale',
    'game.pentrayal.genre': '5-player co-op social deduction survival',
    'game.pentrayal.intro': 'Five mercenaries raid a dungeon for seven days and split the gold each night, suspecting one another. One of them is a lich in disguise.',
    'game.pentrayal.kicker': '5-player co-op social deduction survival · Unity',
    'game.pentrayal.play': 'Five mercenaries take on a dungeon by day and split their gold at night. Work together for seven days, knowing that one of you is a lich in disguise.',
    'game.pentrayal.question': 'Who will you split the gold with tonight?',
    'game.pentrayal.tag1': '5-player co-op',
    'game.pentrayal.tag2': '7 days',
    'game.pentrayal.tag3': 'Hidden traitor',
    'games.detail': 'View details',
    'games.inquiry': 'Partner with us',
    'games.lead': 'All three games are in development for PC on Steam.',
    'games.platformSteam': 'Coming to Steam',
    'games.statusDev': 'In development',
    'games.title': 'Our games',
    'hero.ctaAbout': 'About the studio',
    'hero.ctaGames': 'Explore games',
    'hero.eyebrow': 'Indie Game Studio',
    'hero.lead': 'Who will you trust? Which path will you take?',
    'hero.lead2': 'In our games, your choices shape the story.',
    'hero.lineupLabel': 'Featured game artwork',
    'hero.next': 'Next game',
    'hero.prev': 'Previous game',
    'hero.show': 'Go to game card',
    'hero.title1': 'Games by',
    'hero.title2': '고마워.Studio',
    'language.label': 'Language selector',
    'meta.description': '고마워.Studio is a game studio developing original titles with Unreal Engine 5 and Unity: 위대한 그녀, ABYSSCALA, and PENTRAYAL.',
    'meta.title': '고마워.Studio | Indie Game Studio',
    'nav.close': 'Close menu',
    'nav.label': 'Main menu',
    'nav.open': 'Open menu',
    'nav.skip': 'Skip to main content',
    'spec.engine': 'Engine',
    'spec.genre': 'Genre',
    'spec.platform': 'Platform',
    'spec.stage': 'Stage',
    'training.courses': 'Courses',
    'training.credential1': 'Unity Certified Instructor, first cohort',
    'training.hours': 'Teaching & mentoring hours',
    'training.lead': '2020–2026',
    'training.partners': 'Selected partners',
    'training.title': 'Teaching & mentoring',
    'work.entropy': 'Selected for Mapo-gu in the Seoul and MCST public art project “Seoul, 25 Episodes;”. The work combines AR experience and digital signage.',
    'work.flyaway': 'A KOCCA VR/AR immersive content production expert training project. We implemented Unity-based VR content and an education/training scenario.',
    'work.itDaeum': 'A project from the Chuncheon Performing Arts Startup Support Center hackathon program. We implemented VR/AR interaction and real-time 3D scene structure for an XR puppet performance.',
    'work.lalaboo': 'A virtual studio for Naver Shopping Live. We configured a real-time graphics production environment based on Unreal Engine.',
    'work.opera': 'Future Days Metaverse Opera FUTURE DAYS. A VR performing arts content project supported by ARKO metaverse art activity program.',
    'work.pending': 'Details in preparation',
    'work.protoverse': 'An XR art exhibition work at Ara Art Center. A Unity-based VR exhibition content project under 고마워스튜디오.',
    'work.redsun': 'A project for the 2024 Art Korea Lab Festival showcase, “Movement Challenge.” A Collective Extraterritorial project.',
    'work.rite': 'An XR oratorio convergence art performance by composer Kim Inhyun. We implemented AR stage interaction combining music, performance, and augmented reality.',
    'work.seodong': 'Iksan City official VTuber project. We participated in virtual character content production based on Unreal Engine.',
    'work.unavailable': 'External material in preparation',
    'work.venom': 'An AR interactive experience zone for the Seongsu pop-up store. We built a Unity-based experience structure considering visitor flow and site operation.',
    'works.filter': 'Filter projects',
    'works.lead': 'Our interactive projects for exhibitions, live performances and brand experiences.',
    'works.less': 'Show 4 featured projects',
    'works.more': 'Show 6 more projects',
    'works.title': 'Real-time 3D & XR',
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

const contactEmail = 'frosrain@naver.com';
const inquiryLinks = document.querySelectorAll('[data-inquiry-mail]');
const inquirySelected = document.querySelector('[data-inquiry-selected]');
const inquirySelectedName = document.querySelector('[data-inquiry-selected-name]');
let currentLanguage = 'ko';
let selectedGame = '';

const updateInquiryLinks = () => {
  inquiryLinks.forEach((link) => {
    const type = link.dataset.inquiryMail;
    const subject = type === 'game'
      ? `[${selectedGame || translate(currentLanguage, 'contact.subject.gameAll')}] ${translate(currentLanguage, 'contact.subject.game')}`
      : translate(currentLanguage, `contact.subject.${type}`);
    link.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`;
  });
  if (inquirySelected && inquirySelectedName) {
    inquirySelected.hidden = !selectedGame;
    inquirySelectedName.textContent = selectedGame;
  }
};

const updateMenuLabel = () => {
  const key = navToggle?.getAttribute('aria-expanded') === 'true' ? 'nav.close' : 'nav.open';
  navToggle?.setAttribute('aria-label', translate(currentLanguage, key));
};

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

  currentLanguage = nextLanguage;
  updateMenuLabel();
  updateInquiryLinks();

  if (shouldStore) storeLanguage(nextLanguage);
};

setLanguage(readStoredLanguage() || 'ko', false);

languageButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setLanguage(button.dataset.lang || 'ko');
  });
});

if (year) year.textContent = new Date().getFullYear();

// The visitor chooses the key visual. Leave it still while they read.
const hero = document.querySelector('.hero');
const scenes = [...document.querySelectorAll('[data-scene]')];
const captions = document.querySelectorAll('[data-caption]');
let currentSlide = 0;

const changeSlide = (direction) => {
  currentSlide = (currentSlide + direction + scenes.length) % scenes.length;
  const next = scenes[currentSlide].dataset.scene;
  hero.dataset.game = next;
  hero.style.setProperty('--progress', (currentSlide + 1) / scenes.length);
  scenes.forEach((item) => item.classList.toggle('is-current', item.dataset.scene === next));
  captions.forEach((item) => { item.hidden = item.dataset.caption !== next; });
  hero.querySelector('[data-current]').textContent = String(currentSlide + 1).padStart(2, '0');
};

hero?.querySelectorAll('[data-slide]').forEach((button) => {
  button.addEventListener('click', () => changeSlide(Number(button.dataset.slide)));
});
let touchStart;
hero?.addEventListener('touchstart', (event) => {
  touchStart = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
hero?.addEventListener('touchend', (event) => {
  if (!touchStart) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - touchStart.clientX;
  const dy = end.clientY - touchStart.clientY;
  touchStart = null;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) changeSlide(dx < 0 ? 1 : -1);
}, { passive: true });

document.querySelectorAll('[data-dialog-open]').forEach((button) => {
  button.addEventListener('click', () => {
    const dialog = document.getElementById(button.dataset.dialogOpen);
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});

document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});

const gameMail = document.querySelector('[data-inquiry-mail="game"]');
document.querySelectorAll('[data-inquiry-game]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    selectedGame = link.dataset.inquiryGame;
    updateInquiryLinks();
    link.closest('dialog')?.close();
    requestAnimationFrame(() => {
      if (window.location.hash !== '#contact') window.location.hash = 'contact';
      else document.getElementById('contact').scrollIntoView();
      gameMail.focus({ preventScroll: true });
    });
  });
});
document.querySelector('[data-clear-selection]')?.addEventListener('click', () => {
  selectedGame = '';
  updateInquiryLinks();
  gameMail.focus({ preventScroll: true });
});

const setNav = (open) => {
  nav.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  updateMenuLabel();
};
navToggle?.addEventListener('click', (event) => {
  const open = !nav.classList.contains('is-open');
  setNav(open);
  if (open && event.detail === 0) nav.querySelector('a')?.focus();
});
document.addEventListener('click', (event) => {
  if (nav?.classList.contains('is-open') && !navToggle.contains(event.target)) setNav(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav?.classList.contains('is-open')) {
    setNav(false);
    navToggle.focus();
  }
});
header?.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !header.contains(event.relatedTarget) && nav?.classList.contains('is-open')) setNav(false);
});
matchMedia('(min-width: 841px)').addEventListener('change', () => {
  if (navToggle) setNav(false);
});

let activeSection;
const updateHeader = () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 12);
  if (!sections.length) return;
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
  let next = 'top';
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= header.offsetHeight + 70 || atEnd) next = section.dataset.section;
  });
  if (activeSection === next) return;
  activeSection = next;
  sectionLinks.forEach((link) => {
    if (link.dataset.sectionLink === next) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
};
window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('resize', updateHeader);
updateHeader();

const workGrid = document.querySelector('[data-work-grid]');
const worksToggle = document.querySelector('[data-works-toggle]');
const displayWorks = (category, expanded) => {
  workGrid.classList.toggle('is-filtered', category !== 'all');
  workGrid.classList.toggle('is-collapsed', !expanded);
  worksToggle.setAttribute('aria-expanded', String(expanded));
  filterButtons.forEach((button) => {
    const current = button.dataset.filter === category;
    button.classList.toggle('is-active', current);
    button.setAttribute('aria-pressed', String(current));
  });
  cards.forEach((card) => {
    card.hidden = category !== 'all' && !card.dataset.category.split(/\s+/).includes(category);
  });
};
if (worksToggle && workGrid) {
  displayWorks('all', false);
  worksToggle.addEventListener('click', () => {
    const expand = worksToggle.getAttribute('aria-expanded') !== 'true';
    displayWorks('all', expand);
    if (!expand) document.getElementById('works').scrollIntoView();
  });
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => displayWorks(button.dataset.filter, true));
  });
}
