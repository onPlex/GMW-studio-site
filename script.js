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
    'meta.title': '고마워.Studio | 게임을 만드는 인디 스튜디오',
    'meta.description': '고마워.Studio는 Unreal Engine 5와 Unity로 자체 타이틀을 개발하는 게임 스튜디오입니다. 위대한 그녀, ABYSSCALA, PENTRAYAL을 개발하고 있습니다.',
    'language.label': '언어 선택',
    'nav.open': '메뉴 열기',
    'hero.eyebrow': '인디 게임 스튜디오',
    'hero.title1': '게임을 만드는',
    'hero.title2': '고마워.Studio',
    'hero.lead': 'Unreal Engine 5와 Unity로 자체 타이틀을 개발합니다. XR·교육 현장에서 검증한 실시간 3D 기술이 그 기반입니다.',
    'hero.ctaGames': '게임 라인업 보기',
    'hero.featureMore': '게임 소개 보기',
    // 게임 카드 문구: 공개 승인된 문구만 넣습니다. 플랫폼·일정·스토어 링크는 승인 전 추가하지 않습니다.
    'games.title': '게임 라인업',
    'games.lead': '고마워.Studio가 직접 기획하고 개발하는 세 개의 타이틀입니다. 모두 PC(Steam) 출시를 준비하고 있습니다.',
    'games.featuredLabel': '대표작',
    'games.statusDev': '개발 중',
    'games.platformSteam': 'Steam 출시 예정',
    'footer.steam': 'Steam 및 Steam 로고는 미국 및 기타 국가에서 Valve Corporation의 상표 또는 등록 상표입니다.',
    'game.greatHer.intro': '108계단 위 동네의 열아홉 살 신애가 먹는 재능 하나로 친구들과 대회에 나서며 가족과 동네의 내일을 바꿔 가는 이야기.',
    'game.greatHer.tag1': '선택형 스토리',
    'game.greatHer.tag2': '인물 관계',
    'game.greatHer.tag3': '우리 동네 이야기',
    'game.abysscala.intro': '견습 기자 키키가 쓴 기사 한 장이 성문 밖 사람들의 운명을 바꿉니다. 기록하고, 고르고, 그 결과에 이름을 남기는 스토리 게임.',
    'game.pentrayal.intro': '다섯 용병이 7일 동안 던전을 공략하고 밤마다 금화를 나누며 서로를 의심합니다. 그중 한 명은 정체를 숨긴 리치입니다.',
    'game.pentrayal.tag1': '5인 협동',
    'game.pentrayal.tag2': '7일 생존',
    'game.pentrayal.tag3': '숨은 배신자',
    'works.title': '실시간 3D·XR 트랙레코드',
    'works.lead': '자체 게임 개발의 기반이 되는 실시간 3D 기술력입니다. Unreal Engine과 Unity를 바탕으로 대형 전시, 인터랙티브 XR, 공공·대학 교육을 수행해 왔습니다.',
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
    'work.pending': '세부 자료 준비 중',
    'work.unavailable': '외부 자료 준비 중',
    'capability.card1Title': 'XR 콘텐츠 개발',
    'capability.card2Title': '전시·팝업 체험존',
    'capability.card3Title': '공연형 미디어',
    'capability.card4Title': '교육·멘토링',
    'training.title': '공공기관·교육기관 대상 엔진 교육 이력',
    'training.lead': '2020년부터 2026년까지 29개 과정, 4,286시간의 강의와 멘토링 이력을 보유하고 있습니다. Unity, Unreal Engine, XR 프로젝트 제작 교육을 실습과 결과물 중심으로 운영합니다.',
    'training.courses': 'Unity, Unreal Engine, XR, Hololens2, AR Foundation, Flutter, SQL 과정',
    'training.hours': '누적 강의·멘토링 수행 시간',
    'training.credentialTitle': '자격 및 교육 수행',
    'training.credential1': 'Unity Certified Instructor 1기',
    'training.credential2': 'Unity / Unreal Engine 클라이언트 개발 교육',
    'training.credential3': 'XR 프로젝트 제작 및 최종 프로젝트 멘토링',
    'contact.title': '게임 퍼블리싱·협업 문의',
    'contact.lead': '퍼블리싱, 투자, 공동 개발 제안을 가장 먼저 확인합니다. 문의 유형을 고르면 제목이 채워진 메일 창이 열립니다. 대표 윤지현이 검토한 뒤 회신합니다.',
    'contact.rep': '대표 윤지현',
    'footer.tagline': 'Unreal Engine 5 · Unity 기반 게임 개발 스튜디오.',
    'hero.ctaAbout': '스튜디오 소개',
    'hero.lineupLabel': '개발 중인 게임',
    'games.detail': '상세 보기',
    'games.inquiry': '퍼블리싱·협업 문의',
    'game.greatHer.kicker': '일상 내러티브 어드벤처 · Unity',
    'game.greatHer.genre': '일상 내러티브 어드벤처',
    'game.abysscala.kicker': '다크 내러티브 · 선택형 드라마 · Unreal Engine 5',
    'game.abysscala.genre': '다크 내러티브 · 선택형 드라마',
    'game.abysscala.tag1': '다크 저널리즘',
    'game.abysscala.tag2': '선택의 대가',
    'game.abysscala.tag3': '분기형 엔딩',
    'game.pentrayal.kicker': '5인 Co-op 소셜 디덕션 생존 · Unity',
    'game.pentrayal.genre': '5인 Co-op 소셜 디덕션 생존',
    'spec.genre': '장르',
    'spec.engine': '엔진',
    'spec.platform': '플랫폼',
    'spec.stage': '개발 단계',
    'dialog.close': '닫기',
    'dialog.note': '스크린샷과 개발 소식은 준비되는 대로 이 페이지에서 공개합니다.',
    'about.title': '실시간 3D 엔진으로 우리 게임을 만듭니다.',
    'about.lead': '고마워.Studio는 Unreal Engine 5와 Unity로 자체 타이틀을 개발하는 게임 스튜디오입니다. 사람 사이의 관계와 선택이 중심이 되는 이야기를 만들고, XR 전시·공연·교육 현장에서 쌓은 실시간 3D 구현 경험을 게임 개발에 그대로 옮겨 옵니다.',
    'about.card1': '선택과 관계, 협동과 의심처럼 사람 사이에서 벌어지는 일을 플레이로 옮기는 게임을 직접 기획하고 개발합니다.',
    'about.card2': '타이틀의 성격에 맞춰 두 엔진을 모두 씁니다. 화면 구성, 입력 처리, 인터랙션, 렌더링, 디바이스 연동까지 직접 구현합니다.',
    'about.card3': '전시, 팝업, 공연, 가상 스튜디오 현장에서 실제로 작동하는 실시간 콘텐츠를 만들어 왔습니다. 그 구현 경험이 게임 개발의 기반입니다.',
    'about.card4': 'Unity Certified Instructor로서 공공기관과 교육기관에서 Unity, Unreal Engine, XR 개발 교육과 프로젝트 멘토링을 수행합니다.',
    'works.scopeLabel': '제작 범위',
    'works.scope4': '가상 스튜디오·버추얼 캐릭터',
    'works.more': '프로젝트 6개 더 보기',
    'works.less': '접기',
    'contact.selected': '선택한 게임',
    'contact.type1': '게임 퍼블리싱·투자·공동 개발',
    'contact.type1Desc': '위대한 그녀, ABYSSCALA, PENTRAYAL의 퍼블리싱과 투자, 공동 개발 제안',
    'contact.type2': '프레스·게임 일반 문의',
    'contact.type2Desc': '취재, 자료 요청, 게임에 대한 일반 문의',
    'contact.type3': '실시간 3D·XR 프로젝트·엔진 교육',
    'contact.type3Desc': 'XR 전시, AR 팝업, 공연형 미디어, 가상 스튜디오 제작과 엔진 교육',
    'contact.subject.game': '퍼블리싱·투자·공동 개발 문의',
    'contact.subject.gameAll': '게임',
    'contact.subject.press': '[프레스] 게임 관련 문의',
    'contact.subject.project': '[프로젝트] 실시간 3D·XR 제작 및 엔진 교육 문의',
  },
  en: {
    'meta.title': '고마워.Studio | Indie Game Studio',
    'meta.description': '고마워.Studio is a game studio developing original titles with Unreal Engine 5 and Unity: 위대한 그녀, ABYSSCALA, and PENTRAYAL.',
    'language.label': 'Language selector',
    'nav.open': 'Open menu',
    'hero.eyebrow': 'Indie Game Studio',
    'hero.title1': 'Games by',
    'hero.title2': '고마워.Studio',
    'hero.lead': 'We develop original titles with Unreal Engine 5 and Unity, built on real-time 3D skills proven in XR production and engine training.',
    'hero.ctaGames': 'View the lineup',
    'hero.featureMore': 'About the game',
    // Game titles stay as written in the page. Do not add official English titles until they are confirmed.
    'games.title': 'Game Lineup',
    'games.lead': 'Three titles planned and developed in-house by 고마워.Studio. All are headed to PC (Steam).',
    'games.featuredLabel': 'Flagship title',
    'games.statusDev': 'In development',
    'games.platformSteam': 'Coming to Steam',
    'footer.steam': 'Steam and the Steam logo are trademarks and/or registered trademarks of Valve Corporation in the U.S. and/or other countries.',
    'game.greatHer.intro': 'Shinae, nineteen, lives in a neighborhood at the top of 108 steps. With nothing but a talent for eating, she enters contests with her friends and starts to change what tomorrow holds for her family and neighborhood.',
    'game.greatHer.tag1': 'Choice-driven story',
    'game.greatHer.tag2': 'Relationships',
    'game.greatHer.tag3': 'Neighborhood tale',
    'game.abysscala.intro': 'A single article by apprentice reporter Kiki changes the fate of the people outside the city gate. A story game about recording, choosing, and putting your name to the outcome.',
    'game.pentrayal.intro': 'Five mercenaries raid a dungeon for seven days and split the gold each night, suspecting one another. One of them is a lich in disguise.',
    'game.pentrayal.tag1': '5-player co-op',
    'game.pentrayal.tag2': '7 days',
    'game.pentrayal.tag3': 'Hidden traitor',
    'works.title': 'Real-time 3D & XR Track Record',
    'works.lead': 'The real-time 3D expertise behind our games. With Unreal Engine and Unity, we have delivered large exhibitions, interactive XR, and training for public institutions and universities.',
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
    'work.pending': 'Details in preparation',
    'work.unavailable': 'External material in preparation',
    'capability.card1Title': 'XR content development',
    'capability.card2Title': 'Exhibition and pop-up zones',
    'capability.card3Title': 'Performance media',
    'capability.card4Title': 'Training and mentoring',
    'training.title': 'Engine training for public and educational institutions',
    'training.lead': 'From 2020 to 2026, 고마워.Studio has delivered 29 courses and 4,286 hours of lectures and mentoring. Training is centered on practice-based Unity, Unreal Engine, and XR project production.',
    'training.courses': 'Unity, Unreal Engine, XR, Hololens2, AR Foundation, Flutter, and SQL courses',
    'training.hours': 'Cumulative lecture and mentoring delivery hours',
    'training.credentialTitle': 'Credentials and training delivery',
    'training.credential1': 'Unity Certified Instructor, 1st cohort',
    'training.credential2': 'Unity / Unreal Engine client development training',
    'training.credential3': 'XR project production and final project mentoring',
    'contact.title': 'Publishing & Partnership',
    'contact.lead': 'Publishing, investment, and co-development proposals come first. Pick an inquiry type to open an email with the subject filled in. Representative 윤지현 will review and reply.',
    'contact.rep': 'Representative 윤지현',
    'footer.tagline': 'A game studio built on Unreal Engine 5 and Unity.',
    'hero.ctaAbout': 'About the studio',
    'hero.lineupLabel': 'Games in development',
    'games.detail': 'View details',
    'games.inquiry': 'Publishing & partnership',
    'game.greatHer.kicker': 'Slice-of-life narrative adventure · Unity',
    'game.greatHer.genre': 'Slice-of-life narrative adventure',
    'game.abysscala.kicker': 'Dark narrative · choice-driven drama · Unreal Engine 5',
    'game.abysscala.genre': 'Dark narrative · choice-driven drama',
    'game.abysscala.tag1': 'Dark journalism',
    'game.abysscala.tag2': 'The price of choice',
    'game.abysscala.tag3': 'Branching endings',
    'game.pentrayal.kicker': '5-player co-op social deduction survival · Unity',
    'game.pentrayal.genre': '5-player co-op social deduction survival',
    'spec.genre': 'Genre',
    'spec.engine': 'Engine',
    'spec.platform': 'Platform',
    'spec.stage': 'Stage',
    'dialog.close': 'Close',
    'dialog.note': 'Screenshots and development news will be posted on this page as they are ready.',
    'about.title': 'We make our own games with real-time 3D engines.',
    'about.lead': '고마워.Studio is a game studio developing original titles with Unreal Engine 5 and Unity. We tell stories centered on relationships and choices, and bring real-time 3D experience from XR exhibitions, performances, and training straight into game development.',
    'about.card1': 'We plan and develop games that turn what happens between people into play: choices and relationships, cooperation and suspicion.',
    'about.card2': 'We use both engines, chosen to fit each title, and implement screen composition, input, interaction, rendering, and device integration in-house.',
    'about.card3': 'We have built real-time content that runs on site for exhibitions, pop-ups, performances, and virtual studios. That experience is the foundation of our game development.',
    'about.card4': 'As a Unity Certified Instructor, we deliver Unity, Unreal Engine, and XR development training and project mentoring for public and educational institutions.',
    'works.scopeLabel': 'Production scope',
    'works.scope4': 'Virtual studios and virtual characters',
    'works.more': 'Show 6 more projects',
    'works.less': 'Show less',
    'contact.selected': 'Selected game',
    'contact.type1': 'Game publishing, investment, co-development',
    'contact.type1Desc': 'Publishing, investment, and co-development proposals for 위대한 그녀, ABYSSCALA, and PENTRAYAL',
    'contact.type2': 'Press and general game inquiries',
    'contact.type2Desc': 'Press coverage, asset requests, and general questions about our games',
    'contact.type3': 'Real-time 3D / XR projects and engine training',
    'contact.type3Desc': 'XR exhibitions, AR pop-ups, performance media, virtual studios, and engine training',
    'contact.subject.game': 'Publishing / investment / co-development inquiry',
    'contact.subject.gameAll': 'Game',
    'contact.subject.press': '[Press] Game inquiry',
    'contact.subject.project': '[Project] Real-time 3D / XR production and engine training inquiry',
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

document.querySelectorAll('[data-dialog-open]').forEach((button) => {
  button.addEventListener('click', () => {
    const dialog = document.getElementById(button.dataset.dialogOpen);
    if (dialog?.showModal) dialog.showModal();
  });
});

document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
});

