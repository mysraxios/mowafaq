import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Download,
  Languages,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
  FileSpreadsheet,
  QrCode,
} from 'lucide-react';
import heroPortrait from './assets/photo-1-59-18-PM-1.webp';
import portraitRed from './assets/photo-1-59-18-PM-2.webp';
import portraitCutout from './assets/photo-1-59-18-PM.webp';
import portraitFriends from './assets/photo-1-59-19-PM-1.webp';
import portraitIndoor from './assets/photo-1-59-19-PM.webp';
import landscapeSunset from './assets/photo-1-59-20-PM-1.webp';
import landscapeEvening from './assets/photo-1-59-20-PM.webp';
import volunteerCsv from './data/volunteer-experience.csv?raw';
import './style.css';

const content = {
  en: {
    nav: ['Home', 'About', 'Expertise', 'Education', 'Field exposure', 'Volunteering', 'Certifications', 'Contact'],
    fullName: 'Mowafaq Zain Al-Abideen Abd Al-Rahman Al-Malik',
    role: 'GEOLOGIST  /  FIELD OPERATIONS PROFESSIONAL',
    metaDescription: 'Mowafaq Zain Al-Abideen Abd Al-Rahman Al-Malik — Geologist and field operations professional based in Omdurman, Sudan. Geological field exposure, practical skills, and humanitarian volunteering.',
    headline: 'Geologist focused on field operations, geological exploration, and practical analysis.',
    introduction: 'Geology graduate with field exposure in geological exploration, surveys, and sampling, complemented by humanitarian volunteering and field safety training.',
    location: 'Omdurman, Sudan',
    viewCv: 'View CV',
    contactMe: 'Contact me',
    aboutTitle: 'Geology begins in the field.',
    aboutCopy: 'A geology graduate from Omdurman Islamic University with exposure to geological exploration, field surveys, sampling, and technical documentation. His field safety awareness is complemented by humanitarian volunteering with the Sudanese Red Crescent Society.',
    expertiseTitle: 'Field skills, clearly stated.',
    skills: [
      { title: 'Geological fieldwork', items: ['Drilling', 'Sampling', 'Stratigraphic description'] },
      { title: 'GIS and software', items: ['ArcGIS', 'Microsoft Office'] },
      { title: 'Analysis and documentation', items: ['Data analysis', 'Technical report writing', 'Risk assessment'] },
      { title: 'Field and humanitarian skills', items: ['First aid', 'Home nursing', 'Teamwork', 'Communication', 'Working under pressure'] }
    ],
    educationTitle: 'A foundation in geology.',
    degree: 'Bachelor of Science in Geology',
    university: 'Omdurman Islamic University',
    faculty: 'Faculty of Science and Technology',
    graduation: '27 December 2021',
    fieldTitle: 'Sabaloka field exposure.',
    fieldCopy: 'Field exposure includes a field trip to the Sabaloka Volcanic Plateau.',
    landscapeCaption: 'Landscape photographs supplied for this portfolio. Their locations are unconfirmed.',
    volunteeringTitle: 'Service with the Red Crescent.',
    volunteerRole: 'Field Volunteer',
    volunteerOrganization: 'Sudanese Red Crescent Society, Al-Basa Unit',
    volunteerCopy: 'Evacuation drills and community awareness; first aid and home nursing during field campaigns; and understanding the principles of the International Red Cross and Red Crescent Movement.',
    trainingTitle: 'Training',
    courses: ['Training of Trainers (TOT)', 'Field Evacuation Course', 'First Aid and Home Nursing'],
    courseProvider: 'All listed training: Sudanese Red Crescent Society.',
    galleryTitle: 'Personal photographs.',
    galleryCaption: 'A few portraits and everyday moments.',
    contactTitle: 'Start a professional conversation.',
    contactCopy: 'For professional enquiries, contact Mowafaq by email or phone.',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    placeLabel: 'Location',
    downloadCv: 'Download English CV',
    switchLanguage: 'العربية',
    switchToEnglish: 'Switch language to English',
    switchToArabic: 'Switch language to Arabic',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    navigationLabel: 'Main navigation',
    skipToContent: 'Skip to content',
    footerLine: 'Geology, field operations, and community service.',
    backToTop: 'Back to top',
    certificationsTitle: 'Certificates and training records.',
    certificatesNote: 'Four image slots are reserved for authentic certificates. Placeholder artwork is not evidence of a qualification.',
    certificatePlaceholder: 'Certificate image placeholder',
    csvTitle: 'Volunteer activity record.',
    csvCopy: 'Preview the actual CSV record in the page, or download the same source file.',
    previewCsv: 'Preview CSV',
    downloadCsv: 'Download CSV',
    closePreview: 'Close preview',
    qrTitle: 'Share this portfolio.',
    qrCopy: 'Scan the QR code to open this portfolio on its public domain.',
    qrUnavailable: 'The QR code appears after the site is opened on its public domain. Localhost is not used as a destination.',
    downloadQr: 'Download QR as PNG',
    issuerNotProvided: 'Issuer details not provided',
    dateNotProvided: 'Date not provided',
    heroAlt: 'Mowafaq standing outdoors beside a tree in traditional white clothing.',
    redPortraitAlt: 'Mowafaq seated outdoors beneath a palm-thatched shelter.',
    cutoutPortraitAlt: 'Portrait of Mowafaq in a light shirt.',
    friendsPortraitAlt: 'Mowafaq with another person outdoors.',
    indoorPortraitAlt: 'Mowafaq standing indoors.',
    sunsetAlt: 'Sunset over layered, forested hills.',
    eveningAlt: 'Evening sky over a distant city and dark hills.'
  },
  ar: {
    nav: ['الرئيسية', 'نبذة عنه', 'المهارات', 'التعليم', 'الخبرة الميدانية', 'التطوع', 'الشهادات', 'تواصل'],
    fullName: 'موافق زين العابدين عبد الرحمن المالك',
    role: 'جيولوجي  /  متخصص في العمليات الميدانية',
    metaDescription: 'موافق زين العابدين عبد الرحمن المالك، جيولوجي ومتخصص في العمليات الميدانية من أم درمان، السودان. خبرة ميدانية جيولوجية ومهارات عملية وتطوع إنساني.',
    headline: 'جيولوجي يركز على العمليات الميدانية والاستكشاف الجيولوجي والتحليل العملي.',
    introduction: 'خريج جيولوجيا لديه خبرة ميدانية في الاستكشاف الجيولوجي والمسح وأخذ العينات، إلى جانب التطوع الإنساني والتدريب على السلامة الميدانية.',
    location: 'أم درمان، السودان',
    viewCv: 'عرض السيرة الذاتية',
    contactMe: 'تواصل معي',
    aboutTitle: 'تبدأ الجيولوجيا من الميدان.',
    aboutCopy: 'خريج جيولوجيا من جامعة أم درمان الإسلامية، لديه خبرة في الاستكشاف الجيولوجي والمسح الميداني وأخذ العينات والتوثيق الفني. ويكمل وعيه بالسلامة الميدانية تطوعه الإنساني مع جمعية الهلال الأحمر السوداني.',
    expertiseTitle: 'مهارات ميدانية بوضوح.',
    skills: [
      { title: 'العمل الجيولوجي الميداني', items: ['الحفر', 'أخذ العينات', 'الوصف الطباقي'] },
      { title: 'نظم المعلومات والبرامج', items: ['ArcGIS', 'Microsoft Office'] },
      { title: 'التحليل والتوثيق', items: ['تحليل البيانات', 'كتابة التقارير الفنية', 'تقييم المخاطر'] },
      { title: 'المهارات الميدانية والإنسانية', items: ['الإسعافات الأولية', 'التمريض المنزلي', 'العمل الجماعي', 'التواصل', 'العمل تحت الضغط'] }
    ],
    educationTitle: 'أساس علمي في الجيولوجيا.',
    degree: 'بكالوريوس العلوم في الجيولوجيا',
    university: 'جامعة أم درمان الإسلامية',
    faculty: 'كلية العلوم والتقانة',
    graduation: '27 ديسمبر 2021',
    fieldTitle: 'خبرة ميدانية في سبلوقة.',
    fieldCopy: 'تشمل الخبرة الميدانية رحلة حقلية إلى هضبة سبلوقة البركانية.',
    landscapeCaption: 'صور طبيعية مقدمة لهذا الملف المهني. لم يتم تأكيد مواقعها.',
    volunteeringTitle: 'خدمة مجتمعية مع الهلال الأحمر.',
    volunteerRole: 'متطوع ميداني',
    volunteerOrganization: 'جمعية الهلال الأحمر السوداني، وحدة الباسا',
    volunteerCopy: 'تمارين الإخلاء والتوعية المجتمعية؛ الإسعافات الأولية والتمريض المنزلي خلال الحملات الميدانية؛ والتعرف على مبادئ الحركة الدولية للصليب الأحمر والهلال الأحمر.',
    trainingTitle: 'التدريب',
    courses: ['تدريب المدربين (TOT)', 'دورة الإخلاء الميداني', 'الإسعافات الأولية والتمريض المنزلي'],
    courseProvider: 'جميع الدورات المذكورة: جمعية الهلال الأحمر السوداني.',
    galleryTitle: 'صور شخصية.',
    galleryCaption: 'بعض الصور الشخصية واللحظات اليومية.',
    contactTitle: 'للتواصل المهني.',
    contactCopy: 'للاستفسارات المهنية، يمكن التواصل مع موفق عبر البريد الإلكتروني أو الهاتف.',
    emailLabel: 'البريد الإلكتروني',
    phoneLabel: 'الهاتف',
    placeLabel: 'الموقع',
    downloadCv: 'تحميل السيرة الذاتية بالإنجليزية',
    switchLanguage: 'English',
    switchToEnglish: 'التبديل إلى اللغة الإنجليزية',
    switchToArabic: 'التبديل إلى اللغة العربية',
    switchToLight: 'التبديل إلى المظهر الفاتح',
    switchToDark: 'التبديل إلى المظهر الداكن',
    openMenu: 'فتح قائمة التنقل',
    closeMenu: 'إغلاق قائمة التنقل',
    navigationLabel: 'التنقل الرئيسي',
    skipToContent: 'تجاوز إلى المحتوى',
    footerLine: 'الجيولوجيا والعمليات الميدانية وخدمة المجتمع.',
    backToTop: 'العودة إلى الأعلى',
    certificationsTitle: 'الشهادات وسجلات التدريب.',
    certificatesNote: 'تم تخصيص أربعة مواضع لصور الشهادات الأصلية. الصور المؤقتة ليست دليلاً على مؤهل.',
    certificatePlaceholder: 'موضع مؤقت لصورة الشهادة',
    csvTitle: 'سجل النشاط التطوعي.',
    csvCopy: 'استعرض سجل CSV الفعلي داخل الصفحة أو نزّل الملف نفسه.',
    previewCsv: 'معاينة CSV',
    downloadCsv: 'تنزيل CSV',
    closePreview: 'إغلاق المعاينة',
    qrTitle: 'شارك هذا الموقع.',
    qrCopy: 'امسح رمز QR لفتح الموقع على نطاقه العام.',
    qrUnavailable: 'يظهر رمز QR عند فتح الموقع على نطاقه العام. لن يُستخدم localhost كوجهة.',
    downloadQr: 'تنزيل QR بصيغة PNG',
    issuerNotProvided: 'الجهة المصدرة غير مذكورة',
    dateNotProvided: 'التاريخ غير مذكور',
    heroAlt: 'موافق واقف في الخارج بجانب شجرة ويرتدي الزي السوداني الأبيض.',
    redPortraitAlt: 'موافق جالس في الخارج تحت مظلة من القش.',
    cutoutPortraitAlt: 'صورة شخصية لموافق بقميص فاتح.',
    friendsPortraitAlt: 'موافق مع شخص آخر في الخارج.',
    indoorPortraitAlt: 'موافق واقف في الداخل.',
    sunsetAlt: 'غروب الشمس فوق تلال خضراء متدرجة.',
    eveningAlt: 'سماء المساء فوق مدينة بعيدة وتلال مظلمة.'
  }
};

