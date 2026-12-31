document.getElementById('year').textContent = new Date().getFullYear();
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const items = document.querySelectorAll('.reveal');
if (reduced || !('IntersectionObserver' in window)) {
  items.forEach((el) => el.classList.add('on'));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  items.forEach((el) => io.observe(el));
}

const I18N = {
  ko: { skip:'본문으로 건너뛰기', navLabel:'주요 메뉴', footerLabel:'푸터 메뉴', about:'회사소개', contact:'문의',
    heroTitle:'기술을 제품으로<br>만듭니다.',
    heroLead:'DODO Foundry는 앱에서 게임, 플랫폼까지<br>기술을 제품으로 만드는 IT 전문기업입니다.',
    productDesc:'깊은 숲에서 펼치는 체스 대국.<br>퍼즐부터 실시간 매칭까지, 한 수의 깊이를 담았습니다.',
    learnMore:'자세히 보기', aboutTitle:'앱에서 게임까지,<br>기술을 제품으로.',
    aboutBody:'DODO Foundry는 소프트웨어를 설계하고 만드는 IT 전문기업입니다. 작은 제품에서 시작해 오래 남는 플랫폼으로 키워갑니다.',
    contactBody:'제품과 협업에 대한 문의는 이메일로 보내주세요.',
    desc:'DODO Foundry — 앱에서 게임까지, 기술을 제품으로 만드는 IT 전문기업' },
  en: { skip:'Skip to content', navLabel:'Main menu', footerLabel:'Footer menu', about:'About', contact:'Contact',
    heroTitle:'We turn technology<br>into products.',
    heroLead:'DODO Foundry is an IT company building products<br>from apps and games to platforms.',
    productDesc:'A chess match deep in the forest.<br>From puzzles to live matching, every move matters.',
    learnMore:'Learn more', aboutTitle:'From apps to games,<br>technology into products.',
    aboutBody:'DODO Foundry designs and builds software. We start with small products and grow them into platforms that last.',
    contactBody:'For product and partnership inquiries, please email us.',
    desc:'DODO Foundry — an IT company turning technology into products, from apps to games' },
  ja: { skip:'本文へスキップ', navLabel:'メインメニュー', footerLabel:'フッターメニュー', about:'会社紹介', contact:'お問い合わせ',
    heroTitle:'技術をプロダクトに<br>変えます。',
    heroLead:'DODO Foundryは、アプリからゲーム、プラットフォームまで<br>技術をプロダクトにするIT専門企業です。',
    productDesc:'深い森で繰り広げるチェス対局。<br>パズルからリアルタイム対戦まで、一手の深さを込めました。',
    learnMore:'詳しく見る', aboutTitle:'アプリからゲームまで、<br>技術をプロダクトに。',
    aboutBody:'DODO Foundryはソフトウェアを設計し、つくるIT専門企業です。小さなプロダクトから始め、長く残るプラットフォームへ育てます。',
    contactBody:'製品や協業に関するお問い合わせはメールでお送りください。',
    desc:'DODO Foundry — アプリからゲームまで、技術をプロダクトにするIT専門企業' }
};
const langSelect = document.getElementById('lang');
function applyLang(lang) {
  if (!I18N[lang]) lang = 'ko';
  const t = I18N[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.innerHTML = t[el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t[el.dataset.i18nAria]); });
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', t.desc);
  if (langSelect) langSelect.value = lang;
  try { localStorage.setItem('dodo-lang', lang); } catch (e) {}
}
const saved = (() => { try { return localStorage.getItem('dodo-lang'); } catch (e) { return null; } })();
const fromUrl = new URLSearchParams(location.search).get('lang');
const browserLang = (navigator.language || 'ko').slice(0, 2);
applyLang(fromUrl || saved || (I18N[browserLang] ? browserLang : 'ko'));
if (langSelect) langSelect.addEventListener('change', () => applyLang(langSelect.value));
