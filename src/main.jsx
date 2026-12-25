import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Languages,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from "lucide-react";
import heroPortrait from "./assets/photo-1-59-18-PM-1.webp";
import portraitRed from "./assets/photo-1-59-18-PM-2.webp";
import portraitCutout from "./assets/photo-1-59-18-PM.webp";
import portraitFriends from "./assets/photo-1-59-19-PM-1.webp";
import portraitIndoor from "./assets/photo-1-59-19-PM.webp";
import landscapeSunset from "./assets/photo-1-59-20-PM-1.webp";
import landscapeEvening from "./assets/photo-1-59-20-PM.webp";
import "./style.css";

const content = {
  en: {
    nav: [
      "Home",
      "About",
      "Expertise",
      "Education",
      "Field exposure",
      "Volunteering",
      "Contact",
    ],
    fullName: "Mowafaq Zain Al-Abideen Abd Al-Rahman Al-Malik",
    role: "GEOLOGIST  /  FIELD OPERATIONS PROFESSIONAL",
    metaDescription:
      "Mowafaq Zain Al-Abideen Abd Al-Rahman Al-Malik — Geologist and field operations professional based in Omdurman, Sudan. Geological field exposure, practical skills, and humanitarian volunteering.",
    headline:
      "Geologist focused on field operations, geological exploration, and practical analysis.",
    introduction:
      "Geology graduate with field exposure in geological exploration, surveys, and sampling, complemented by humanitarian volunteering and field safety training.",
    location: "Omdurman, Sudan",
    viewCv: "View CV",
    contactMe: "Contact me",
    aboutTitle: "Geology begins in the field.",
    aboutCopy:
      "A geology graduate from Omdurman Islamic University with exposure to geological exploration, field surveys, sampling, and technical documentation. His field safety awareness is complemented by humanitarian volunteering with the Sudanese Red Crescent Society.",
    expertiseTitle: "Field skills, clearly stated.",
    skills: [
      {
        title: "Geological fieldwork",
        items: ["Drilling", "Sampling", "Stratigraphic description"],
      },
      { title: "GIS and software", items: ["ArcGIS", "Microsoft Office"] },
      {
        title: "Analysis and documentation",
        items: ["Data analysis", "Technical report writing", "Risk assessment"],
      },
      {
        title: "Field and humanitarian skills",
        items: [
          "First aid",
          "Home nursing",
          "Teamwork",
          "Communication",
          "Working under pressure",
        ],
      },
    ],
    educationTitle: "A foundation in geology.",
    degree: "Bachelor of Science in Geology",
    university: "Omdurman Islamic University",
    faculty: "Faculty of Science and Technology",
    graduation: "27 December 2021",
    fieldTitle: "Sabaloka field exposure.",
    fieldCopy:
      "Field exposure includes a field trip to the Sabaloka Volcanic Plateau.",
    landscapeCaption:
      "Landscape photographs supplied for this portfolio. Their locations are unconfirmed.",
    volunteeringTitle: "Service with the Red Crescent.",
    volunteerRole: "Field Volunteer",
    volunteerOrganization: "Sudanese Red Crescent Society, Al-Basa Unit",
    volunteerCopy:
      "Evacuation drills and community awareness; first aid and home nursing during field campaigns; and understanding the principles of the International Red Cross and Red Crescent Movement.",
    trainingTitle: "Training",
    courses: [
      "Training of Trainers (TOT)",
      "Field Evacuation Course",
      "First Aid and Home Nursing",
    ],
    courseProvider: "All listed training: Sudanese Red Crescent Society.",
    galleryTitle: "Personal photographs.",
    galleryCaption: "A few portraits and everyday moments.",
    contactTitle: "Start a professional conversation.",
    contactCopy:
      "For professional enquiries, contact Mowafaq by email or phone.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    placeLabel: "Location",
    downloadCv: "Download English CV",
    switchLanguage: "العربية",
    switchToEnglish: "Switch language to English",
    switchToArabic: "Switch language to Arabic",
    switchToLight: "Switch to light theme",
    switchToDark: "Switch to dark theme",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    navigationLabel: "Main navigation",
    skipToContent: "Skip to content",
    footerLine: "Geology, field operations, and community service.",
    backToTop: "Back to top",
    heroAlt:
      "Mowafaq standing outdoors beside a tree in traditional white clothing.",
    redPortraitAlt: "Mowafaq seated outdoors beneath a palm-thatched shelter.",
    cutoutPortraitAlt: "Portrait of Mowafaq in a light shirt.",
    friendsPortraitAlt: "Mowafaq with another person outdoors.",
    indoorPortraitAlt: "Mowafaq standing indoors.",
    sunsetAlt: "Sunset over layered, forested hills.",
    eveningAlt: "Evening sky over a distant city and dark hills.",
  },
  ar: {
    nav: [
      "الرئيسية",
      "نبذة عنه",
      "المهارات",
      "التعليم",
      "الخبرة الميدانية",
      "التطوع",
      "تواصل",
    ],
    fullName: "موفق زين العابدين عبد الرحمن الملك",
    role: "جيولوجي  /  متخصص في العمليات الميدانية",
    metaDescription:
      "موافق زين العابدين عبد الرحمن المالك، جيولوجي ومتخصص في العمليات الميدانية من أم درمان، السودان. خبرة ميدانية جيولوجية ومهارات عملية وتطوع إنساني.",
    headline:
      "جيولوجي يركز على العمليات الميدانية والاستكشاف الجيولوجي والتحليل العملي.",
    introduction:
      "خريج جيولوجيا لديه خبرة ميدانية في الاستكشاف الجيولوجي والمسح وأخذ العينات، إلى جانب التطوع الإنساني والتدريب على السلامة الميدانية.",
    location: "أم درمان، السودان",
    viewCv: "عرض السيرة الذاتية",
    contactMe: "تواصل معي",
    aboutTitle: "تبدأ الجيولوجيا من الميدان.",
    aboutCopy:
      "خريج جيولوجيا من جامعة أم درمان الإسلامية، لديه خبرة في الاستكشاف الجيولوجي والمسح الميداني وأخذ العينات والتوثيق الفني. ويكمل وعيه بالسلامة الميدانية تطوعه الإنساني مع جمعية الهلال الأحمر السوداني.",
    expertiseTitle: "مهارات ميدانية بوضوح.",
    skills: [
      {
        title: "العمل الجيولوجي الميداني",
        items: ["الحفر", "أخذ العينات", "الوصف الطباقي"],
      },
      {
        title: "نظم المعلومات والبرامج",
        items: ["ArcGIS", "Microsoft Office"],
      },
      {
        title: "التحليل والتوثيق",
        items: ["تحليل البيانات", "كتابة التقارير الفنية", "تقييم المخاطر"],
      },
      {
        title: "المهارات الميدانية والإنسانية",
        items: [
          "الإسعافات الأولية",
          "التمريض المنزلي",
          "العمل الجماعي",
          "التواصل",
          "العمل تحت الضغط",
        ],
      },
    ],
    educationTitle: "أساس علمي في الجيولوجيا.",
    degree: "بكالوريوس العلوم في الجيولوجيا",
    university: "جامعة أم درمان الإسلامية",
    faculty: "كلية العلوم والتقانة",
    graduation: "27 ديسمبر 2021",
    fieldTitle: "خبرة ميدانية في سبلوقة.",
    fieldCopy: "تشمل الخبرة الميدانية رحلة حقلية إلى هضبة سبلوقة البركانية.",
    landscapeCaption:
      "صور طبيعية مقدمة لهذا الملف المهني. لم يتم تأكيد مواقعها.",
    volunteeringTitle: "خدمة مجتمعية مع الهلال الأحمر.",
    volunteerRole: "متطوع ميداني",
    volunteerOrganization: "جمعية الهلال الأحمر السوداني، وحدة الباسا",
    volunteerCopy:
      "تمارين الإخلاء والتوعية المجتمعية؛ الإسعافات الأولية والتمريض المنزلي خلال الحملات الميدانية؛ والتعرف على مبادئ الحركة الدولية للصليب الأحمر والهلال الأحمر.",
    trainingTitle: "التدريب",
    courses: [
      "تدريب المدربين (TOT)",
      "دورة الإخلاء الميداني",
      "الإسعافات الأولية والتمريض المنزلي",
    ],
    courseProvider: "جميع الدورات المذكورة: جمعية الهلال الأحمر السوداني.",
    galleryTitle: "صور شخصية.",
    galleryCaption: "بعض الصور الشخصية واللحظات اليومية.",
    contactTitle: "للتواصل المهني.",
    contactCopy:
      "للاستفسارات المهنية، يمكن التواصل مع موفق عبر البريد الإلكتروني أو الهاتف.",
    emailLabel: "البريد الإلكتروني",
    phoneLabel: "الهاتف",
    placeLabel: "الموقع",
    downloadCv: "تحميل السيرة الذاتية بالإنجليزية",
    switchLanguage: "English",
    switchToEnglish: "التبديل إلى اللغة الإنجليزية",
    switchToArabic: "التبديل إلى اللغة العربية",
    switchToLight: "التبديل إلى المظهر الفاتح",
    switchToDark: "التبديل إلى المظهر الداكن",
    openMenu: "فتح قائمة التنقل",
    closeMenu: "إغلاق قائمة التنقل",
    navigationLabel: "التنقل الرئيسي",
    skipToContent: "تجاوز إلى المحتوى",
    footerLine: "الجيولوجيا والعمليات الميدانية وخدمة المجتمع.",
    backToTop: "العودة إلى الأعلى",
    heroAlt: "موافق واقف في الخارج بجانب شجرة ويرتدي الزي السوداني الأبيض.",
    redPortraitAlt: "موافق جالس في الخارج تحت مظلة من القش.",
    cutoutPortraitAlt: "صورة شخصية لموافق بقميص فاتح.",
    friendsPortraitAlt: "موافق مع شخص آخر في الخارج.",
    indoorPortraitAlt: "موفق واقف في الداخل.",
    sunsetAlt: "غروب الشمس فوق تلال خضراء متدرجة.",
    eveningAlt: "سماء المساء فوق مدينة بعيدة وتلال مظلمة.",
  },
};

