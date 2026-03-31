import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Language = 'he' | 'en';

interface Translations {
  [key: string]: {
    he: string;
    en: string;
  };
}

const translations: Translations = {
  // Navbar
  'nav.services': { he: 'שירותים', en: 'Services' },
  'nav.work': { he: 'עבודות', en: 'Work' },
  'nav.about': { he: 'אודות', en: 'About' },
  'nav.tech': { he: 'טכנולוגיות', en: 'Technologies' },
  'nav.contact': { he: 'צור קשר', en: 'Contact' },
  'nav.home': { he: 'דף הבית', en: 'Home' },
  'nav.letsTalk': { he: 'בוא נדבר', en: "Let's Talk" },
  'nav.getInTouch': { he: 'צור קשר', en: 'Get in Touch' },
  'nav.aria.switchToEn': { he: 'עבור לאנגלית', en: 'Switch to English' },
  'nav.aria.switchToHe': { he: 'עבור לעברית', en: 'Switch to Hebrew' },
  'nav.aria.openMenu': { he: 'פתח תפריט', en: 'Open menu' },
  'nav.aria.closeMenu': { he: 'סגור תפריט', en: 'Close menu' },
  'skipLink': { he: 'דלג לתוכן הראשי', en: 'Skip to main content' },

  // Hero
  'hero.title1': { he: 'יוצרים עתיד', en: 'Crafting Future' },
  'hero.title2': { he: 'דיגיטלי', en: 'Digital' },
  'hero.subtitle': { he: 'אנחנו ב-DevPoint מתמחים בבניית אתרי וורדפרס ומוצרים דיגיטליים יוצאי דופן עם קוד נקי ועיצוב מוקפד.', en: "At DevPoint, we specialize in building exceptional WordPress sites and digital products with clean code and thoughtful design." },
  'hero.viewProjects': { he: 'צפה בפרויקטים', en: 'View Projects' },
  'hero.contactMe': { he: 'צור קשר', en: 'Contact Us' },
  'hero.whatsapp': { he: 'וואטסאפ', en: 'WhatsApp' },
  'hero.whatsappDefaultMessage': { he: 'היי, אני מעוניין/ת במידע נוסף על השירותים שלכם', en: 'Hi, I\'m interested in more information about your services' },
  'hero.clients': { he: 'הלקוחות שלנו', en: 'Trusted by' },

  // About
  'about.title': { he: 'מי אנחנו', en: 'Who We Are' },
  'about.subtitle': { he: 'צוות של מומחים דיגיטליים עם תשוקה ליצירת חוויות משתמש יוצאות דופן.', en: 'A team of digital experts passionate about creating exceptional user experiences.' },
  'about.p1': { he: 'ב-DevPoint, אנחנו מאמינים שכל עסק ראוי לנוכחות דיגיטלית שמייצגת אותו בכבוד. אנחנו משלבים טכנולוגיה מתקדמת עם עיצוב מוקפד כדי לבנות אתרים ומוצרים שעובדים בשבילך.', en: 'At DevPoint, we believe every business deserves a digital presence that represents them with dignity. We combine advanced technology with meticulous design to build websites and products that work for you.' },
  'about.p2': { he: 'הצוות שלנו מורכב ממפתחים, מעצבים ואנשי שיווק שעובדים יחד כדי להפוך את החזון שלך למציאות. אנחנו מתמחים בפתרונות מותאמים אישית, החל מאתרי תדמית ועד למערכות מורכבות.', en: 'Our team consists of developers, designers, and marketers working together to turn your vision into reality. We specialize in custom solutions, from landing pages to complex systems.' },
  'about.stat1': { he: 'שנות ניסיון', en: 'Years Experience' },
  'about.stat2': { he: 'פרויקטים שהושלמו', en: 'Projects Completed' },
  'about.stat3': { he: 'לקוחות מרוצים', en: 'Happy Clients' },

  // Tech Stack
  'tech.title': { he: 'הטכנולוגיות שלנו', en: 'Our Technologies' },
  'tech.subtitle': { he: 'ארגז הכלים שאיתו אנחנו בונים מוצרים מנצחים', en: 'The toolkit we use to build winning products' },
  'tech.frontend': { he: 'צד לקוח', en: 'Frontend' },
  'tech.backend': { he: 'צד שרת', en: 'Backend' },
  'tech.mobile': { he: 'מובייל', en: 'Mobile' },
  'tech.devops': { he: 'DevOps & ענן', en: 'DevOps & Cloud' },

  // Services
  'services.title': { he: 'שירותים', en: 'Services' },
  'services.subtitle': { he: 'פתרונות טכניים מקיפים המותאמים לצרכי העסק שלך', en: 'Comprehensive technical solutions tailored to your business needs' },
  'services.webDev': { he: 'פיתוח אתרים', en: 'Web Development' },
  'services.webDevDesc': { he: 'אתרים מהירים הבנויים עם טכנולוגיות מודרניות כמו React, Next.js ו-WordPress. מותאמים לקידום ומובייל.', en: 'High-performance websites built with modern frameworks like React, Next.js, and WordPress. SEO-optimized and responsive.' },
  'services.appDev': { he: 'פיתוח אפליקציות', en: 'App Development' },
  'services.appDevDesc': { he: 'אפליקציות נייטיב וקרוס-פלטפורם המספקות חווית משתמש חלקה ב-iOS ואנדרואיד.', en: 'Native and cross-platform mobile applications that provide seamless user experiences on iOS and Android.' },
  'services.uiux': { he: 'עיצוב UI/UX', en: 'UI/UX Design' },
  'services.uiuxDesc': { he: 'עיצוב ממוקד משתמש המאזן אסתטיקה עם פונקציונליות. אפיון, עיצוב ומודלים.', en: 'User-centric design that balances aesthetics with functionality. Wireframing, prototyping, and high-fidelity mockups.' },
  'services.backend': { he: 'מערכות צד שרת', en: 'Backend Systems' },
  'services.backendDesc': { he: 'ארכיטקטורת שרת סקיילבילית, עיצוב API וניהול מסדי נתונים לאפליקציות חזקות.', en: 'Scalable server-side architecture, API design, and database management for robust applications.' },
  'services.devops': { he: 'DevOps וענן', en: 'DevOps & Cloud' },
  'services.devopsDesc': { he: 'תהליכי CI/CD, הקמת תשתיות ענן ותהליכי פריסה אוטומטיים.', en: 'CI/CD pipelines, cloud infrastructure setup, and automated deployment workflows.' },
  'services.consulting': { he: 'ייעוץ טכני', en: 'Technical Consulting' },
  'services.consultingDesc': { he: 'ייעוץ מומחה בבחירת טכנולוגיות, תכנון ארכיטקטורה וביקורת קוד.', en: 'Expert advice on technology stack selection, architecture planning, and code audits.' },

  // Projects
  'projects.title': { he: 'עבודות נבחרות', en: 'Selected Work' },
  'projects.subtitle': { he: 'פרויקטים וניסויים אחרונים', en: 'Recent projects and experiments' },
  'projects.viewAll': { he: 'כל הפרויקטים', en: 'View All Projects' },
  'projects.allProjects': { he: 'כל הפרויקטים', en: 'All Projects' },
  'projects.p1.title': { he: 'ETL – מעבדת מחשבים וחנות אונליין', en: 'ETL – Computer Lab & Online Store' },
  'projects.p1.cat': { he: 'אתר תדמית + חנות', en: 'Corporate + E‑commerce' },
  'projects.p1.desc': { he: 'אתר לאתר תיקון מחשבים ניידים ומכירת ציוד היקפי – מותאם מובייל, ניווט ברור וחנות אונליין.', en: 'Website for a laptop repair lab and hardware store — mobile-friendly, clear navigation, and online shop.' },
  'projects.p2.title': { he: 'דקל טורס', en: 'Dekel Tours' },
  'projects.p2.cat': { he: 'אתר תיירות', en: 'Travel & Tours' },
  'projects.p2.desc': { he: 'אתר לחברת טיולים וארגון סיורים – הצגת טיולים, הרשמה ויצירת קשר בצורה נוחה וברורה.', en: 'Tour company website — presenting trips, registration, and contact in a clear, user-friendly way.' },
  'projects.p3.title': { he: 'פלסגד – פתרונות אריזה', en: 'Plasgad – Packaging Solutions' },
  'projects.p3.cat': { he: 'אתר תאגידי', en: 'Corporate Website' },
  'projects.p3.desc': { he: 'אתר לחברת אריזה ומוצרי פלסטיק – קטלוג מוצרים, מידע על החברה ותמיכה רב-לשונית.', en: 'Website for plastic packaging and storage solutions — product catalogue, company info, and multilingual support.' },
  'projects.aria.viewProject': { he: 'צפה בפרויקט', en: 'View project' },
  'projects.aria.viewGithub': { he: 'צפה בגיטהאב', en: 'View on GitHub' },
  'projects.p4.title': { he: 'מתנות פטל', en: 'Fattal Gifts' },
  'projects.p4.cat': { he: 'חנות מתנות אונליין', en: 'Online Gift Store' },
  'projects.p4.desc': { he: 'חנות מתנות אונליין – עיצוב חם ומזמין, קטלוג מוצרים וקנייה נוחה.', en: 'Online gift store — warm, inviting design, product catalogue, and smooth shopping experience.' },

  // Contact
  'contact.title': { he: 'בוא נדבר', en: "Let's Talk" },
  'contact.subtitle': { he: 'יש לך פרויקט בראש? אני פנוי כרגע לעבודות פרילאנס ופתוח להזדמנויות חדשות.', en: "Have a project in mind? I'm currently available for freelance work and open to new opportunities." },
  'contact.email': { he: 'אימייל', en: 'Email' },
  'contact.phone': { he: 'טלפון', en: 'Phone' },
  'contact.location': { he: 'מיקום', en: 'Location' },
  'contact.locationVal': { he: 'תל אביב, ישראל', en: 'Tel Aviv, Israel' },
  'contact.form.name': { he: 'שם', en: 'Name' },
  'contact.form.email': { he: 'אימייל', en: 'Email' },
  'contact.form.subject': { he: 'נושא', en: 'Subject' },
  'contact.form.message': { he: 'הודעה', en: 'Message' },
  'contact.form.send': { he: 'שלח הודעה', en: 'Send Message' },
  'contact.form.sending': { he: 'שולח...', en: 'Sending...' },
  'contact.form.success': { he: 'ההודעה נשלחה בהצלחה! נחזור אליך בהקדם.', en: 'Message sent successfully! We\'ll get back to you soon.' },
  'contact.form.error': { he: 'שליחה נכשלה. נסה שוב או צור קשר בדוא"ל.', en: 'Something went wrong. Please try again or email us directly.' },
  'contact.form.placeholder.name': { he: 'ישראל ישראלי', en: 'John Doe' },
  'contact.form.placeholder.message': { he: 'ספר לי על הפרויקט שלך...', en: 'Tell me about your project...' },
  'contact.form.opt.new_site': { he: 'בניית אתר חדש', en: 'New Website' },
  'contact.form.opt.redesign': { he: 'שדרוג ועיצוב מחדש', en: 'Website Redesign' },
  'contact.form.opt.wordpress': { he: 'אתר וורדפרס', en: 'WordPress Site' },
  'contact.form.opt.maintenance': { he: 'תחזוקה ואבטחה', en: 'Maintenance & Support' },
  'contact.form.opt.other': { he: 'אחר', en: 'Other' },

  // Footer
  'footer.rights': { he: 'כל הזכויות שמורות.', en: 'All Rights Reserved.' },
  'footer.accessibility': { he: 'הצהרת נגישות', en: 'Accessibility Statement' },
  'footer.privacy': { he: 'מדיניות פרטיות', en: 'Privacy Policy' },
  'footer.cookies': { he: 'מדיניות עוגיות', en: 'Cookie Policy' },

  // Chat
  'chat.title': { he: 'עוזר אישי AI', en: 'DevBot AI' },
  'chat.welcome': { he: 'היי! אני הבוט של דב-פוליו. איך אני יכול לעזור לך עם הפרויקט הבא שלך?', en: "Hi there! I'm DevBot. How can I help you with your next project?" },
  'chat.input': { he: 'שאל על השירותים...', en: 'Ask about services...' },
  'chat.thinking': { he: 'חושב...', en: 'Thinking...' },
  'chat.error': { he: 'שגיאה: החיבור נותק. אנא נסה שנית.', en: 'Error: Connection interrupted. Please try again.' },

  // Cookies
  'cookies.message': { he: 'אנחנו משתמשים בעוגיות כדי לשפר את החוויה שלך באתר.', en: 'We use cookies to enhance your experience on our website.' },
  'cookies.accept': { he: 'אני מסכים', en: 'I Accept' },
  'cookies.decline': { he: 'לא תודה', en: 'No Thanks' },

  // Accessibility
  'a11y.title': { he: 'נגישות', en: 'Accessibility' },
  'a11y.increaseText': { he: 'הגדל טקסט', en: 'Increase Text' },
  'a11y.decreaseText': { he: 'הקטן טקסט', en: 'Decrease Text' },
  'a11y.grayscale': { he: 'גווני אפור', en: 'Grayscale' },
  'a11y.highContrast': { he: 'ניגודיות גבוהה', en: 'High Contrast' },
  'a11y.underlineLinks': { he: 'הדגשת קישורים', en: 'Underline Links' },
  'a11y.readableFont': { he: 'גופן קריא', en: 'Readable Font' },
  'a11y.reset': { he: 'אפס הגדרות', en: 'Reset Settings' },
  'a11y.close': { he: 'סגור תפריט נגישות', en: 'Close accessibility menu' },
  'footer.aria.github': { he: 'גיטהאב', en: 'GitHub' },
  'footer.aria.twitter': { he: 'טוויטר', en: 'Twitter' },
  'footer.aria.linkedin': { he: 'לינקדאין', en: 'LinkedIn' },
  'footer.aria.instagram': { he: 'אינסטגרם', en: 'Instagram' },
  'cookies.close': { he: 'סגור הודעת עוגיות', en: 'Close cookie notice' },

  // Promo
  'promo.title': { he: 'זכית ב-1,000 ₪ הנחה לבניית אתר!', en: "You've Won a 1,000 NIS Discount for a New Website!" },
  'promo.subtitle': { he: 'אתר מקצועי, מעוצב וממיר - באוויר תוך 3 ימי עסקים בלבד.', en: 'Professional, high-converting website - live in just 3 business days.' },
  'promo.urgency': { he: 'המבצע מסתיים בעוד:', en: 'Offer ends in:' },
  'promo.form.name': { he: 'שם מלא', en: 'Full Name' },
  'promo.form.phone': { he: 'מספר טלפון', en: 'Phone Number' },
  'promo.form.email': { he: 'אימייל', en: 'Email' },
  'promo.form.submit': { he: 'קבל את ההטבה עכשיו', en: 'Claim Your Discount Now' },
  'promo.form.sending': { he: 'שולח...', en: 'Sending...' },
  'promo.success.title': { he: 'הפרטים התקבלו בהצלחה!', en: 'Details received successfully!' },
  'promo.success.subtitle': { he: 'נחזור אליך בהקדם האפשרי למימוש ההטבה.', en: 'We will get back to you shortly to claim your discount.' },
  'promo.benefits.1': { he: 'עיצוב מותאם אישית', en: 'Custom Design' },
  'promo.benefits.2': { he: 'מותאם למובייל', en: 'Mobile Responsive' },
  'promo.benefits.3': { he: 'אופטימיזציה לגוגל', en: 'SEO Optimized' },
  'promo.benefits.4': { he: 'תמיכה טכנית', en: 'Technical Support' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'rtl' | 'ltr';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('he');

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  const dir = language === 'he' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
  }, [dir, language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
