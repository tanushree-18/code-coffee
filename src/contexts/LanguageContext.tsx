import React, { createContext, useContext, useState, useEffect } from 'react';

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  translate: (text: string) => Promise<string>;
  isTranslating: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<string>('en');
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationCache, setTranslationCache] = useState<Record<string, string>>({});

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
      setLanguageState(savedLanguage);
    }
  }, []);

  const setLanguage = (lang: string) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const translate = async (text: string): Promise<string> => {
    if (language === 'en' || !text.trim()) return text;

    const cacheKey = `${text}_${language}`;
    if (translationCache[cacheKey]) {
      return translationCache[cacheKey];
    }

    setIsTranslating(true);
    
    try {
      // Mock translation - in a real app, you'd use Google Translate API
      const mockTranslations: Record<string, Record<string, string>> = {
        'hi': {
          'I want a Job (Employee)': 'मुझे नौकरी चाहिए (कर्मचारी)',
          'I want to Hire (Employer)': 'मुझे भर्ती करनी है (नियोक्ता)',
          'Login': 'लॉगिन',
          'Register': 'पंजीकरण करें',
          'Phone Number': 'फोन नंबर',
          'OTP': 'ओटीपी',
          'Name': 'नाम',
          'Business Name': 'व्यापार का नाम',
          'Address': 'पता',
          'Email': 'ईमेल',
          'Skills': 'कौशल',
          'Jobs Available': 'उपलब्ध नौकरियां',
          'Post Job': 'नौकरी पोस्ट करें',
          'Dashboard': 'डैशबोर्ड',
          'Profile': 'प्रोफाइल'
        },
        'mr': {
          'I want a Job (Employee)': 'मला नोकरी हवी (कर्मचारी)',
          'I want to Hire (Employer)': 'मला भरती करायची आहे (नियोक्ता)',
          'Login': 'लॉगिन',
          'Register': 'नोंदणी करा',
          'Phone Number': 'फोन नंबर',
          'OTP': 'ओटीपी',
          'Name': 'नाव',
          'Business Name': 'व्यवसायाचे नाव',
          'Address': 'पत्ता',
          'Email': 'ईमेल',
          'Skills': 'कौशल्ये',
          'Jobs Available': 'उपलब्ध नोकऱ्या',
          'Post Job': 'नोकरी पोस्ट करा',
          'Dashboard': 'डॅशबोर्ड',
          'Profile': 'प्रोफाइल'
        }
      };

      const translated = mockTranslations[language]?.[text] || text;
      setTranslationCache(prev => ({ ...prev, [cacheKey]: translated }));
      return translated;
    } catch (error) {
      console.error('Translation error:', error);
      return text;
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, translate, isTranslating }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};