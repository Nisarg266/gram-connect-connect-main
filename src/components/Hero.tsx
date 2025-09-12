import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowRight, Search, TrendingUp, Users, Shield } from 'lucide-react';
import heroImage from '@/assets/gramseva-hero.jpg';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Hero: React.FC = () => {

  function apiCall() {
    fetch('https://api.data.gov.in/resource/9a362ec2-2cfc-4e08-8c74-7926b2159a69?api-key=579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b&format=xml').then((data) => {
      data.json()
    }).then((data) => {
      console.log(data);
    })
  }

  const container = useRef(null);
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: {
      trigger: container.current,
      start: "top 80%",
      toggleActions: "play none none none"
    }});

    // Background
    tl.fromTo(
      ".box",
      { opacity: 1, scale: 0.95 },
      { opacity: 0.15, scale: 1, duration: 1.2 },
      0
    );

    // Title
    tl.from(".hero-title", {
      y: 60,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
    }, 0.2);

    // Subtitle
    tl.from(".hero-subtitle", {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    }, 0.4);

    // Stats
    tl.from(".hero-stat", {
      y: 40,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
    }, 0.6);

    // Buttons (target actual DOM nodes)
    if (container.current) {
      const btns = container.current.querySelectorAll('.hero-btn');
      if (btns.length > 0) {
        tl.from(btns, {
          y: 30,
          opacity: 0,
          stagger: 0.1,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "opacity,transform"
        }, 0.8);
      }
    }
    // Hero image
    tl.from(".hero-img", {
      x: 80,
      opacity: 0,
      duration: 1.2,
    }, 0.8);

    // Floating elements
    tl.from(".hero-float", {
      scale: 0.7,
      opacity: 0,
      stagger: 0.2,
      duration: 0.9,
      ease: "elastic.out(1, 0.5)",
    }, 1.5);
  }, { scope: container, dependencies: [] });

  useEffect(() => {
    const btns = document.querySelectorAll('.hero-btn');
    btns.forEach(btn => {
      btn.addEventListener('mouseenter', () => {
        gsap.to(btn, { scale: 1.08, duration: 0.2 });
      });
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { scale: 1, duration: 0.2 });
      });
    });
    return () => {
      btns.forEach(btn => {
        btn.removeEventListener('mouseenter', () => {});
        btn.removeEventListener('mouseleave', () => {});
      });
    };
  }, []);

  
  const { t } = useLanguage();

  return (
  <section className="relative py-20 px-4 bg-gradient-hero overflow-hidden" ref={container}>
      {/* Background Pattern */}
  <div className="absolute inset-0 opacity-10 box">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] bg-repeat" />
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 bg-primary-muted text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Shield className="h-4 w-4" />
                {t('hero.initiative')}
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-primary-foreground mb-4 leading-tight hero-title">
                {t('hero.title')}
              </h1>
              <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed hero-subtitle">
                {t('hero.subtitle')}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center hero-stat">
                <div className="text-2xl font-bold text-primary-foreground">100+</div>
                <div className="text-sm text-primary-foreground/80">{t('hero.active_schemes')}</div>
              </div>
              <div className="text-center hero-stat">
                <div className="text-2xl font-bold text-primary-foreground">10L+</div>
                <div className="text-sm text-primary-foreground/80">{t('hero.citizens_served')}</div>
              </div>
              <div className="text-center hero-stat">
                <div className="text-2xl font-bold text-primary-foreground">98%</div>
                <div className="text-sm text-primary-foreground/80">{t('hero.success_rate')}</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="xl" variant="secondary" className="group hero-btn">
                <Search className="h-5 w-5 mr-2" />
                {t('hero.cta')}
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="xl" variant="outline" className="border-primary-foreground text-black hover:bg-primary-foreground hover:text-black hero-btn">
                <TrendingUp className="h-5 w-5 mr-2" />
                {t('hero.check_eligibility')}
              </Button>
            </div>

            {/* Quick Actions */}
            <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
              <Button size="sm" variant="ghost" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 hero-btn">
                <Users className="h-4 w-4 mr-2" />
                {t('hero.popular_schemes')}
              </Button>
              <Button size="sm" variant="ghost" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 hero-btn">
                {t('hero.track_application')}
              </Button>
              <Button size="sm" variant="ghost" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 hero-btn">
                {t('hero.report_issue')}
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-elevated hero-img">
              <img 
                src={heroImage} 
                alt="Citizens using digital government services"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary/20 rounded-full backdrop-blur-sm border border-secondary-foreground/20 flex items-center justify-center hero-float">
              <Shield className="h-8 w-8 text-secondary" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-accent/20 rounded-full backdrop-blur-sm border border-accent-foreground/20 flex items-center justify-center hero-float">
              <TrendingUp className="h-6 w-6 text-accent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};