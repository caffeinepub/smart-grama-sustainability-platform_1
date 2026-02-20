import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'te';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    platformName: 'Smart Grama Platform',
    platformTagline: 'Digitally Connecting Citizens & Panchayat',
    home: 'Home',
    reportIssue: 'Report Issue',
    tree: 'Tree Plantation',
    water: 'Rainwater Harvesting',
    solar: 'Solar Scheme',
    myRequests: 'My Requests',
    adminDashboard: 'Admin Dashboard',
    login: 'Login',
    logout: 'Logout',
    loggingIn: 'Logging in...',
  },
  te: {
    platformName: 'స్మార్ట్ గ్రామ ప్లాట్‌ఫారమ్',
    platformTagline: 'పౌరులు & పంచాయతీని డిజిటల్‌గా కనెక్ట్ చేయడం',
    home: 'హోమ్',
    reportIssue: 'సమస్యను నివేదించండి',
    tree: 'చెట్ల పెంపకం',
    water: 'వర్షపు నీటి సేకరణ',
    solar: 'సౌర పథకం',
    myRequests: 'నా అభ్యర్థనలు',
    adminDashboard: 'అడ్మిన్ డాష్‌బోర్డ్',
    login: 'లాగిన్',
    logout: 'లాగౌట్',
    loggingIn: 'లాగిన్ అవుతోంది...',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'te' : 'en'));
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
