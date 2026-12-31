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
    desc:'DODO Foundry — アプリからゲームまで、技術をプロダクトにするIT専門企業' },
  zh: { skip:'跳到正文', navLabel:'主菜单', footerLabel:'页脚菜单', about:'公司介绍', contact:'联系我们',
    heroTitle:'将技术<br>做成产品。',
    heroLead:'DODO Foundry 是一家 IT 专业公司，<br>从应用、游戏到平台，将技术做成产品。',
    productDesc:'在深邃森林中展开的棋局。<br>从谜题到实时匹配，凝聚每一步的深度。',
    learnMore:'了解更多', aboutTitle:'从应用到游戏，<br>将技术做成产品。',
    aboutBody:'DODO Foundry 是一家设计和开发软件的 IT 专业公司。从小产品开始，成长为长久的平台。',
    contactBody:'有关产品与合作的咨询，请通过电子邮件联系我们。',
    desc:'DODO Foundry — 从应用到游戏，将技术做成产品的 IT 专业公司' },
  es: { skip:'Saltar al contenido', navLabel:'Menú principal', footerLabel:'Menú del pie', about:'Nosotros', contact:'Contacto',
    heroTitle:'Convertimos la tecnología<br>en productos.',
    heroLead:'DODO Foundry es una empresa de TI que crea productos<br>desde apps y juegos hasta plataformas.',
    productDesc:'Una partida de ajedrez en lo profundo del bosque.<br>De puzles a partidas en vivo, cada movimiento importa.',
    learnMore:'Más información', aboutTitle:'De apps a juegos,<br>tecnología en productos.',
    aboutBody:'DODO Foundry diseña y crea software. Empezamos con productos pequeños y los convertimos en plataformas duraderas.',
    contactBody:'Para consultas sobre productos y alianzas, escríbenos por correo.',
    desc:'DODO Foundry — empresa de TI que convierte la tecnología en productos, de apps a juegos' },
  de: { skip:'Zum Inhalt springen', navLabel:'Hauptmenü', footerLabel:'Fußzeilenmenü', about:'Über uns', contact:'Kontakt',
    heroTitle:'Wir machen aus Technik<br>Produkte.',
    heroLead:'DODO Foundry ist ein IT-Unternehmen, das Produkte baut –<br>von Apps und Spielen bis zu Plattformen.',
    productDesc:'Eine Schachpartie tief im Wald.<br>Von Rätseln bis Live-Matching zählt jeder Zug.',
    learnMore:'Mehr erfahren', aboutTitle:'Von Apps bis Spielen,<br>Technik zu Produkten.',
    aboutBody:'DODO Foundry entwirft und baut Software. Wir beginnen mit kleinen Produkten und entwickeln sie zu langlebigen Plattformen.',
    contactBody:'Für Produkt- und Partnerschaftsanfragen schreiben Sie uns bitte eine E-Mail.',
    desc:'DODO Foundry — IT-Unternehmen, das aus Technik Produkte macht, von Apps bis Spielen' },
  fr: { skip:'Aller au contenu', navLabel:'Menu principal', footerLabel:'Menu de pied de page', about:'À propos', contact:'Contact',
    heroTitle:'Nous transformons la technologie<br>en produits.',
    heroLead:'DODO Foundry est une entreprise IT qui crée des produits,<br>des apps et jeux aux plateformes.',
    productDesc:'Une partie d’échecs au cœur de la forêt.<br>Des puzzles aux matchs en direct, chaque coup compte.',
    learnMore:'En savoir plus', aboutTitle:'Des apps aux jeux,<br>la technologie en produits.',
    aboutBody:'DODO Foundry conçoit et développe des logiciels. Nous commençons par de petits produits et les faisons grandir en plateformes durables.',
    contactBody:'Pour toute demande produit ou partenariat, écrivez-nous par e-mail.',
    desc:'DODO Foundry — entreprise IT qui transforme la technologie en produits, des apps aux jeux' },
  pt: { skip:'Pular para o conteúdo', navLabel:'Menu principal', footerLabel:'Menu do rodapé', about:'Sobre', contact:'Contato',
    heroTitle:'Transformamos tecnologia<br>em produtos.',
    heroLead:'A DODO Foundry é uma empresa de TI que cria produtos,<br>de apps e jogos a plataformas.',
    productDesc:'Uma partida de xadrez no fundo da floresta.<br>De quebra-cabeças a partidas ao vivo, cada lance importa.',
    learnMore:'Saiba mais', aboutTitle:'De apps a jogos,<br>tecnologia em produtos.',
    aboutBody:'A DODO Foundry projeta e cria software. Começamos com produtos pequenos e os transformamos em plataformas duradouras.',
    contactBody:'Para consultas sobre produtos e parcerias, envie-nos um e-mail.',
    desc:'DODO Foundry — empresa de TI que transforma tecnologia em produtos, de apps a jogos' },
  it: { skip:'Vai al contenuto', navLabel:'Menu principale', footerLabel:'Menu a piè di pagina', about:'Chi siamo', contact:'Contatti',
    heroTitle:'Trasformiamo la tecnologia<br>in prodotti.',
    heroLead:'DODO Foundry è un’azienda IT che crea prodotti,<br>da app e giochi a piattaforme.',
    productDesc:'Una partita a scacchi nel cuore della foresta.<br>Dai puzzle alle partite dal vivo, ogni mossa conta.',
    learnMore:'Scopri di più', aboutTitle:'Dalle app ai giochi,<br>tecnologia in prodotti.',
    aboutBody:'DODO Foundry progetta e realizza software. Partiamo da piccoli prodotti e li facciamo crescere in piattaforme durature.',
    contactBody:'Per richieste su prodotti e partnership, scrivici via e-mail.',
    desc:'DODO Foundry — azienda IT che trasforma la tecnologia in prodotti, dalle app ai giochi' }
