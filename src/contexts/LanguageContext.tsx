/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ur';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
    en: {
        'nav.home': 'Home',
        'nav.howItWorks': 'How it Works',
        'nav.successStories': 'Success Stories',
        'nav.castingCalls': 'Casting Calls',
        'nav.talent': 'Talent',
        'nav.locations': 'Locations',
        'nav.dashboard': 'Dashboard',
        'nav.profile': 'Profile',
        'nav.contact': 'Contact',
        'nav.signIn': 'Sign In',
        'hero.tagline': 'Amplifying voices. Connecting talent. Producing dreams.',
        'hero.title': 'The Stage is Yours.',
        'hero.subtitle': 'Sungat connects underrepresented artists with visionary producers in Pakistan’s first digital ecosystem for the creative arts.',
        'hero.cta.findTalent': 'Find Talent',
        'hero.cta.listProfile': 'List Your Profile',
    },
    ur: {
        'nav.home': 'ہوم',
        'nav.howItWorks': 'طریقہ کار',
        'nav.successStories': 'کامیابی کی کہانیاں',
        'nav.castingCalls': 'کاسٹنگ کالز',
        'nav.talent': 'فنکار',
        'nav.locations': 'مقامات',
        'nav.dashboard': 'ڈیش بورڈ',
        'nav.profile': 'پروفائل',
        'nav.contact': 'رابطہ',
        'nav.signIn': 'سائن ان',
        'hero.tagline': 'آوازوں کو فروغ دینا۔ ٹیلنٹ کو جوڑنا۔ خوابوں کی تکمیل۔',
        'hero.title': 'یہ اسٹیج آپ کا ہے۔',
        'hero.subtitle': 'سنگت پاکستان کا پہلا ڈیجیٹل ایکو سسٹم ہے جو فنکاروں کو ویژنری پروڈیوسرز سے جوڑتا ہے۔',
        'hero.cta.findTalent': 'فنکار تلاش کریں',
        'hero.cta.listProfile': 'پروفائل بنائیں',
    }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>('en');

    const t = (key: string) => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
