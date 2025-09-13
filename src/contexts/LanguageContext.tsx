import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'hi' | 'gu';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation data
const translations = {
  en: {
    'nav.home': 'Home',
    'nav.schemes': 'Schemes',
    'nav.applications': 'My Applications',
    'nav.grievances': 'Grievances',
    'nav.profile': 'Profile',
    'hero.title': 'Discover Government Schemes',
    'hero.subtitle': 'Find and apply for government benefits designed for you',
    'hero.cta': 'Explore Schemes',
    'schemes.recommended': 'Recommended for You',
    'schemes.all': 'All Government Schemes',
    'scheme.eligible': 'Eligible',
    'scheme.partially': 'Partially Eligible',
    'scheme.not_eligible': 'Not Eligible',
    'scheme.apply': 'Apply Now',
    'scheme.learn_more': 'Learn More',
    'scheme.check_eligibility': 'Check Eligibility',
    'scheme.delete': 'Delete Scheme',
    'scheme.add_new': 'Add New Scheme',
    'welcome': 'Welcome to GRAMSEVA',
    'loading': 'Loading...',
    'profile.title': 'Profile',
    'profile.manage': 'Manage your profile information',
    'profile.edit': 'Edit Profile',
    'profile.save': 'Save Changes',
    'profile.cancel': 'Cancel',
    'profile.saving': 'Saving...',
    'profile.update_success_title': 'Profile Updated',
    'profile.update_success_message': 'Your profile has been successfully updated.',
    'profile.update_error_title': 'Update Failed',
    'profile.update_error_message': 'Failed to update profile. Please try again.',
    'profile.validation_error': 'Validation Error',
    'profile.name_required': 'Name is required',
    'profile.invalid_email': 'Please enter a valid email address',
    'profile.invalid_phone': 'Please enter a valid phone number',
    'profile.personal_info': 'Personal Information',
    'profile.personal_info_desc': 'Update your personal information and contact details.',
    'profile.user_name': 'Full Name',
    'profile.email': 'Email Address',
    'profile.phone': 'Phone Number',
    'profile.aadhaar': 'Aadhaar Number',
    'profile.address': 'Address',
    'profile.change_photo': 'Change Photo',
    'language.select': 'Select Language',
    'language.english': 'English',
    'language.hindi': 'Hindi',
    'language.gujarati': 'Gujarati',
  },
  hi: {
    'nav.home': 'होम',
    'nav.schemes': 'योजनाएं',
    'nav.applications': 'मेरे आवेदन',
    'nav.grievances': 'शिकायतें',
    'nav.profile': 'प्रोफाइल',
    'hero.title': 'सरकारी योजनाओं की खोज करें',
    'hero.subtitle': 'आपके लिए डिज़ाइन की गई सरकारी सुविधाओं को खोजें और आवेदन करें',
    'hero.cta': 'योजनाएं देखें',
    'schemes.recommended': 'आपके लिए सुझावित',
    'schemes.all': 'सभी सरकारी योजनाएं',
    'scheme.eligible': 'पात्र',
    'scheme.partially': 'आंशिक रूप से पात्र',
    'scheme.not_eligible': 'पात्र नहीं',
    'scheme.apply': 'अभी आवेदन करें',
    'scheme.learn_more': 'और जानें',
    'scheme.add_new': 'नई योजना जोड़ें',
    'welcome': 'ग्रामसेवा में आपका स्वागत है',
    'loading': 'लोड हो रहा है...',
    'profile.title': 'प्रोफाइल',
    'profile.manage': 'अपनी प्रोफ़ाइल जानकारी प्रबंधित करें',
    'profile.edit': 'प्रोफाइल संपादित करें',
    'profile.save': 'परिवर्तन सहेजें',
    'profile.cancel': 'रद्द करें',
    'profile.saving': 'सहेजा जा रहा है...',
    'profile.update_success_title': 'प्रोफ़ाइल अपडेट की गई',
    'profile.update_success_message': 'आपकी प्रोफ़ाइल सफलतापूर्वक अपडेट कर दी गई है।',
    'profile.update_error_title': 'अपडेट असफल',
    'profile.update_error_message': 'प्रोफ़ाइल अपडेट करने में असफल। कृपया पुनः प्रयास करें।',
    'profile.validation_error': 'सत्यापन त्रुटि',
    'profile.name_required': 'नाम आवश्यक है',
    'profile.invalid_email': 'कृपया एक वैध ईमेल पता दर्ज करें',
    'profile.invalid_phone': 'कृपया एक वैध फ़ोन नंबर दर्ज करें',
    'profile.personal_info': 'व्यक्तिगत जानकारी',
    'profile.personal_info_desc': 'अपनी व्यक्तिगत जानकारी और संपर्क विवरण अपडेट करें।',
    'profile.user_name': 'पूरा नाम',
    'profile.email': 'ईमेल पता',
    'profile.phone': 'फ़ोन नंबर',
    'profile.aadhaar': 'आधार नंबर',
    'profile.address': 'पता',
    'profile.change_photo': 'फोटो बदलें',
    'language.select': 'भाषा चुनें',
    'language.english': 'अंग्रेज़ी',
    'language.hindi': 'हिंदी',
    'language.gujarati': 'गुजराती',
  },
  gu: {
    'nav.home': 'હોમ',
    'nav.schemes': 'યોજનાઓ',
    'nav.applications': 'મારી અરજીઓ',
    'nav.grievances': 'ફરિયાદો',
    'nav.profile': 'પ્રોફાઇલ',
    'hero.title': 'સરકારી યોજનાઓ શોધો',
    'hero.subtitle': 'તમારા માટે ડિઝાઇન કરાયેલ સરકારી લાભો શોધો અને અરજી કરો',
    'hero.cta': 'યોજનાઓ જુઓ',
    'schemes.recommended': 'તમારા માટે સૂચવાયેલ',
    'schemes.all': 'બધી સરકારી યોજનાઓ',
    'scheme.eligible': 'પાત્ર',
    'scheme.partially': 'આંશિક રીતે પાત્ર',
    'scheme.not_eligible': 'પાત્ર નથી',
    'scheme.apply': 'હવે અરજી કરો',
    'scheme.learn_more': 'વધુ જાણો',
    'scheme.add_new': 'નવી યોજના ઉમેરો',
    'welcome': 'ગ્રામસેવામાં આપનું સ્વાગત છે',
    'loading': 'લોડ થઈ રહ્યું છે...',
    'profile.title': 'પ્રોફાઇલ',
    'profile.manage': 'તમારી પ્રોફાઇલ માહિતી વ્યવસ્થિત કરો',
    'profile.edit': 'પ્રોફાઇલ સંપાદિત કરો',
    'profile.save': 'ફેરફારો સાચવો',
    'profile.cancel': 'રદ કરો',
    'profile.saving': 'સાચવી રહ્યું છે...',
    'profile.update_success_title': 'પ્રોફાઇલ અપડેટ થઈ ગઈ છે',
    'profile.update_success_message': 'તમારી પ્રોફાઇલ સફળતાપૂર્વક અપડેટ કરવામાં આવી છે.',
    'profile.update_error_title': 'અપડેટ નિષ્ફળ',
    'profile.update_error_message': 'પ્રોફાઇલ અપડેટ કરવામાં નિષ્ફળ. કૃપા કરી ફરી પ્રયાસ કરો.',
    'profile.validation_error': 'માન્યતા ભૂલ',
    'profile.name_required': 'નામ આવશ્યક છે',
    'profile.invalid_email': 'કૃપા કરી માન્ય ઇમેઇલ સરનામું દાખલ કરો',
    'profile.invalid_phone': 'કૃપા કરી માન્ય ફોન નંબર દાખલ કરો',
    'profile.personal_info': 'વ્યક્તિગત માહિતી',
    'profile.personal_info_desc': 'તમારી વ્યક્તિગત માહિતી અને સંપર્ક વિગતો અપડેટ કરો.',
    'profile.user_name': 'પૂરું નામ',
    'profile.email': 'ઇમેઇલ સરનામું',
    'profile.phone': 'ફોન નંબર',
    'profile.aadhaar': 'આધાર નંબર',
    'profile.address': 'સરનામું',
    'profile.change_photo': 'ફોટો બદલો',
    'language.select': 'ભાષા પસંદ કરો',
    'language.english': 'અંગ્રેજી',
    'language.hindi': 'હિન્દી',
    'language.gujarati': 'ગુજરાતી',
  },
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    // Get saved language from localStorage or default to English
    if (typeof window !== 'undefined') {
      const savedLanguage = localStorage.getItem('preferred-language') as Language;
      return savedLanguage && ['en', 'hi', 'gu'].includes(savedLanguage) ? savedLanguage : 'en';
    }
    return 'en';
  });

  // Save language preference whenever it changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('preferred-language', language);
      // Update document language attribute for accessibility
      document.documentElement.lang = language;
    }
  }, [language]);

  const t = (key: string): string => {
    const translation = translations[language][key as keyof typeof translations['en']];
    if (!translation) {
      console.warn(`Translation missing for key: ${key} in language: ${language}`);
      return key; // Return the key itself if translation is missing
    }
    return translation;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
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