import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';

export default function PrivacyPolicy() {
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
              <h1 className="text-3xl font-bold mb-6 text-[var(--color-accent)]">מדיניות פרטיות</h1>
              <p className="mb-4">
                אנו ב-DevPoint מכבדים את פרטיות המשתמשים באתר שלנו. מטרת מדיניות זו היא להסביר מהם נוהגי החברה ביחס לפרטיות המשתמשים באתר, וכיצד אנו משתמשים במידע הנמסר לנו על ידי המשתמשים או נאסף על ידינו בעת השימוש באתר.
              </p>
              
              <h2 className="text-xl font-semibold mt-8 mb-4">איסוף מידע</h2>
              <p className="mb-4">
                בעת השימוש באתר, אנו עשויים לאסוף מידע אודותיך. חלק מהמידע מזהה אותך באופן אישי, כלומר בשמך ובכתובתך, מוצרים ושירותים שרכשת, אמצעי התשלום ששימשו אותך, וכיו"ב. זהו המידע שאתה מוסר ביודעין, לדוגמה בעת רישום לשירותים באתר או פנייה דרך טופס צור קשר.
              </p>

              <h2 className="text-xl font-semibold mt-8 mb-4">מאגר מידע</h2>
              <p className="mb-4">
                המידע שנאסף יישמר במאגרי המידע של החברה ובאחריותה.
              </p>

              <h2 className="text-xl font-semibold mt-8 mb-4">השימוש במידע</h2>
              <p className="mb-4">
                השימוש במידע שנאסף ייעשה רק על פי מדיניות פרטיות זו או על פי הוראות כל דין, על מנת:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li>לאפשר להשתמש בשירותים שונים באתר.</li>
                <li>לשפר ולהעשיר את השירותים והתכנים המוצעים באתר.</li>
                <li>לשנות או לבטל שירותים ותכנים קיימים.</li>
                <li>לצורך רכישת מוצרים ושירותים באתר - לרבות פרסום מידע ותכנים.</li>
                <li>כדי להתאים את המודעות שיוצגו בעת הביקור באתר לתחומי ההתעניינות שלך.</li>
              </ul>

              <h2 className="text-xl font-semibold mt-8 mb-4">דיוור ישיר אלקטרוני</h2>
              <p className="mb-4">
                החברה מעוניינת לשלוח אליך מדי פעם בדואר אלקטרוני מידע בדבר שירותיה וכן מידע שיווקי ופרסומי. מידע כזה ישוגר אליך רק אם נתת הסכמה מפורשת לכך, ובכל עת תוכל לבטל את הסכמתך ולחדול מקבלתו.
              </p>

              <h2 className="text-xl font-semibold mt-8 mb-4">מסירת מידע לצד שלישי</h2>
              <p className="mb-4">
                החברה לא תעביר לצדדים שלישיים את פרטיך האישיים והמידע שנאסף על פעילותך באתר, אלא במקרים המפורטים להלן:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li>במקרה של מחלוקת משפטית בינך לבין החברה שתחייב חשיפת פרטיך.</li>
                <li>אם תבצע באתר פעולות שבניגוד לדין.</li>
                <li>אם יתקבל צו שיפוטי המורה למסור את פרטיך או המידע אודותיך לצד שלישי.</li>
              </ul>

              <h2 className="text-xl font-semibold mt-8 mb-4">עוגיות (Cookies)</h2>
              <p className="mb-4">
                אתר זה משתמש ב"עוגיות" (Cookies) לצורך תפעולו השוטף והתקין, ובכלל זה כדי לאסוף נתונים סטטיסטיים אודות השימוש באתר, לאימות פרטים, כדי להתאים את האתר להעדפותיך האישיות ולצורכי אבטחת מידע.
              </p>

              <h2 className="text-xl font-semibold mt-8 mb-4">שינויים במדיניות הפרטיות</h2>
              <p className="mb-4">
                בכל מקרה בו יבוצעו במדיניות זו שינויים מהותיים בהוראות שעניינן השימוש במידע אישי שמסרת, תפורסם על כך הודעה בעמוד הבית של האתר.
              </p>
            </div>
          ) : (
            <div className="prose prose-invert max-w-none" dir="ltr">
              <h1 className="text-3xl font-bold mb-6 text-[var(--color-accent)]">Privacy Policy</h1>
              <p className="mb-4">
                At DevPoint, we respect the privacy of our website users. The purpose of this policy is to explain the company's practices regarding user privacy on the site, and how we use the information provided to us by users or collected by us during the use of the site.
              </p>
              
              <h2 className="text-xl font-semibold mt-8 mb-4">Information Collection</h2>
              <p className="mb-4">
                When using the site, we may collect information about you. Some of the information identifies you personally, i.e., by your name and address, products and services you purchased, means of payment used by you, etc. This is the information you knowingly provide, for example when registering for services on the site or contacting us via the contact form.
              </p>

              <h2 className="text-xl font-semibold mt-8 mb-4">Database</h2>
              <p className="mb-4">
                The collected information will be stored in the company's databases and under its responsibility.
              </p>

              <h2 className="text-xl font-semibold mt-8 mb-4">Use of Information</h2>
              <p className="mb-4">
                The use of collected information will be done only according to this privacy policy or according to the provisions of any law, in order to:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li>Enable the use of various services on the site.</li>
                <li>Improve and enrich the services and content offered on the site.</li>
                <li>Change or cancel existing services and content.</li>
                <li>For the purpose of purchasing products and services on the site - including publishing information and content.</li>
                <li>To adapt the ads displayed when visiting the site to your areas of interest.</li>
              </ul>

              <h2 className="text-xl font-semibold mt-8 mb-4">Direct Electronic Mailing</h2>
              <p className="mb-4">
                The company wishes to send you occasionally by email information regarding its services as well as marketing and advertising information. Such information will be sent to you only if you have given explicit consent to this, and at any time you can withdraw your consent and cease receiving it.
              </p>

              <h2 className="text-xl font-semibold mt-8 mb-4">Providing Information to Third Parties</h2>
              <p className="mb-4">
                The company will not transfer your personal details and the information collected about your activity on the site to third parties, except in the cases detailed below:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li>In case of a legal dispute between you and the company that will require revealing your details.</li>
                <li>If you perform actions on the site that are contrary to the law.</li>
                <li>If a judicial order is received instructing to deliver your details or information about you to a third party.</li>
              </ul>

              <h2 className="text-xl font-semibold mt-8 mb-4">Cookies</h2>
              <p className="mb-4">
                This site uses "Cookies" for its ongoing and proper operation, including to collect statistical data about the use of the site, to verify details, to adapt the site to your personal preferences and for information security needs.
              </p>

              <h2 className="text-xl font-semibold mt-8 mb-4">Changes to Privacy Policy</h2>
              <p className="mb-4">
                In any case where substantial changes are made to this policy in provisions concerning the use of personal information you provided, a notice will be published on the site's homepage.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
