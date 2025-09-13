import { SchemeCard } from './SchemeCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';
import { Search, Filter, Star } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import farmerPensionImage from '@/assets/scheme-farmer-pension.jpg';
import scholarshipImage from '@/assets/scheme-scholarship.jpg';
import healthcareImage from '@/assets/scheme-healthcare.jpg';
gsap.registerPlugin(ScrollTrigger);

export const SchemeSection: React.FC = () => {
  const container = useRef(null);
  const headerRef = useRef(null);
  const summaryRef = useRef(null);
  const cardsRef = useRef(null);
  useGSAP(() => {
    // Header animation
    if (headerRef.current) {
      gsap.from(headerRef.current, {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      });
    }
    // Eligibility summary animation
    if (summaryRef.current) {
      gsap.from(summaryRef.current.children, {
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: summaryRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    }
    // Cards animation
    if (cardsRef.current) {
      gsap.from(cardsRef.current.children, {
        scale: 0.95,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      });
    }
  }, { scope: container });
  useEffect(() => {
    const cards = document.querySelectorAll('.scheme-card');
    gsap.from(cards, {
      scale: 0.95,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: 'power3.out',
    });
  }, []);

  const { t } = useLanguage();

  // Mock scheme data with eligibility
  const schemes = [
    {
      id: 'farmer-pension',
      title: t('scheme.farmer_pension.title'),
      description: t('scheme.farmer_pension.desc'),
      benefit: t('scheme.farmer_pension.benefit'),
      category: 'Agriculture',
      eligibilityStatus: 'eligible' as const,
      eligibilityReasons: [
        t('eligibility.age_requirement'),
        t('eligibility.income_limit')
      ],
      imageUrl: farmerPensionImage,
    },
    {
      id: 'scholarship',
      title: t('scheme.scholarship.title'),
      description: t('scheme.scholarship.desc'),
      benefit: t('scheme.scholarship.benefit'),
      category: 'Education',
      eligibilityStatus: 'partially-eligible' as const,
      eligibilityReasons: [
        t('eligibility.education_requirement'),
        'Family income verification pending'
      ],
      imageUrl: scholarshipImage,
    },
    {
      id: 'healthcare',
      title: t('scheme.healthcare.title'),
      description: t('scheme.healthcare.desc'),
      benefit: t('scheme.healthcare.benefit'),
      category: 'Health',
      eligibilityStatus: 'not-eligible' as const,
      eligibilityReasons: [
        'Already enrolled in another health scheme',
        'Income exceeds eligibility limit'
      ],
      imageUrl: healthcareImage,
    },
  ];

  return (
  <section className="py-16 px-4" ref={container}>
      <div className="container">
          {/* Header */}
          <div className="text-center mb-12" ref={headerRef}>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Star className="h-4 w-4" />
              {t('programs.featured')}
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              {t('programs.featured')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover government programs tailored to your profile and needs
            </p>
          </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 max-w-4xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder={t('common.search')}
              className="pl-10 h-12"
            />
          </div>
          <Select>
            <SelectTrigger className="w-full sm:w-48 h-12">
              <SelectValue placeholder={t('programs.categories')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="agriculture">Agriculture</SelectItem>
              <SelectItem value="education">Education</SelectItem>
              <SelectItem value="health">Health</SelectItem>
              <SelectItem value="employment">Employment</SelectItem>
              <SelectItem value="housing">Housing</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="h-12 px-6">
            <Filter className="h-4 w-4 mr-2" />
            {t('common.filter')}
          </Button>
        </div>

        {/* Eligibility Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 max-w-4xl mx-auto" ref={summaryRef}>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">2</div>
            <div className="text-sm text-green-600">{t('program.status.eligible')}</div>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600 mb-1">1</div>
            <div className="text-sm text-yellow-600">{t('program.status.partial')}</div>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-red-600 mb-1">1</div>
            <div className="text-sm text-red-600">{t('program.status.not_eligible')}</div>
          </div>
        </div>

        {/* Scheme Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12" ref={cardsRef}>
          {schemes.map((scheme) => (
            <SchemeCard
              key={scheme.id}
              {...scheme}
              className="scheme-card hover:scale-105 transition-transform duration-300"
            />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button size="lg" variant="outline" onClick={() => window.location.href = '/schemes'}>
            View All {schemes.length + 97} Programs
          </Button>
        </div>
      </div>
    </section>
  );
};