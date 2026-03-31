import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';

export default function CookiePolicy() {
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
              <h1 className="text-3xl font-bold mb-6 text-[var(--color-accent)]">מדיניות עוגיות (Cookies)</h1>
              <p className="mb-4">
                אתר זה משתמש בעוגיות (Cookies) כדי לשפר את חווית הגלישה שלך, לנתח את התנועה באתר ולהתאים אישית תוכן ופרסומות.
              </p>
              
              <h2 className="text-xl font-semibold mt-8 mb-4">מהן עוגיות?</h2>
              <p className="mb-4">
                עוגיות הן קבצי טקסט קטנים המאוחסנים על המחשב או המכשיר הנייד שלך כאשר אתה מבקר באתר אינטרנט. הן משמשות באופן נרחב כדי לגרום לאתרים לעבוד, או לעבוד בצורה יעילה יותר, וכן כדי לספק מידע לבעלי האתר.
              </p>

              <h2 className="text-xl font-semibold mt-8 mb-4">כיצד אנו משתמשים בעוגיות?</h2>
              <p className="mb-4">
                אנו משתמשים בעוגיות למטרות הבאות:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li><strong>עוגיות חיוניות:</strong> עוגיות אלו הכרחיות לתפקוד התקין של האתר. הן מאפשרות לך לנווט באתר ולהשתמש בתכונותיו.</li>
                <li><strong>עוגיות ביצועים:</strong> עוגיות אלו אוספות מידע על אופן השימוש של המבקרים באתר, למשל אילו דפים הם הנצפים ביותר. מידע זה משמש לשיפור אופן פעולת האתר.</li>
                <li><strong>עוגיות פונקציונליות:</strong> עוגיות אלו מאפשרות לאתר לזכור בחירות שביצעת (כגון שם המשתמש, השפה או האזור שלך) ולספק תכונות משופרות ומותאמות אישית.</li>
              </ul>

              <h2 className="text-xl font-semibold mt-8 mb-4">ניהול עוגיות</h2>
              <p className="mb-4">
                רוב הדפדפנים מאפשרים לך לשלוט בעוגיות דרך הגדרות הדפדפן. עם זאת, אם תבחר לחסום עוגיות, ייתכן שחלקים מסוימים באתר לא יפעלו כראוי.
              </p>
              <p className="mb-4">
                למידע נוסף על ניהול עוגיות, ניתן לבקר באתר <a href="https://www.aboutcookies.org" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent)] hover:underline">www.aboutcookies.org</a>.
              </p>
            </div>
          ) : (
            <div className="prose prose-invert max-w-none" dir="ltr">
              <h1 className="text-3xl font-bold mb-6 text-[var(--color-accent)]">Cookie Policy</h1>
              <p className="mb-4">
                This website uses cookies to improve your browsing experience, analyze site traffic, and personalize content and ads.
              </p>
              
              <h2 className="text-xl font-semibold mt-8 mb-4">What are Cookies?</h2>
              <p className="mb-4">
                Cookies are small text files stored on your computer or mobile device when you visit a website. They are widely used to make websites work, or work more efficiently, as well as to provide information to the owners of the site.
              </p>

              <h2 className="text-xl font-semibold mt-8 mb-4">How We Use Cookies?</h2>
              <p className="mb-4">
                We use cookies for the following purposes:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li><strong>Essential Cookies:</strong> These cookies are necessary for the proper functioning of the website. They enable you to navigate the site and use its features.</li>
                <li><strong>Performance Cookies:</strong> These cookies collect information about how visitors use the website, for example which pages are visited most often. This information is used to improve how the website works.</li>
                <li><strong>Functional Cookies:</strong> These cookies allow the website to remember choices you make (such as your user name, language or the region you are in) and provide enhanced, more personal features.</li>
              </ul>

              <h2 className="text-xl font-semibold mt-8 mb-4">Managing Cookies</h2>
              <p className="mb-4">
                Most browsers allow you to control cookies through their settings preferences. However, if you choose to block cookies, some parts of the site may not function properly.
              </p>
              <p className="mb-4">
                For more information on managing cookies, you can visit <a href="https://www.aboutcookies.org" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent)] hover:underline">www.aboutcookies.org</a>.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
