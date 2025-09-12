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
      <footer ref={footerRef} className="bg-primary text-primary-foreground py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">GRAMSEVA</h3>
              <p className="text-primary-foreground/80 text-sm">
                {t('footer.empowering')}
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t('footer.quick_links')}</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li><a href="/public-schemes" className="hover:text-primary-foreground">{t('footer.view_schemes')}</a></li>
                <li><a href="/applications" className="hover:text-primary-foreground">{t('footer.track_application')}</a></li>
                <li><a href="/grievances" className="hover:text-primary-foreground">{t('footer.lodge_complaint')}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t('footer.support')}</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li><a href="/help" className="hover:text-primary-foreground">{t('footer.help_center')}</a></li>
                <li><a href="/contact" className="hover:text-primary-foreground">{t('footer.contact_us')}</a></li>
                <li><a href="/faq" className="hover:text-primary-foreground">{t('footer.faq')}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t('footer.access')}</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li><a href="/public-schemes" className="hover:text-primary-foreground">{t('footer.public_schemes')}</a></li>
                <li><a href="/manager/login" className="hover:text-primary-foreground">{t('footer.manager_login')}</a></li>
                <li className="text-xs opacity-75">{t('footer.available_languages')}</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/80">
            © 2024 GRAMSEVA - Government of India. {t('footer.rights_reserved')}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