document.querySelectorAll('[data-inquiry-game]').forEach((link) => {
  link.addEventListener('click', (event) => {
    selectedGame = link.dataset.inquiryGame || '';
    updateInquiryLinks();

    const dialog = link.closest('dialog');
    if (!dialog) return;

    // Closing a dialog returns focus to its opener, so move to the contact section afterwards.
    event.preventDefault();
    dialog.close();
    window.requestAnimationFrame(() => {
      window.location.hash = 'contact';
      document.querySelector('[data-inquiry-mail="game"]')?.focus({ preventScroll: true });
    });
  });
});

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

const workGrid = document.querySelector('[data-work-grid]');
const worksToggle = document.querySelector('[data-works-toggle]');

const setWorksExpanded = (expanded) => {
  workGrid?.classList.toggle('is-collapsed', !expanded);
  worksToggle?.setAttribute('aria-expanded', String(expanded));
  if (expanded) {
    workGrid?.querySelectorAll('.is-extra.reveal').forEach((card) => card.classList.add('is-visible'));
  }
};

if (workGrid && worksToggle) {
  setWorksExpanded(false);
  worksToggle.addEventListener('click', () => {
    setWorksExpanded(worksToggle.getAttribute('aria-expanded') !== 'true');
  });
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    if (filter !== 'all') setWorksExpanded(true);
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