,
  ru: { skip:"Перейти к содержимому", navLabel:"Главное меню", footerLabel:"Меню внизу", about:"О компании", contact:"Контакты", heroTitle:"Превращаем технологии<br>в продукты.", heroLead:"DODO Foundry — IT-компания, создающая продукты<br>от приложений и игр до платформ.", productDesc:"Шахматная партия в глубине леса.<br>От головоломок до живых матчей — каждый ход важен.", learnMore:"Подробнее", aboutTitle:"От приложений до игр,<br>технологии в продукты.", aboutBody:"DODO Foundry проектирует и создаёт программное обеспечение. Мы начинаем с небольших продуктов и развиваем их в долговечные платформы.", contactBody:"По вопросам продуктов и партнёрства напишите нам по электронной почте.", desc:"DODO Foundry — IT-компания, превращающая технологии в продукты, от приложений до игр" },
  hi: { skip:"सामग्री पर जाएँ", navLabel:"मुख्य मेनू", footerLabel:"फ़ुटर मेनू", about:"परिचय", contact:"संपर्क", heroTitle:"हम तकनीक को<br>उत्पादों में बदलते हैं।", heroLead:"DODO Foundry एक IT कंपनी है जो ऐप्स और गेम से<br>प्लेटफ़ॉर्म तक उत्पाद बनाती है।", productDesc:"घने जंगल में शतरंज का मुकाबला।<br>पहेलियों से लाइव मैच तक, हर चाल मायने रखती है।", learnMore:"और जानें", aboutTitle:"ऐप्स से गेम तक,<br>तकनीक से उत्पाद।", aboutBody:"DODO Foundry सॉफ़्टवेयर डिज़ाइन और बनाती है। हम छोटे उत्पादों से शुरू करके उन्हें टिकाऊ प्लेटफ़ॉर्म में बदलते हैं।", contactBody:"उत्पाद और साझेदारी के लिए हमें ईमेल करें।", desc:"DODO Foundry — तकनीक को उत्पादों में बदलने वाली IT कंपनी, ऐप्स से गेम तक" },
  id: { skip:"Lewati ke konten", navLabel:"Menu utama", footerLabel:"Menu footer", about:"Tentang", contact:"Kontak", heroTitle:"Kami mengubah teknologi<br>menjadi produk.", heroLead:"DODO Foundry adalah perusahaan IT yang membangun produk<br>dari aplikasi dan game hingga platform.", productDesc:"Pertandingan catur jauh di dalam hutan.<br>Dari teka-teki hingga pertandingan langsung, setiap langkah berarti.", learnMore:"Pelajari lebih lanjut", aboutTitle:"Dari aplikasi hingga game,<br>teknologi menjadi produk.", aboutBody:"DODO Foundry merancang dan membangun perangkat lunak. Kami mulai dari produk kecil dan menumbuhkannya menjadi platform yang tahan lama.", contactBody:"Untuk pertanyaan produk dan kemitraan, silakan email kami.", desc:"DODO Foundry — perusahaan IT yang mengubah teknologi menjadi produk, dari aplikasi hingga game" },
  tr: { skip:"İçeriğe geç", navLabel:"Ana menü", footerLabel:"Alt menü", about:"Hakkımızda", contact:"İletişim", heroTitle:"Teknolojiyi<br>ürünlere dönüştürüyoruz.", heroLead:"DODO Foundry, uygulamalardan oyunlara ve platformlara<br>ürünler geliştiren bir BT şirketidir.", productDesc:"Ormanın derinliklerinde bir satranç maçı.<br>Bulmacalardan canlı maçlara, her hamle önemlidir.", learnMore:"Daha fazla bilgi", aboutTitle:"Uygulamalardan oyunlara,<br>teknolojiden ürünlere.", aboutBody:"DODO Foundry yazılım tasarlar ve geliştirir. Küçük ürünlerle başlar, onları kalıcı platformlara dönüştürürüz.", contactBody:"Ürün ve iş birliği soruları için bize e-posta gönderin.", desc:"DODO Foundry — teknolojiyi ürünlere dönüştüren BT şirketi, uygulamalardan oyunlara" },
  ar: { skip:"تخطَّ إلى المحتوى", navLabel:"القائمة الرئيسية", footerLabel:"قائمة التذييل", about:"من نحن", contact:"اتصل بنا", heroTitle:"نحوّل التقنية<br>إلى منتجات.", heroLead:"DODO Foundry شركة تقنية تبني منتجات<br>من التطبيقات والألعاب إلى المنصات.", productDesc:"مباراة شطرنج في أعماق الغابة.<br>من الألغاز إلى المباريات المباشرة، كل نقلة مهمة.", learnMore:"اعرف المزيد", aboutTitle:"من التطبيقات إلى الألعاب،<br>التقنية إلى منتجات.", aboutBody:"تصمم DODO Foundry البرمجيات وتبنيها. نبدأ بمنتجات صغيرة ونطوّرها إلى منصات تدوم.", contactBody:"لاستفسارات المنتجات والشراكات، راسلنا عبر البريد الإلكتروني.", desc:"DODO Foundry — شركة تقنية تحوّل التقنية إلى منتجات، من التطبيقات إلى الألعاب" },
  nl: { skip:"Naar inhoud", navLabel:"Hoofdmenu", footerLabel:"Voettekstmenu", about:"Over ons", contact:"Contact", heroTitle:"Wij maken van technologie<br>producten.", heroLead:"DODO Foundry is een IT-bedrijf dat producten bouwt,<br>van apps en games tot platforms.", productDesc:"Een schaakpartij diep in het bos.<br>Van puzzels tot live wedstrijden telt elke zet.", learnMore:"Meer informatie", aboutTitle:"Van apps tot games,<br>technologie tot producten.", aboutBody:"DODO Foundry ontwerpt en bouwt software. We beginnen met kleine producten en laten ze groeien tot duurzame platforms.", contactBody:"Mail ons voor product- en partnerschapsvragen.", desc:"DODO Foundry — IT-bedrijf dat van technologie producten maakt, van apps tot games" },
  pl: { skip:"Przejdź do treści", navLabel:"Menu główne", footerLabel:"Menu stopki", about:"O nas", contact:"Kontakt", heroTitle:"Zamieniamy technologię<br>w produkty.", heroLead:"DODO Foundry to firma IT tworząca produkty<br>od aplikacji i gier po platformy.", productDesc:"Partia szachów w głębi lasu.<br>Od łamigłówek po mecze na żywo — każdy ruch ma znaczenie.", learnMore:"Dowiedz się więcej", aboutTitle:"Od aplikacji do gier,<br>technologia w produkty.", aboutBody:"DODO Foundry projektuje i tworzy oprogramowanie. Zaczynamy od małych produktów i rozwijamy je w trwałe platformy.", contactBody:"W sprawach produktów i współpracy napisz do nas e-mail.", desc:"DODO Foundry — firma IT zamieniająca technologię w produkty, od aplikacji do gier" },
  vi: { skip:"Chuyển đến nội dung", navLabel:"Menu chính", footerLabel:"Menu chân trang", about:"Giới thiệu", contact:"Liên hệ", heroTitle:"Chúng tôi biến công nghệ<br>thành sản phẩm.", heroLead:"DODO Foundry là công ty CNTT xây dựng sản phẩm<br>từ ứng dụng, trò chơi đến nền tảng.", productDesc:"Một ván cờ sâu trong rừng.<br>Từ câu đố đến trận đấu trực tiếp, mỗi nước đi đều quan trọng.", learnMore:"Tìm hiểu thêm", aboutTitle:"Từ ứng dụng đến trò chơi,<br>công nghệ thành sản phẩm.", aboutBody:"DODO Foundry thiết kế và xây dựng phần mềm. Chúng tôi bắt đầu từ sản phẩm nhỏ và phát triển thành nền tảng bền vững.", contactBody:"Để hỏi về sản phẩm và hợp tác, hãy gửi email cho chúng tôi.", desc:"DODO Foundry — công ty CNTT biến công nghệ thành sản phẩm, từ ứng dụng đến trò chơi" },
  th: { skip:"ข้ามไปยังเนื้อหา", navLabel:"เมนูหลัก", footerLabel:"เมนูท้ายเว็บ", about:"เกี่ยวกับเรา", contact:"ติดต่อ", heroTitle:"เราเปลี่ยนเทคโนโลยี<br>ให้เป็นผลิตภัณฑ์", heroLead:"DODO Foundry คือบริษัทไอทีที่สร้างผลิตภัณฑ์<br>ตั้งแต่แอปและเกมไปจนถึงแพลตฟอร์ม", productDesc:"เกมหมากรุกกลางป่าลึก<br>ตั้งแต่ปริศนาไปจนถึงการแข่งขันสด ทุกการเดินมีความหมาย", learnMore:"เรียนรู้เพิ่มเติม", aboutTitle:"จากแอปสู่เกม<br>เทคโนโลยีสู่ผลิตภัณฑ์", aboutBody:"DODO Foundry ออกแบบและสร้างซอฟต์แวร์ เราเริ่มจากผลิตภัณฑ์เล็ก ๆ และเติบโตเป็นแพลตฟอร์มที่ยั่งยืน", contactBody:"สอบถามเรื่องผลิตภัณฑ์และความร่วมมือ โปรดส่งอีเมลถึงเรา", desc:"DODO Foundry — บริษัทไอทีที่เปลี่ยนเทคโนโลยีให้เป็นผลิตภัณฑ์ จากแอปสู่เกม" },
  sv: { skip:"Hoppa till innehåll", navLabel:"Huvudmeny", footerLabel:"Sidfotsmeny", about:"Om oss", contact:"Kontakt", heroTitle:"Vi gör teknik<br>till produkter.", heroLead:"DODO Foundry är ett IT-företag som bygger produkter<br>från appar och spel till plattformar.", productDesc:"Ett schackparti djupt i skogen.<br>Från pussel till livematcher räknas varje drag.", learnMore:"Läs mer", aboutTitle:"Från appar till spel,<br>teknik till produkter.", aboutBody:"DODO Foundry designar och bygger mjukvara. Vi börjar med små produkter och utvecklar dem till hållbara plattformar.", contactBody:"Mejla oss för frågor om produkter och partnerskap.", desc:"DODO Foundry — IT-företag som gör teknik till produkter, från appar till spel" },
  uk: { skip:"Перейти до вмісту", navLabel:"Головне меню", footerLabel:"Меню внизу", about:"Про компанію", contact:"Контакти", heroTitle:"Перетворюємо технології<br>на продукти.", heroLead:"DODO Foundry — IT-компанія, що створює продукти<br>від застосунків та ігор до платформ.", productDesc:"Шахова партія в глибині лісу.<br>Від головоломок до живих матчів — кожен хід важливий.", learnMore:"Дізнатися більше", aboutTitle:"Від застосунків до ігор,<br>технології у продукти.", aboutBody:"DODO Foundry проєктує та створює програмне забезпечення. Ми починаємо з невеликих продуктів і розвиваємо їх у довговічні платформи.", contactBody:"З питань продуктів і партнерства напишіть нам електронною поштою.", desc:"DODO Foundry — IT-компанія, що перетворює технології на продукти, від застосунків до ігор" }
};
const langSelect = document.getElementById('lang');
function applyLang(lang) {
  if (!I18N[lang]) lang = 'ko';
  const t = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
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
