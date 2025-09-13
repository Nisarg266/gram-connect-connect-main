// Government Schemes Data - 20 Comprehensive Schemes
export interface Scheme {
  id: string;
  title: {
    en: string;
    hi: string;
    gu: string;
  };
  description: {
    en: string;
    hi: string;
    gu: string;
  };
  benefit: string;
  category: string;
  eligibilityStatus: 'eligible' | 'partially-eligible' | 'not-eligible';
  eligibilityReasons: string[];
  imageUrl: string;
  targetGroup: string;
  ageRange: string;
  incomeLimit: string;
  documents: string[];
  applicationDeadline: string;
  beneficiaryCount: string;
  officialWebsite: string;
  launchYear: number;
}

export const governmentSchemes: Scheme[] = [
  {
    id: 'pmjay',
    title: {
      en: 'Pradhan Mantri Jan Arogya Yojana',
      hi: 'प्रधान मंत्री जन आरोग्य योजना',
      gu: 'પ્રધાનમંત્રી જન આરોગ્ય યોજના'
    },
    description: {
      en: 'Health insurance coverage up to ₹5 lakh per family per year',
      hi: 'प्रति परिवार प्रति वर्ष ₹5 लाख तक का स्वास्थ्य बीमा कवरेज',
      gu: 'પ્રતિ કુટુંબ પ્રતિ વર્ષ ₹5 લાખ સુધીનું આરોગ્ય વીમા કવરેજ'
    },
    benefit: '₹5 lakh coverage',
    category: 'Health',
    eligibilityStatus: 'eligible',
    eligibilityReasons: ['Family income below ₹2.5 lakh', 'Valid Aadhaar card'],
    imageUrl: '/schemes/pmjay.jpg',
    targetGroup: 'Poor and vulnerable families',
    ageRange: 'All ages',
    incomeLimit: '₹2.5 lakh annually',
    documents: ['Aadhaar Card', 'Income Certificate', 'Family Ration Card'],
    applicationDeadline: 'Open throughout year',
    beneficiaryCount: '12 crore families',
    officialWebsite: 'https://pmjay.gov.in',
    launchYear: 2018
  },
  {
    id: 'pmkisan',
    title: {
      en: 'PM-KISAN Samman Nidhi',
      hi: 'पीएम-किसान सम्मान निधि',
      gu: 'પીએમ-કિસાન સન્માન નિધિ'
    },
    description: {
      en: 'Direct income support of ₹6000 per year to farmer families',
      hi: 'किसान परिवारों को प्रति वर्ष ₹6000 की प्रत्यक्ष आय सहायता',
      gu: 'કિસાન પરિવારોને પ્રતિ વર્ષ ₹6000 ની પ્રત્યક્ષ આવક સહાય'
    },
    benefit: '₹6000/year',
    category: 'Agriculture',
    eligibilityStatus: 'eligible',
    eligibilityReasons: ['Small and marginal farmers', 'Landholding up to 2 hectares'],
    imageUrl: '/schemes/pmkisan.jpg',
    targetGroup: 'Small and marginal farmers',
    ageRange: 'Adult farmers',
    incomeLimit: 'No income limit',
    documents: ['Land Records', 'Aadhaar Card', 'Bank Account Details'],
    applicationDeadline: 'Ongoing',
    beneficiaryCount: '11 crore farmers',
    officialWebsite: 'https://pmkisan.gov.in',
    launchYear: 2019
  },
  {
    id: 'ujjwala',
    title: {
      en: 'Pradhan Mantri Ujjwala Yojana',
      hi: 'प्रधान मंत्री उज्ज्वला योजना',
      gu: 'પ્રધાનમંત્રી ઉજ્જ્વલા યોજના'
    },
    description: {
      en: 'Free LPG connections to women from BPL households',
      hi: 'गरीबी रेखा से नीचे के परिवारों की महिलाओं को मुफ्त एलपीजी कनेक्शन',
      gu: 'ગરીબી રેખા નીચેના પરિવારોની મહિલાઓને મફત એલપીજી કનેક્શન'
    },
    benefit: 'Free LPG connection',
    category: 'Women Welfare',
    eligibilityStatus: 'partially-eligible',
    eligibilityReasons: ['BPL family', 'Adult woman member'],
    imageUrl: '/schemes/ujjwala.jpg',
    targetGroup: 'BPL women',
    ageRange: '18+ years',
    incomeLimit: 'Below Poverty Line',
    documents: ['BPL Certificate', 'Aadhaar Card', 'Address Proof'],
    applicationDeadline: 'Ongoing',
    beneficiaryCount: '9 crore women',
    officialWebsite: 'https://pmuy.gov.in',
    launchYear: 2016
  },
  {
    id: 'swachh-bharat',
    title: {
      en: 'Swachh Bharat Mission',
      hi: 'स्वच्छ भारत मिशन',
      gu: 'સ્વચ્છ ભારત મિશન'
    },
    description: {
      en: 'Construction of individual household toilets',
      hi: 'व्यक्तिगत घरेलू शौचालयों का निर्माण',
      gu: 'વ્યક્તિગત ઘરેલું શૌચાલયોનું બાંધકામ'
    },
    benefit: '₹12000 subsidy',
    category: 'Sanitation',
    eligibilityStatus: 'eligible',
    eligibilityReasons: ['No toilet at home', 'Rural household'],
    imageUrl: '/schemes/swachh-bharat.jpg',
    targetGroup: 'Rural households',
    ageRange: 'All ages',
    incomeLimit: 'Priority to BPL families',
    documents: ['Aadhaar Card', 'Residence Proof', 'Bank Account'],
    applicationDeadline: 'Ongoing',
    beneficiaryCount: '10 crore households',
    officialWebsite: 'https://swachhbharatmission.gov.in',
    launchYear: 2014
  },
  {
    id: 'ayushman-card',
    title: {
      en: 'Ayushman Bharat Health Card',
      hi: 'आयुष्मान भारत स्वास्थ्य कार्ड',
      gu: 'આયુષ્માન ભારત આરોગ્ય કાર્ડ'
    },
    description: {
      en: 'Golden card for cashless treatment at empanelled hospitals',
      hi: 'सूचीबद्ध अस्पतालों में कैशलेस इलाज के लिए गोल्डन कार्ड',
      gu: 'સૂચિબદ્ધ હોસ્પિટલોમાં કેશલેસ સારવાર માટે ગોલ્ડન કાર્ડ'
    },
    benefit: 'Cashless healthcare',
    category: 'Health',
    eligibilityStatus: 'eligible',
    eligibilityReasons: ['SECC database inclusion', 'Valid documents'],
    imageUrl: '/schemes/ayushman.jpg',
    targetGroup: 'Poor and vulnerable families',
    ageRange: 'All ages',
    incomeLimit: 'As per SECC data',
    documents: ['Aadhaar Card', 'Mobile Number', 'SECC verification'],
    applicationDeadline: 'Ongoing',
    beneficiaryCount: '12 crore families',
    officialWebsite: 'https://pmjay.gov.in',
    launchYear: 2018
  },
  {
    id: 'beti-bachao',
    title: {
      en: 'Beti Bachao Beti Padhao',
      hi: 'बेटी बचाओ बेटी पढ़ाओ',
      gu: 'બેટી બચાવો બેટી પઢાવો'
    },
    description: {
      en: 'Girl child education and empowerment scheme',
      hi: 'बालिका शिक्षा और सशक्तिकरण योजना',
      gu: 'બાળકી શિક્ષણ અને સશક્તિકરણ યોજના'
    },
    benefit: 'Education support',
    category: 'Education',
    eligibilityStatus: 'eligible',
    eligibilityReasons: ['Girl child', 'School enrollment'],
    imageUrl: '/schemes/beti-bachao.jpg',
    targetGroup: 'Girl children',
    ageRange: '0-18 years',
    incomeLimit: 'No income limit',
    documents: ['Birth Certificate', 'School Certificate', 'Aadhaar Card'],
    applicationDeadline: 'Ongoing',
    beneficiaryCount: '5 crore girls',
    officialWebsite: 'https://wcd.nic.in',
    launchYear: 2015
  },
  {
    id: 'jan-dhan',
    title: {
      en: 'Pradhan Mantri Jan Dhan Yojana',
      hi: 'प्रधान मंत्री जन धन योजना',
      gu: 'પ્રધાનમંત્રી જન ધન યોજના'
    },
    description: {
      en: 'Financial inclusion through bank account opening',
      hi: 'बैंक खाता खोलने के माध्यम से वित्तीय समावेश',
      gu: 'બેંક ખાતું ખોલવા દ્વારા નાણાકીય સમાવેશ'
    },
    benefit: 'Free bank account',
    category: 'Financial',
    eligibilityStatus: 'eligible',
    eligibilityReasons: ['No bank account', 'Valid ID proof'],
    imageUrl: '/schemes/jan-dhan.jpg',
    targetGroup: 'Unbanked population',
    ageRange: '10+ years',
    incomeLimit: 'No income limit',
    documents: ['Aadhaar Card', 'Address Proof', 'Photograph'],
    applicationDeadline: 'Ongoing',
    beneficiaryCount: '46 crore accounts',
    officialWebsite: 'https://pmjdy.gov.in',
    launchYear: 2014
  },
  {
    id: 'mudra-loan',
    title: {
      en: 'Pradhan Mantri MUDRA Yojana',
      hi: 'प्रधान मंत्री मुद्रा योजना',
      gu: 'પ્રધાનમંત્રી મુદ્રા યોજના'
    },
    description: {
      en: 'Micro finance loans for small businesses',
      hi: 'छोटे व्यवसायों के लिए सूक्ष्म वित्त ऋण',
      gu: 'નાના વ્યવસાયો માટે સૂક્ષ્મ ફાઇનાન્સ લોન'
    },
    benefit: 'Up to ₹10 lakh loan',
    category: 'Business',
    eligibilityStatus: 'partially-eligible',
    eligibilityReasons: ['Business plan required', 'Credit score check'],
    imageUrl: '/schemes/mudra.jpg',
    targetGroup: 'Micro entrepreneurs',
    ageRange: '18+ years',
    incomeLimit: 'Varies by category',
    documents: ['Business Plan', 'Aadhaar Card', 'Bank Statements'],
    applicationDeadline: 'Ongoing',
    beneficiaryCount: '32 crore loans',
    officialWebsite: 'https://mudra.org.in',
    launchYear: 2015
  },
  {
    id: 'atal-pension',
    title: {
      en: 'Atal Pension Yojana',
      hi: 'अटल पेंशन योजना',
      gu: 'અટલ પેન્શન યોજના'
    },
    description: {
      en: 'Guaranteed pension scheme for unorganized sector workers',
      hi: 'असंगठित क्षेत्र के श्रमिकों के लिए गारंटीशुदा पेंशन योजना',
      gu: 'અસંગઠિત ક્ષેત્રના કામદારો માટે બાંયધરીકૃત પેન્શન યોજના'
    },
    benefit: '₹1000-5000/month pension',
    category: 'Pension',
    eligibilityStatus: 'eligible',
    eligibilityReasons: ['Age 18-40 years', 'Bank account holder'],
    imageUrl: '/schemes/atal-pension.jpg',
    targetGroup: 'Unorganized sector workers',
    ageRange: '18-40 years',
    incomeLimit: 'No income limit',
    documents: ['Aadhaar Card', 'Bank Account', 'Mobile Number'],
    applicationDeadline: 'Before age 40',
    beneficiaryCount: '5 crore subscribers',
    officialWebsite: 'https://npscra.nsdl.co.in',
    launchYear: 2015
  },
  {
    id: 'startup-india',
    title: {
      en: 'Startup India Initiative',
      hi: 'स्टार्टअप इंडिया पहल',
      gu: 'સ્ટાર્ટઅપ ઇન્ડિયા પહેલ'
    },
    description: {
      en: 'Support ecosystem for startups with funding and mentorship',
      hi: 'फंडिंग और मेंटरशिप के साथ स्टार्टअप्स के लिए सहायता पारिस्थितिकी तंत्र',
      gu: 'ફંડિંગ અને માર્ગદર્શન સાથે સ્ટાર્ટઅપ્સ માટે સહાયક વાતાવરણ'
    },
    benefit: 'Funding & tax benefits',
    category: 'Business',
    eligibilityStatus: 'not-eligible',
    eligibilityReasons: ['Innovative business idea required', 'Incorporation needed'],
    imageUrl: '/schemes/startup-india.jpg',
    targetGroup: 'Entrepreneurs',
    ageRange: '18+ years',
    incomeLimit: 'No limit',
    documents: ['Business Plan', 'Incorporation Certificate', 'PAN Card'],
    applicationDeadline: 'Ongoing',
    beneficiaryCount: '1 lakh startups',
    officialWebsite: 'https://startupindia.gov.in',
    launchYear: 2016
  },
  {
    id: 'skill-india',
    title: {
      en: 'Pradhan Mantri Kaushal Vikas Yojana',
      hi: 'प्रधान मंत्री कौशल विकास योजना',
      gu: 'પ્રધાનમંત્રી કૌશલ વિકાસ યોજના'
    },
    description: {
      en: 'Skill development training for employment generation',
      hi: 'रोजगार सृजन के लिए कौशल विकास प्रशिक्षण',
      gu: 'રોજગાર સર્જન માટે કૌશલ વિકાસ તાલીમ'
    },
    benefit: 'Free skill training',
    category: 'Skill Development',
    eligibilityStatus: 'eligible',
    eligibilityReasons: ['Age eligible', 'No prior skill certification'],
    imageUrl: '/schemes/skill-india.jpg',
    targetGroup: 'Youth and job seekers',
    ageRange: '15-45 years',
    incomeLimit: 'Priority to economically weaker sections',
    documents: ['Aadhaar Card', 'Educational Certificates', 'Bank Account'],
    applicationDeadline: 'Ongoing',
    beneficiaryCount: '4 crore trained',
    officialWebsite: 'https://pmkvyofficial.org',
    launchYear: 2015
  },
  {
    id: 'housing-all',
    title: {
      en: 'Pradhan Mantri Awas Yojana',
      hi: 'प्रधान मंत्री आवास योजना',
      gu: 'પ્રધાનમંત્રી આવાસ યોજના'
    },
    description: {
      en: 'Affordable housing for all by 2022',
      hi: '2022 तक सभी के लिए किफायती आवास',
      gu: '2022 સુધીમાં બધા માટે પોસાય તેવા આવાસ'
    },
    benefit: 'Housing subsidy',
    category: 'Housing',
    eligibilityStatus: 'partially-eligible',
    eligibilityReasons: ['Income criteria', 'No pucca house ownership'],
    imageUrl: '/schemes/housing-all.jpg',
    targetGroup: 'EWS, LIG, MIG families',
    ageRange: 'Adult family members',
    incomeLimit: 'Up to ₹18 lakh annually',
    documents: ['Income Certificate', 'Aadhaar Card', 'Property Documents'],
    applicationDeadline: 'Extended till 2024',
    beneficiaryCount: '2 crore houses',
    officialWebsite: 'https://pmaymis.gov.in',
    launchYear: 2015
  },
  {
    id: 'fasal-bima',
    title: {
      en: 'Pradhan Mantri Fasal Bima Yojana',
      hi: 'प्रधान मंत्री फसल बीमा योजना',
      gu: 'પ્રધાનમંત્રી ફસલ વીમા યોજના'
    },
    description: {
      en: 'Crop insurance scheme for farmers against natural calamities',
      hi: 'प्राकृतिक आपदाओं के खिलाफ किसानों के लिए फसल बीमा योजना',
      gu: 'પ્રાકૃતિક આફતો સામે ખેડૂતો માટે પાક વીમા યોજના'
    },
    benefit: 'Crop loss compensation',
    category: 'Agriculture',
    eligibilityStatus: 'eligible',
    eligibilityReasons: ['Farmer with land records', 'Notified crops'],
    imageUrl: '/schemes/fasal-bima.jpg',
    targetGroup: 'All farmers',
    ageRange: 'Adult farmers',
    incomeLimit: 'No limit',
    documents: ['Land Records', 'Aadhaar Card', 'Bank Account', 'Sowing Certificate'],
    applicationDeadline: 'Before sowing season',
    beneficiaryCount: '5.5 crore farmers',
    officialWebsite: 'https://pmfby.gov.in',
    launchYear: 2016
  },
  {
    id: 'digital-india',
    title: {
      en: 'Digital India Initiative',
      hi: 'डिजिटल इंडिया पहल',
      gu: 'ડિજિટલ ઇન્ડિયા પહેલ'
    },
    description: {
      en: 'Digital literacy and infrastructure development',
      hi: 'डिजिटल साक्षरता और बुनियादी ढांचा विकास',
      gu: 'ડિજિટલ સાક્ષરતા અને ઇન્ફ્રાસ્ટ્રક્ચર વિકાસ'
    },
    benefit: 'Digital services access',
    category: 'Technology',
    eligibilityStatus: 'eligible',
    eligibilityReasons: ['Indian citizen', 'Basic education'],
    imageUrl: '/schemes/digital-india.jpg',
    targetGroup: 'All citizens',
    ageRange: '15+ years',
    incomeLimit: 'No limit',
    documents: ['Aadhaar Card', 'Educational Certificate'],
    applicationDeadline: 'Ongoing',
    beneficiaryCount: 'All citizens',
    officialWebsite: 'https://digitalindia.gov.in',
    launchYear: 2015
  },
  {
    id: 'ladli-scheme',
    title: {
      en: 'Ladli Yojana',
      hi: 'लाडली योजना',
      gu: 'લાડલી યોજના'
    },
    description: {
      en: 'Financial assistance for education of girl child',
      hi: 'बालिका की शिक्षा के लिए वित्तीय सहायता',
      gu: 'બાળકીના શિક્ષણ માટે નાણાકીય સહાય'
    },
    benefit: '₹5000 annual support',
    category: 'Education',
    eligibilityStatus: 'eligible',
    eligibilityReasons: ['Girl child enrolled in school', 'Delhi resident'],
    imageUrl: '/schemes/ladli.jpg',
    targetGroup: 'Girl children',
    ageRange: '0-18 years',
    incomeLimit: '₹1 lakh annually',
    documents: ['Birth Certificate', 'School Certificate', 'Income Certificate'],
    applicationDeadline: 'Within 1 year of birth',
    beneficiaryCount: '10 lakh girls',
    officialWebsite: 'https://wcddel.in',
    launchYear: 2008
  },
  {
    id: 'ayush-wellness',
    title: {
      en: 'AYUSH Wellness Centers',
      hi: 'आयुष वेलनेस सेंटर',
      gu: 'આયુષ વેલનેસ સેન્ટર'
    },
    description: {
      en: 'Traditional medicine and wellness services',
      hi: 'पारंपरिक चिकित्सा और कल्याण सेवाएं',
      gu: 'પરંપરાગત દવા અને આરોગ્ય સેવાઓ'
    },
    benefit: 'Free AYUSH treatment',
    category: 'Health',
    eligibilityStatus: 'eligible',
    eligibilityReasons: ['Any health condition', 'Preference for traditional medicine'],
    imageUrl: '/schemes/ayush.jpg',
    targetGroup: 'All citizens',
    ageRange: 'All ages',
    incomeLimit: 'No limit',
    documents: ['Aadhaar Card', 'Medical Records if any'],
    applicationDeadline: 'Ongoing',
    beneficiaryCount: '5 crore beneficiaries',
    officialWebsite: 'https://ayush.gov.in',
    launchYear: 2018
  }
];

// Export additional utility functions
export const getSchemesByCategory = (category: string) => {
  return governmentSchemes.filter(scheme => scheme.category === category);
};

export const getSchemesByEligibility = (status: string) => {
  return governmentSchemes.filter(scheme => scheme.eligibilityStatus === status);
};

export const getSchemeById = (id: string) => {
  return governmentSchemes.find(scheme => scheme.id === id);
};

export const getAllCategories = () => {
  return [...new Set(governmentSchemes.map(scheme => scheme.category))];
};