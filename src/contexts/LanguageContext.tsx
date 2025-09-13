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
    // Navigation
    'nav.home': 'Dashboard',
    'nav.schemes': 'Programs',
    'nav.applications': 'My Requests',
    'nav.grievances': 'Support',
    'nav.profile': 'Account',
    
    // Hero Section
    'hero.title': 'Digital Government Services Hub',
    'hero.subtitle': 'Access government benefits, apply for programs, and track your applications in one modern platform',
    'hero.cta': 'Explore Services',
    'hero.stats.programs': 'Active Programs',
    'hero.stats.users': 'Citizens Served',
    'hero.stats.success': 'Success Rate',
    
    // Programs/Schemes
    'programs.featured': 'Featured for You',
    'programs.all': 'All Government Programs',
    'programs.categories': 'Program Categories',
    'program.status.eligible': 'Eligible',
    'program.status.partial': 'Partially Eligible', 
    'program.status.not_eligible': 'Not Eligible',
    'program.action.apply': 'Apply Now',
    'program.action.learn': 'Learn More',
    'program.action.check': 'Check Eligibility',
    
    // Application Management
    'applications.title': 'My Applications',
    'applications.subtitle': 'Track and manage your program applications',
    'applications.status.pending': 'Under Review',
    'applications.status.approved': 'Approved',
    'applications.status.rejected': 'Needs Attention',
    'applications.empty': 'No applications yet',
    'applications.empty.subtitle': 'Start by exploring available programs',
    
    // Support/Grievances
    'support.title': 'Customer Support',
    'support.subtitle': 'Get help with your applications and services',
    'support.submit': 'Submit Request',
    'support.track': 'Track Support Request',
    
    // Profile/Account
    'profile.title': 'My Account',
    'profile.subtitle': 'Manage your personal information and preferences',
    'profile.edit': 'Edit Profile',
    'profile.save': 'Save Changes',
    'profile.cancel': 'Cancel',
    'profile.saving': 'Saving...',
    'profile.sections.personal': 'Personal Information',
    'profile.sections.contact': 'Contact Details',
    'profile.sections.security': 'Security & Privacy',
    'profile.fields.name': 'Full Name',
    'profile.fields.email': 'Email Address',
    'profile.fields.phone': 'Phone Number',
    'profile.fields.address': 'Address',
    'profile.fields.id': 'Government ID',
    
    // Common UI Elements
    'common.search': 'Search...',
    'common.filter': 'Filter',
    'common.sort': 'Sort by',
    'common.loading': 'Loading...',
    'common.error': 'Something went wrong',
    'common.retry': 'Try Again',
    'common.success': 'Success!',
    'common.close': 'Close',
    'common.submit': 'Submit',
    'common.next': 'Next',
    'common.previous': 'Previous',
    
    // Language
    'language.select': 'Language',
    'language.english': 'English',
    'language.hindi': 'हिंदी',
    'language.gujarati': 'ગુજરાતી',
    
    // Status
    'status.online': 'Online',
    'status.offline': 'Offline',
    
    // Brand
    'brand.name': 'GovServe',
    'brand.tagline': 'Digital India Initiative',
    'brand.description': 'Empowering citizens through digital government services and programs',
  },
  hi: {
    // Navigation
    'nav.home': 'डैशबोर्ड',
    'nav.schemes': 'कार्यक्रम',
    'nav.applications': 'मेरे अनुरोध',
    'nav.grievances': 'सहायता',
    'nav.profile': 'खाता',
    
    // Hero Section
    'hero.title': 'डिजिटल सरकारी सेवा केंद्र',
    'hero.subtitle': 'एक आधुनिक प्लेटफॉर्म में सरकारी लाभ प्राप्त करें, कार्यक्रमों के लिए आवेदन करें और अपने आवेदनों को ट्रैक करें',
    'hero.cta': 'सेवाएं देखें',
    'hero.stats.programs': 'सक्रिय कार्यक्रम',
    'hero.stats.users': 'नागरिकों की सेवा',
    'hero.stats.success': 'सफलता दर',
    
    // Programs/Schemes
    'programs.featured': 'आपके लिए विशेष',
    'programs.all': 'सभी सरकारी कार्यक्रम',
    'programs.categories': 'कार्यक्रम श्रेणियां',
    'program.status.eligible': 'योग्य',
    'program.status.partial': 'आंशिक रूप से योग्य',
    'program.status.not_eligible': 'योग्य नहीं',
    'program.action.apply': 'अभी आवेदन करें',
    'program.action.learn': 'और जानें',
    'program.action.check': 'योग्यता जांचें',
    
    // Application Management
    'applications.title': 'मेरे आवेदन',
    'applications.subtitle': 'अपने कार्यक्रम आवेदनों को ट्रैक और प्रबंधित करें',
    'applications.status.pending': 'समीक्षाधीन',
    'applications.status.approved': 'स्वीकृत',
    'applications.status.rejected': 'ध्यान की आवश्यकता',
    'applications.empty': 'अभी तक कोई आवेदन नहीं',
    'applications.empty.subtitle': 'उपलब्ध कार्यक्रमों को देखकर शुरू करें',
    
    // Support/Grievances
    'support.title': 'ग्राहक सहायता',
    'support.subtitle': 'अपने आवेदन और सेवाओं के साथ सहायता प्राप्त करें',
    'support.submit': 'अनुरोध जमा करें',
    'support.track': 'सहायता अनुरोध ट्रैक करें',
    
    // Profile/Account
    'profile.title': 'मेरा खाता',
    'profile.subtitle': 'अपनी व्यक्तिगत जानकारी और प्राथमिकताएं प्रबंधित करें',
    'profile.edit': 'प्रोफाइल संपादित करें',
    'profile.save': 'परिवर्तन सहेजें',
    'profile.cancel': 'रद्द करें',
    'profile.saving': 'सहेजा जा रहा है...',
    'profile.sections.personal': 'व्यक्तिगत जानकारी',
    'profile.sections.contact': 'संपर्क विवरण',
    'profile.sections.security': 'सुरक्षा और गोपनीयता',
    'profile.fields.name': 'पूरा नाम',
    'profile.fields.email': 'ईमेल पता',
    'profile.fields.phone': 'फोन नंबर',
    'profile.fields.address': 'पता',
    'profile.fields.id': 'सरकारी पहचान',
    
    // Common UI Elements
    'common.search': 'खोजें...',
    'common.filter': 'फिल्टर',
    'common.sort': 'के द्वारा क्रमबद्ध करें',
    'common.loading': 'लोड हो रहा है...',
    'common.error': 'कुछ गलत हुआ',
    'common.retry': 'फिर कोशिश करें',
    'common.success': 'सफल!',
    'common.close': 'बंद करें',
    'common.submit': 'जमा करें',
    'common.next': 'अगला',
    'common.previous': 'पिछला',
    
    // Language
    'language.select': 'भाषा',
    'language.english': 'English',
    'language.hindi': 'हिंदी',
    'language.gujarati': 'ગુજરાતી',
    
    // Status
    'status.online': 'ऑनलाइन',
    'status.offline': 'ऑफलाइन',
    
    // Brand
    'brand.name': 'गवसर्व',
    'brand.tagline': 'डिजिटल इंडिया पहल',
    'brand.description': 'डिजिटल सरकारी सेवाओं और कार्यक्रमों के माध्यम से नागरिकों को सशक्त बनाना',
  },
  gu: {
    // Navigation
    'nav.home': 'ડેશબોર્ડ',
    'nav.schemes': 'કાર્યક્રમો',
    'nav.applications': 'મારી વિનંતીઓ',
    'nav.grievances': 'સહાય',
    'nav.profile': 'ખાતું',
    
    // Hero Section
    'hero.title': 'ડિજિટલ સરકારી સેવા કેન્દ્ર',
    'hero.subtitle': 'એક આધુનિક પ્લેટફોર્મમાં સરકારી લાભો મેળવો, કાર્યક્રમો માટે અરજી કરો અને તમારી અરજીઓને ટ્રેક કરો',
    'hero.cta': 'સેવાઓ જુઓ',
    'hero.stats.programs': 'સક્રિય કાર્યક્રમો',
    'hero.stats.users': 'નાગરિકોની સેવા',
    'hero.stats.success': 'સફળતા દર',
    
    // Programs/Schemes
    'programs.featured': 'તમારા માટે વિશેષ',
    'programs.all': 'બધા સરકારી કાર્યક્રમો',
    'programs.categories': 'કાર્યક્રમ શ્રેણીઓ',
    'program.status.eligible': 'પાત્ર',
    'program.status.partial': 'આંશિક રીતે પાત્ર',
    'program.status.not_eligible': 'પાત્ર નથી',
    'program.action.apply': 'હવે અરજી કરો',
    'program.action.learn': 'વધુ જાણો',
    'program.action.check': 'પાત્રતા તપાસો',
    
    // Application Management
    'applications.title': 'મારી અરજીઓ',
    'applications.subtitle': 'તમારી કાર્યક્રમ અરજીઓને ટ્રેક અને મેનેજ કરો',
    'applications.status.pending': 'સમીક્ષા હેઠળ',
    'applications.status.approved': 'મંજૂર',
    'applications.status.rejected': 'ધ્યાનની જરૂર',
    'applications.empty': 'હજુ સુધી કોઈ અરજી નથી',
    'applications.empty.subtitle': 'ઉપલબ્ધ કાર્યક્રમો જોઈને શરૂ કરો',
    
    // Support/Grievances
    'support.title': 'ગ્રાહક સહાય',
    'support.subtitle': 'તમારી અરજીઓ અને સેવાઓ સાથે મદદ મેળવો',
    'support.submit': 'વિનંતી સબમિટ કરો',
    'support.track': 'સહાય વિનંતી ટ્રેક કરો',
    
    // Profile/Account
    'profile.title': 'મારું ખાતું',
    'profile.subtitle': 'તમારી વ્યક્તિગત માહિતી અને પસંદગીઓ મેનેજ કરો',
    'profile.edit': 'પ્રોફાઇલ સંપાદિત કરો',
    'profile.save': 'ફેરફારો સાચવો',
    'profile.cancel': 'રદ કરો',
    'profile.saving': 'સાચવી રહ્યું છે...',
    'profile.sections.personal': 'વ્યક્તિગત માહિતી',
    'profile.sections.contact': 'સંપર્ક વિગતો',
    'profile.sections.security': 'સુરક્ષા અને ગોપનીયતા',
    'profile.fields.name': 'પૂરું નામ',
    'profile.fields.email': 'ઇમેઇલ સરનામું',
    'profile.fields.phone': 'ફોન નંબર',
    'profile.fields.address': 'સરનામું',
    'profile.fields.id': 'સરકારી ઓળખ',
    
    // Common UI Elements
    'common.search': 'શોધો...',
    'common.filter': 'ફિલ્ટર',
    'common.sort': 'દ્વારા સોર્ટ કરો',
    'common.loading': 'લોડ થઈ રહ્યું છે...',
    'common.error': 'કંઈક ખોટું થયું',
    'common.retry': 'ફરી પ્રયાસ કરો',
    'common.success': 'સફળ!',
    'common.close': 'બંધ કરો',
    'common.submit': 'સબમિટ કરો',
    'common.next': 'આગળ',
    'common.previous': 'પાછળ',
    
    // Language
    'language.select': 'ભાષા',
    'language.english': 'English',
    'language.hindi': 'हिंदी',
    'language.gujarati': 'ગુજરાતી',
    
    // Status
    'status.online': 'ઓનલાઇન',
    'status.offline': 'ઓફલાઇન',
    
    // Brand
    'brand.name': 'ગવસર્વ',
    'brand.tagline': 'ડિજિટલ ઇન્ડિયા પહેલ',
    'brand.description': 'ડિજિટલ સરકારી સેવાઓ અને કાર્યક્રમો દ્વારા નાગરિકોને સશક્ત બનાવવું',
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