const photoGallery = [
  {
    src: portraitRed,
    width: 1199,
    height: 1600,
    alt: "redPortraitAlt",
    className: "gallery-portrait",
  },
  {
    src: portraitFriends,
    width: 1600,
    height: 896,
    alt: "friendsPortraitAlt",
    className: "gallery-wide",
  },
  {
    src: portraitIndoor,
    width: 477,
    height: 718,
    alt: "indoorPortraitAlt",
    className: "gallery-portrait",
  },
  {
    src: portraitCutout,
    width: 863,
    height: 1152,
    alt: "cutoutPortraitAlt",
    className: "gallery-cutout",
  },
];

function App() {
  const [language, setLanguage] = useState(() => {
    const storedLanguage = window.localStorage.getItem("mowafaq-language");
    return storedLanguage === "ar" ? "ar" : "en";
  });
  const [theme, setTheme] = useState(() =>
    window.localStorage.getItem("mowafaq-theme") === "dark" ? "dark" : "light",
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const isArabic = language === "ar";
  const t = content[language];
  const navTargets = [
    "home",
    "about",
    "expertise",
    "education",
    "field-exposure",
    "volunteering",
    "contact",
  ];

  useEffect(() => {
    window.localStorage.setItem("mowafaq-language", language);
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    document.title = `${t.fullName} | ${isArabic ? "جيولوجي" : "Geologist"}`;
    const description = document.querySelector('meta[name="description"]');
    const socialDescription = document.querySelector(
      'meta[property="og:description"]',
    );
    if (description) description.setAttribute("content", t.metaDescription);
    if (socialDescription)
      socialDescription.setAttribute("content", t.metaDescription);
    const locale = document.querySelector('meta[property="og:locale"]');
    if (locale) locale.setAttribute("content", isArabic ? "ar_SD" : "en_US");
  }, [language, isArabic, t]);

  useEffect(() => {
    window.localStorage.setItem("mowafaq-theme", theme);
    document.documentElement.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor)
      themeColor.setAttribute(
        "content",
        theme === "dark" ? "#24211e" : "#eee4d2",
      );
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={`site-shell${isArabic ? " is-arabic" : ""}`}>
      <a className="skip-link" href="#main">
        {t.skipToContent}
      </a>
      <header className="site-header">
        <div className="header-inner container">
          <a
            className="wordmark"
            href="#home"
            aria-label={`${t.fullName} | ${t.nav[0]}`}
          >
            MZA<span>.</span>
          </a>
          <nav
            id="primary-navigation"
            className={`site-nav${menuOpen ? " is-open" : ""}`}
            aria-label={t.navigationLabel}
          >
            {t.nav.map((label, index) => (
              <a
                key={navTargets[index]}
                href={`#${navTargets[index]}`}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="control-button language-control"
              type="button"
              onClick={() => setLanguage(isArabic ? "en" : "ar")}
              aria-label={isArabic ? t.switchToEnglish : t.switchToArabic}
            >
              <Languages size={18} aria-hidden="true" />
              <span>{t.switchLanguage}</span>
            </button>
            <button
              className="control-button theme-control"
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={theme === "dark" ? t.switchToLight : t.switchToDark}
              aria-pressed={theme === "dark"}
            >
              {theme === "dark" ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </button>
            <a
              className="header-cv"
              href={`${import.meta.env.BASE_URL}Mowafaq_Zain_Master_CV.pdf`}
              target="_blank"
              rel="noreferrer"
            >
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
              {menuOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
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
              <a
                className="button button-primary"
                href={`${import.meta.env.BASE_URL}Mowafaq_Zain_Master_CV.pdf`}
                target="_blank"
                rel="noreferrer"
              >
                <span>{t.viewCv}</span>
                <Download size={17} aria-hidden="true" />
              </a>
              <a className="button button-quiet" href="#contact">
                <span>{t.contactMe}</span>
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>
            </div>
            <p className="hero-location">
              <MapPin size={17} aria-hidden="true" />
              <span>{t.location}</span>
            </p>
          </div>
          <figure
            className="hero-photo photo-frame"
            data-slot="hero"
            data-alt={t.heroAlt}
            aria-label={t.heroAlt}
          >
            <img
              src={heroPortrait}
              width="1196"
              height="1600"
              alt={t.heroAlt}
              fetchpriority="high"
              decoding="async"
            />
            <figcaption data-keep>{t.location}</figcaption>
          </figure>
        </section>

        <section className="about-section section-rule" id="about">
          <div className="container about-layout">
            <h2>{t.aboutTitle}</h2>
            <p>{t.aboutCopy}</p>
          </div>
        </section>

        <section className="expertise-section" id="expertise">
          <div className="container">
            <h2>{t.expertiseTitle}</h2>
            <div className="expertise-list">
              {t.skills.map((skill) => (
                <article className="expertise-row" key={skill.title}>
                  <h3>{skill.title}</h3>
                  <ul>
                    {skill.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="education-section section-rule" id="education">
          <div className="container education-layout">
            <h2>{t.educationTitle}</h2>
            <div className="education-detail">
              <p className="degree-title">{t.degree}</p>
              <p>{t.university}</p>
              <p>{t.faculty}</p>
              <p className="graduation-date">{t.graduation}</p>
            </div>
          </div>
        </section>

        <section className="field-section" id="field-exposure">
          <div className="container">
            <div className="field-heading">
              <h2>{t.fieldTitle}</h2>
              <p>{t.fieldCopy}</p>
            </div>
            <div className="landscape-pair" aria-label={t.landscapeCaption}>
              <figure
                className="landscape-frame photo-frame"
                data-slot="landscape-1"
                data-alt={t.sunsetAlt}
              >
                <img
                  src={landscapeSunset}
                  width="488"
                  height="409"
                  alt={t.sunsetAlt}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <figure
                className="landscape-frame photo-frame"
                data-slot="landscape-2"
                data-alt={t.eveningAlt}
              >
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
            <div className="service-heading">
              <h2>{t.volunteeringTitle}</h2>
              <p className="service-role">{t.volunteerRole}</p>
              <p>{t.volunteerOrganization}</p>
            </div>
            <div className="service-details">
              <p>{t.volunteerCopy}</p>
              <h3>{t.trainingTitle}</h3>
              <ul className="course-list">
                {t.courses.map((course) => (
                  <li key={course}>{course}</li>
                ))}
              </ul>
              <p className="course-provider">{t.courseProvider}</p>
            </div>
          </div>
        </section>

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
              <a
                className="button button-primary contact-cv"
                href={`${import.meta.env.BASE_URL}Mowafaq_Zain_Master_CV.pdf`}
                download
              >
                <span>{t.downloadCv}</span>
                <Download size={17} aria-hidden="true" />
              </a>
            </div>
            <dl className="contact-details">
              <div>
                <dt>
                  <Mail size={18} aria-hidden="true" />
                  {t.emailLabel}
                </dt>
                <dd>
                  <a href="mailto:mowafagalmalek@gmail.com">
                    mowafagalmalek@gmail.com
                  </a>
                </dd>
              </div>
              <div>
                <dt>
                  <Phone size={18} aria-hidden="true" />
                  {t.phoneLabel}
                </dt>
                <dd>
                  <a href="tel:+249121712427">+249 121712427</a>
                  <a href="tel:+249922668484">+249 922668484</a>
                </dd>
              </div>
              <div>
                <dt>
                  <MapPin size={18} aria-hidden="true" />
                  {t.placeLabel}
                </dt>
                <dd>{t.location}</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <a className="footer-name" href="#home">
            {t.fullName}
          </a>
          <p>{t.footerLine}</p>
          <a className="footer-top" href="#home">
            <span>{t.backToTop}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