const photoGallery = [
  { src: portraitRed, width: 1199, height: 1600, alt: 'redPortraitAlt', className: 'gallery-portrait' },
  { src: portraitFriends, width: 1600, height: 896, alt: 'friendsPortraitAlt', className: 'gallery-wide' },
  { src: portraitIndoor, width: 477, height: 718, alt: 'indoorPortraitAlt', className: 'gallery-portrait' },
  { src: portraitCutout, width: 863, height: 1152, alt: 'cutoutPortraitAlt', className: 'gallery-cutout' }
];

function parseCsv(source) {
  const rows = []; let row = []; let cell = ''; let quoted = false;
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (char === '"' && quoted && source[i + 1] === '"') { cell += '"'; i += 1; }
    else if (char === '"') quoted = !quoted;
    else if (char === ',' && !quoted) { row.push(cell); cell = ''; }
    else if ((char === '\n' || char === '\r') && !quoted) { if (char === '\r' && source[i + 1] === '\n') i += 1; row.push(cell); if (row.some((value) => value !== '')) rows.push(row); row = []; cell = ''; }
    else cell += char;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

function App() {
  const [language, setLanguage] = useState(() => {
    const storedLanguage = window.localStorage.getItem('mowafaq-language');
    return storedLanguage === 'ar' ? 'ar' : 'en';
  });
  const [theme, setTheme] = useState(() => (
    window.localStorage.getItem('mowafaq-theme') === 'dark' ? 'dark' : 'light'
  ));
  const [menuOpen, setMenuOpen] = useState(false);
  const isArabic = language === 'ar';
  const t = content[language];
  const navTargets = ['home', 'about', 'expertise', 'education', 'field-exposure', 'volunteering', 'certifications', 'contact'];
  const [csvOpen, setCsvOpen] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [qrReady, setQrReady] = useState(false);
  const configuredPublicUrl = import.meta.env.VITE_PUBLIC_SITE_URL || window.location.origin;
  const publicUrl = (() => { try { const parsed = new URL(configuredPublicUrl); return ['localhost', '127.0.0.1', '::1'].includes(parsed.hostname) ? '' : parsed.origin; } catch { return ''; } })();
  const csvRows = useMemo(() => parseCsv(volunteerCsv), []);
  useEffect(() => {
    if (!publicUrl) return;
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      try { const canvas = document.createElement('canvas'); canvas.width = image.naturalWidth; canvas.height = image.naturalHeight; const context = canvas.getContext('2d'); context.fillStyle = '#fff'; context.fillRect(0, 0, canvas.width, canvas.height); context.drawImage(image, 0, 0); setQrDataUrl(canvas.toDataURL('image/png')); setQrReady(true); } catch { setQrReady(false); }
    };
    image.onerror = () => setQrReady(false);
    image.src = `https://api.qrserver.com/v1/create-qr-code/?size=320x320&format=png&margin=4&color=211d19&bgcolor=ffffff&data=${encodeURIComponent(publicUrl)}`;
  }, [publicUrl]);

  useEffect(() => {
    window.localStorage.setItem('mowafaq-language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.title = `${t.fullName} | ${isArabic ? 'جيولوجي' : 'Geologist'}`;
    const description = document.querySelector('meta[name="description"]');
    const socialDescription = document.querySelector('meta[property="og:description"]');
    if (description) description.setAttribute('content', t.metaDescription);
    if (socialDescription) socialDescription.setAttribute('content', t.metaDescription);
    const locale = document.querySelector('meta[property="og:locale"]');
    if (locale) locale.setAttribute('content', isArabic ? 'ar_SD' : 'en_US');
  }, [language, isArabic, t]);

  useEffect(() => {
    window.localStorage.setItem('mowafaq-theme', theme);
    document.documentElement.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', theme === 'dark' ? '#24211e' : '#eee4d2');
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={`site-shell${isArabic ? ' is-arabic' : ''}`}>
      <a className="skip-link" href="#main">{t.skipToContent}</a>
      <header className="site-header">
        <div className="header-inner container">
          <a className="wordmark" href="#home" aria-label={`${t.fullName} | ${t.nav[0]}`}>
            MZA<span>.</span>
          </a>
          <nav id="primary-navigation" className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label={t.navigationLabel}>
            {t.nav.map((label, index) => (
              <a key={navTargets[index]} href={`#${navTargets[index]}`} onClick={closeMenu}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="control-button language-control"
              type="button"
              onClick={() => setLanguage(isArabic ? 'en' : 'ar')}
              aria-label={isArabic ? t.switchToEnglish : t.switchToArabic}
            >
              <Languages size={18} aria-hidden="true" />
              <span>{t.switchLanguage}</span>
            </button>
            <button
              className="control-button theme-control"
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? t.switchToLight : t.switchToDark}
              aria-pressed={theme === 'dark'}
            >
              {theme === 'dark'
                ? <Sun size={18} aria-hidden="true" />
                : <Moon size={18} aria-hidden="true" />}
            </button>
            <a className="header-cv" href={`${import.meta.env.BASE_URL}Mowafaq_Zain_Master_CV.pdf`} target="_blank" rel="noreferrer">
              <span>{t.viewCv}</span>
              <Download size={16} aria-hidden="true" />
            </a>
            <button
              className="control-button menu-control"
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
            >
              {menuOpen
                ? <X size={20} aria-hidden="true" />
                : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero container" id="home">
          <div className="hero-copy">
            <p className="hero-kicker">{t.role}</p>
            <p className="hero-name">{t.fullName}</p>
            <h1>{t.headline}</h1>
            <p className="hero-introduction">{t.introduction}</p>
            <div className="hero-actions">
              <a className="button button-primary" href={`${import.meta.env.BASE_URL}Mowafaq_Zain_Master_CV.pdf`} target="_blank" rel="noreferrer">
                <span>{t.viewCv}</span>
                <Download size={17} aria-hidden="true" />
              </a>
              <a className="button button-quiet" href="#contact">
                <span>{t.contactMe}</span>
              </a>
            </div>
            <p className="hero-location">
              <MapPin size={17} aria-hidden="true" />
              <span>{t.location}</span>
            </p>
          </div>
          <figure className="hero-photo photo-frame" data-slot="hero" data-alt={t.heroAlt} aria-label={t.heroAlt}>
            <img
              src={heroPortrait}
              width="1196"
              height="1600"
              alt={t.heroAlt}
              fetchPriority="high"
              decoding="async"
            />
            <figcaption data-keep>{t.location}</figcaption>
          </figure>
        </section>

        <section className="about-section section-rule" id="about">
          <div className="container about-layout">
            <img className="section-image" src={portraitCutout} alt={t.cutoutPortraitAlt} loading="lazy" />
            <div><h2>{t.aboutTitle}</h2><p>{t.aboutCopy}</p></div>
          </div>
        </section>

        <section className="expertise-section" id="expertise">
          <div className="container">
            <h2>{t.expertiseTitle}</h2>
            <div className="expertise-list">
              {t.skills.map((skill) => (
                <article className="expertise-row" key={skill.title}>
                  <img src={[landscapeSunset, landscapeEvening, heroPortrait, portraitRed][t.skills.indexOf(skill)]} alt="" loading="lazy" />
                  <div><h3>{skill.title}</h3>
                  <ul>{skill.items.map((item) => <li key={item}>{item}</li>)}</ul></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="education-section section-rule" id="education">
          <div className="container education-layout">
            <img className="section-image education-image" src={landscapeSunset} alt={t.sunsetAlt} loading="lazy" />
            <div><h2>{t.educationTitle}</h2><div className="education-detail">
              <p className="degree-title">{t.degree}</p>
              <p>{t.university}</p>
              <p>{t.faculty}</p>
              <p className="graduation-date">{t.graduation}</p>
            </div></div>
          </div>
        </section>

        <section className="field-section" id="field-exposure">
          <div className="container">
            <div className="field-heading">
              <h2>{t.fieldTitle}</h2>
              <p>{t.fieldCopy}</p>
            </div>
            <div className="landscape-pair" aria-label={t.landscapeCaption}>
              <figure className="landscape-frame photo-frame" data-slot="landscape-1" data-alt={t.sunsetAlt}>
                <img
                  src={landscapeSunset}
                  width="488"
                  height="409"
                  alt={t.sunsetAlt}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <figure className="landscape-frame photo-frame" data-slot="landscape-2" data-alt={t.eveningAlt}>
                <img
                  src={landscapeEvening}
                  width="491"
                  height="407"
                  alt={t.eveningAlt}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>
            <p className="landscape-caption">{t.landscapeCaption}</p>
          </div>
        </section>

        <section className="service-section section-rule" id="volunteering">
          <div className="container service-layout">
            <img className="section-image volunteer-image" src={portraitRed} alt={t.redPortraitAlt} loading="lazy" />
            <div className="service-heading">
              <h2>{t.volunteeringTitle}</h2>
              <p className="service-role">{t.volunteerRole}</p>
              <p>{t.volunteerOrganization}</p>
            </div>
            <div className="service-details">
              <p>{t.volunteerCopy}</p>
              <h3>{t.trainingTitle}</h3>
              <ul className="course-list">
                {t.courses.map((course) => <li key={course}>{course}</li>)}
              </ul>
              <p className="course-provider">{t.courseProvider}</p>
            </div>
          </div>
        </section>

        <section className="certifications-section" id="certifications">
          <div className="container">
            <div className="feature-heading"><h2>{t.certificationsTitle}</h2><p>{t.certificatesNote}</p></div>
            <div className="certificate-grid">
              {[1,2,3,4].map((number) => <article className="certificate-card" key={number}>
                <a href={`${import.meta.env.BASE_URL}images/certificates/certificate-placeholder-${String(number).padStart(2,'0')}.svg`} target="_blank" rel="noreferrer" aria-label={`${t.certificatePlaceholder} ${number}`}>
                  <img src={`${import.meta.env.BASE_URL}images/certificates/certificate-placeholder-${String(number).padStart(2,'0')}.svg`} alt={t.certificatePlaceholder} loading="lazy" />
                </a>
                <h3>{t.certificatePlaceholder} {String(number).padStart(2,'0')}</h3>
                <p>{t.issuerNotProvided}</p><p>{t.dateNotProvided}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section className="records-section" id="records">
          <div className="container records-layout">
            <div><h2>{t.csvTitle}</h2><p>{t.csvCopy}</p></div>
            <div className="record-actions">
              <button className="button button-primary" type="button" onClick={() => setCsvOpen(true)}><FileSpreadsheet size={17} aria-hidden="true" />{t.previewCsv}</button>
              <a className="button button-quiet" href={`${import.meta.env.BASE_URL}data/volunteer-experience.csv`} download><Download size={17} aria-hidden="true" />{t.downloadCsv}</a>
            </div>
          </div>
        </section>

        <section className="qr-section" id="share">
          <div className="container qr-layout">
            <div><h2>{t.qrTitle}</h2><p>{t.qrCopy}</p>{qrReady && <a className="button button-quiet" href={qrDataUrl} download="mowafaq-portfolio-qr.png"><Download size={17} aria-hidden="true" />{t.downloadQr}</a>}{!publicUrl && <p className="qr-note">{t.qrUnavailable}</p>}</div>
            {qrReady ? <img className="qr-image" src={qrDataUrl} alt={`QR code for ${publicUrl}`} /> : <div className="qr-placeholder"><QrCode size={44} aria-hidden="true" /><span>{t.qrUnavailable}</span></div>}
          </div>
        </section>

        {csvOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCsvOpen(false); }}>
          <section className="csv-modal" role="dialog" aria-modal="true" aria-labelledby="csv-dialog-title">
            <div className="csv-modal-heading"><h2 id="csv-dialog-title">{t.csvTitle}</h2><button className="control-button" type="button" onClick={() => setCsvOpen(false)} aria-label={t.closePreview}><X /></button></div>
            <div className="csv-table-wrap" dir="ltr"><table><thead><tr>{(csvRows[0] || []).map((cell, i) => <th key={i}>{cell}</th>)}</tr></thead><tbody>{csvRows.slice(1).map((row, i) => <tr key={i}>{(csvRows[0] || []).map((_, j) => <td key={j}>{row[j] || ''}</td>)}</tr>)}</tbody></table></div>
            <div className="csv-modal-footer"><a className="button button-primary" href={`${import.meta.env.BASE_URL}data/volunteer-experience.csv`} download><Download size={16} />{t.downloadCsv}</a><button className="button button-quiet" type="button" onClick={() => setCsvOpen(false)}>{t.closePreview}</button></div>
          </section>
        </div>}

        <section className="gallery-section" aria-labelledby="gallery-title">
          <div className="container">
            <div className="gallery-heading">
              <h2 id="gallery-title">{t.galleryTitle}</h2>
              <p>{t.galleryCaption}</p>
            </div>
            <div className="gallery-grid">
              {photoGallery.map((photo, index) => (
                <figure
                  className={`gallery-frame photo-frame ${photo.className}`}
                  key={photo.alt}
                  data-slot={`portrait-${index + 1}`}
                  data-alt={t[photo.alt]}
                >
                  <img
                    src={photo.src}
                    width={photo.width}
                    height={photo.height}
                    alt={t[photo.alt]}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-layout">
            <div className="contact-intro">
              <h2>{t.contactTitle}</h2>
              <p>{t.contactCopy}</p>
              <a className="button button-primary contact-cv" href={`${import.meta.env.BASE_URL}Mowafaq_Zain_Master_CV.pdf`} download>
                <span>{t.downloadCv}</span>
                <Download size={17} aria-hidden="true" />
              </a>
            </div>
            <dl className="contact-details">
              <div>
                <dt><Mail size={18} aria-hidden="true" />{t.emailLabel}</dt>
                <dd><a href="mailto:mowafagalmalek@gmail.com">mowafagalmalek@gmail.com</a></dd>
              </div>
              <div>
                <dt><Phone size={18} aria-hidden="true" />{t.phoneLabel}</dt>
                <dd>
                  <a href="tel:+249121712427">+249 121712427</a>
                  <a href="tel:+249922668484">+249 922668484</a>
                </dd>
              </div>
              <div>
                <dt><MapPin size={18} aria-hidden="true" />{t.placeLabel}</dt>
                <dd>{t.location}</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <a className="footer-name" href="#home">{t.fullName}</a>
          <p>{t.footerLine}</p>
          <a className="footer-top" href="#home"><span>{t.backToTop}</span></a>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
