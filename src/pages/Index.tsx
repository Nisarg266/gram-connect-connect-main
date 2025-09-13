import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { SchemeSection } from '@/components/SchemeSection';
import { useLanguage } from '@/contexts/LanguageContext';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Index = () => {
  const { t } = useLanguage();
  const footerRef = useRef(null);

  useEffect(() => {
    if (footerRef.current) {
      gsap.from(footerRef.current, {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation userRole="citizen" isOnline={true} />
      <main>
        <Hero />
        <SchemeSection />
      </main>
      
      {/* Footer */}
      <footer ref={footerRef} className="bg-gray-900 text-white py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">{t('brand.name')}</h3>
              <p className="text-gray-300 text-sm">
                {t('brand.description')}
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="/schemes" className="hover:text-white">{t('programs.all')}</a></li>
                <li><a href="/applications" className="hover:text-white">{t('applications.title')}</a></li>
                <li><a href="/grievances" className="hover:text-white">{t('support.title')}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="/help" className="hover:text-white">Help Center</a></li>
                <li><a href="/contact" className="hover:text-white">Contact Us</a></li>
                <li><a href="/faq" className="hover:text-white">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Access</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="/schemes" className="hover:text-white">{t('programs.all')}</a></li>
                <li><a href="/manager/login" className="hover:text-white">Manager Login</a></li>
                <li className="text-xs opacity-75">{t('language.select')}: EN | हिन्दी | ગુજરાતી</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
            © 2024 {t('brand.name')} - Digital India Initiative. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
