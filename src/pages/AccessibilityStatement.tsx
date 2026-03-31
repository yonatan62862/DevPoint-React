import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';

export default function AccessibilityStatement() {
  const { language } = useLanguage();

  return (
    <main className="pt-24 pb-16 min-h-screen bg-[var(--color-bg-primary)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {language === 'he' ? (
            <div className="prose prose-invert max-w-none" dir="rtl">
              <h1 className="text-3xl font-bold mb-6 text-[var(--color-accent)]">הצהרת נגישות</h1>
              <p className="mb-4">
                אנו ב-DevPoint רואים חשיבות רבה במתן שירות שוויוני לכלל הגולשים ובשיפור חווית הגלישה לבעלי מוגבלויות.
                אנו משקיעים משאבים רבים בהנגשת האתר על מנת לאפשר את חווית הגלישה הטובה ביותר לכלל האוכלוסייה.
              </p>
              
              <h2 className="text-xl font-semibold mt-8 mb-4">רמת הנגישות</h2>
              <p className="mb-4">
                אתר זה עומד בדרישות תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע"ג 2013.
                התאמות הנגישות בוצעו עפ"י המלצות התקן הישראלי (ת"י 5568) לנגישות תכנים באינטרנט ברמת AA ומסמך WCAG2.0 הבינלאומי.
              </p>

              <h2 className="text-xl font-semibold mt-8 mb-4">תיקונים והתאמות שבוצעו</h2>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li>האתר מותאם לדפדפנים הנפוצים ולשימוש בטלפון הסלולרי.</li>
                <li>האתר מספק מבנה סמנטי עבור טכנולוגיות מסייעות ותמיכה ב-ARMY.</li>
                <li>הניווט באתר פשוט וברור.</li>
                <li>התכנים באתר כתובים בשפה ברורה וקריאה.</li>
                <li>לכל התמונות באתר יש טקסט אלטרנטיבי (alt).</li>
                <li>האתר מאפשר שינוי גודל הגופן על ידי שימוש במקש Ctrl וגלגלת העכבר או סרגל הנגישות.</li>
                <li>האתר כולל סרגל נגישות המאפשר התאמות נוספות כגון ניגודיות, הדגשת קישורים ועוד.</li>
              </ul>

              <h2 className="text-xl font-semibold mt-8 mb-4">סייגים לנגישות</h2>
              <p className="mb-4">
                למרות מאמצנו להנגיש את כלל דפי האתר, ייתכן ויתגלו חלקים שטרם הונגשו.
                אנו ממשיכים במאמצים לשפר את נגישות האתר כחלק ממחויבותנו לאפשר שימוש בו עבור כלל האוכלוסייה, כולל אנשים עם מוגבלויות.
              </p>

              <h2 className="text-xl font-semibold mt-8 mb-4">דרכי פנייה לבקשות והצעות שיפור בנושא נגישות</h2>
              <p className="mb-4">
                אם נתקלתם בבעיה או שיש לכם הערה או שאלה, נשמח אם תפנו אלינו:
              </p>
              <ul className="list-none space-y-2 mb-4">
                <li><strong>שם רכז הנגישות:</strong> דוד</li>
                <li><strong>טלפון:</strong> 052-425-6976</li>
                <li><strong>דואר אלקטרוני:</strong> davidhaiasor@gmail.com</li>
              </ul>
              <p className="text-sm text-gray-500 mt-8">תאריך עדכון ההצהרה: {new Date().toLocaleDateString('he-IL')}</p>
            </div>
          ) : (
            <div className="prose prose-invert max-w-none" dir="ltr">
              <h1 className="text-3xl font-bold mb-6 text-[var(--color-accent)]">Accessibility Statement</h1>
              <p className="mb-4">
                At DevPoint, we see great importance in providing equal service to all users and improving the browsing experience for people with disabilities.
                We invest significant resources in making the website accessible to enable the best browsing experience for the entire population.
              </p>
              
              <h2 className="text-xl font-semibold mt-8 mb-4">Accessibility Level</h2>
              <p className="mb-4">
                This website meets the requirements of the Equal Rights for Persons with Disabilities (Service Accessibility Adjustments) Regulations, 2013.
                The accessibility adjustments were made according to the recommendations of the Israeli Standard (IS 5568) for web content accessibility at level AA and the international WCAG2.0 document.
              </p>

              <h2 className="text-xl font-semibold mt-8 mb-4">Fixes and Adjustments Made</h2>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li>The site is adapted to common browsers and mobile phone use.</li>
                <li>The site provides semantic structure for assistive technologies and ARIA support.</li>
                <li>Navigation on the site is simple and clear.</li>
                <li>The content on the site is written in clear and readable language.</li>
                <li>All images on the site have alternative text (alt).</li>
                <li>The site allows font resizing using the Ctrl key and mouse wheel or the accessibility toolbar.</li>
                <li>The site includes an accessibility toolbar allowing further adjustments such as contrast, link highlighting, and more.</li>
              </ul>

              <h2 className="text-xl font-semibold mt-8 mb-4">Accessibility Exceptions</h2>
              <p className="mb-4">
                Despite our efforts to make all site pages accessible, some parts may not yet be accessible.
                We continue our efforts to improve the site's accessibility as part of our commitment to enable its use for the entire population, including people with disabilities.
              </p>

              <h2 className="text-xl font-semibold mt-8 mb-4">Contact for Requests and Suggestions</h2>
              <p className="mb-4">
                If you encountered a problem or have a comment or question, we would be happy to hear from you:
              </p>
              <ul className="list-none space-y-2 mb-4">
                <li><strong>Accessibility Coordinator:</strong> David</li>
                <li><strong>Phone:</strong> 052-425-6976</li>
                <li><strong>Email:</strong> davidhaiasor@gmail.com</li>
              </ul>
              <p className="text-sm text-gray-500 mt-8">Statement Update Date: {new Date().toLocaleDateString('en-US')}</p>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
