import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  Home, 
  FileText, 
  MessageSquare, 
  User, 
  Menu,
  Wifi,
  WifiOff,
  Bell
} from 'lucide-react';
import govLogo from '@/assets/Group 142.png';

interface NavigationProps {
  userRole?: 'citizen' | 'officer' | 'admin';
  isOnline?: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({ userRole = 'citizen', isOnline = true }) => {
  const [userName, setUserName] = useState('');

  // Function to update user name from localStorage or event
  const updateUserName = (eventData?: any) => {
    if (eventData?.detail?.userData?.name) {
      setUserName(eventData.detail.userData.name);
      return;
    }
    
    if (typeof window !== 'undefined') {
      const savedData = localStorage.getItem('userProfile');
      if (savedData) {
        try {
          const userData = JSON.parse(savedData);
          setUserName(userData.name || '');
        } catch (e) {
          console.error('Error parsing user data:', e);
        }
      } else {
        setUserName('');
      }
    }
  };

  // Initial load and setup event listeners
  useEffect(() => {
    updateUserName();
    
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'userProfile') {
        updateUserName();
      }
    };

    // Add custom event listener for profile updates
    const handleProfileUpdate = (e: Event) => {
      updateUserName(e);
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('profileUpdated', handleProfileUpdate);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('profileUpdated', handleProfileUpdate);
    };
  }, []);
  const navRef = useRef<HTMLHeadingElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    if (navRef.current) {
      gsap.from(navRef.current, {
        y: -60,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
      });
    }
  }, []);
  useEffect(() => {
    if (isMobileMenuOpen && mobileMenuRef.current) {
      gsap.fromTo(
        mobileMenuRef.current,
        { y: -40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
      );
    }
  }, [isMobileMenuOpen]);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  const navItems = [
    { key: 'home', icon: Home, label: t('nav.home'), href: '/' },
    { key: 'schemes', icon: FileText, label: t('nav.schemes'), href: '/schemes' },
    { key: 'applications', icon: FileText, label: t('nav.applications'), href: '/applications' },
    { key: 'grievances', icon: MessageSquare, label: t('nav.grievances'), href: '/grievances' },
    { key: 'profile', icon: User, label: t('nav.profile'), href: '/profile' },
  ];

    return (
      <header ref={navRef} className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex flex-wrap items-center justify-between h-auto min-h-16 py-2 gap-y-2">
          {/* Logo & Title */}
          <div className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0 min-w-0">
            <div className="h-10 w-10 sm:h-12 sm:w-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg sm:text-xl">G</span>
            </div>
            <div className="flex flex-col justify-center ml-2 sm:ml-3 mr-4 sm:mr-8 min-w-0">
              <h1 className="text-base sm:text-xl font-bold text-foreground whitespace-nowrap truncate max-w-[120px] sm:max-w-none lg:max-w-[300px] xl:max-w-[400px] 2xl:max-w-[600px]">{t('brand.name')}</h1>
              <p className="text-[10px] sm:text-xs text-muted-foreground whitespace-nowrap truncate max-w-[120px] sm:max-w-none lg:max-w-[300px] xl:max-w-[400px] 2xl:max-w-[600px]">{t('brand.tagline')}</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2 sm:space-x-4 lg:space-x-6 flex-shrink-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Button
                  key={item.key}
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                  className="h-8 sm:h-9 px-2 sm:px-2 text-xs sm:text-sm"
                  asChild
                >
                  <Link to={item.href}>
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{item.label}</span>
                  </Link>
                </Button>
              );
            })}
          </nav>

          {/* Right Section */}
          <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
                        {isOnline ? (
              <Badge variant="outline" className="border-green-200 text-green-700 bg-green-50">
                <Wifi className="h-3 w-3 mr-1" />
                {t('status.online')}
              </Badge>
            ) : (
              <Badge variant="outline" className="border-red-200 text-red-700 bg-red-50">
                <WifiOff className="h-3 w-3 mr-1" />
                {t('status.offline')}
              </Badge>
            )}

            {/* Language Selector */}
            <div className="flex items-center space-x-1">
              <Select value={language} onValueChange={(value: 'en' | 'hi' | 'gu') => setLanguage(value)}>
                <SelectTrigger className="w-20 sm:w-28 h-8 sm:h-9 text-xs sm:text-sm border-gray-200 hover:border-blue-300 focus:border-blue-500">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en" className="flex items-center gap-2">
                    <span className="text-sm">🇺🇸</span>
                    <span>EN</span>
                  </SelectItem>
                  <SelectItem value="hi" className="flex items-center gap-2">
                    <span className="text-sm">🇮🇳</span>
                    <span>हिन्दी</span>
                  </SelectItem>
                  <SelectItem value="gu" className="flex items-center gap-2">
                    <span className="text-sm">🇮🇳</span>
                    <span>ગુજરાતી</span>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Notifications */}
            <Button variant="ghost" size="icon" className="h-8 w-8 sm:h-9 sm:w-9 relative hover:bg-blue-50">
              <Bell className="h-4 w-4" />
              <Badge className="absolute -top-1 -right-1 h-4 w-4 sm:h-5 sm:w-5 text-[10px] sm:text-xs bg-blue-600 hover:bg-blue-700">
                3
              </Badge>
            </Button>

            {/* User Avatar */}
            <div className="flex items-center space-x-2 min-w-0">
              <Avatar className="h-8 w-8 flex-shrink-0 border-2 border-blue-100">
                <AvatarFallback className="font-medium bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                  {(userName || 'U').charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <span 
                className="hidden sm:inline text-sm font-medium truncate max-w-[120px] text-gray-700"
                title={userName || 'User'}
              >
                {userName || 'User'}
              </span>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden h-8 w-8 sm:h-9 sm:w-9"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div ref={mobileMenuRef} className="md:hidden border-t bg-background shadow-lg rounded-b-xl">
              <nav className="container py-4 sm:py-6">
                <div className="grid grid-cols-1 gap-3">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.href;
                    return (
                      <Button
                        key={item.key}
                        variant={isActive ? "default" : "ghost"}
                        className="justify-start h-14 text-base font-semibold rounded-xl"
                        asChild
                      >
                        <Link to={item.href}>
                          <Icon className="h-5 w-5 mr-3" />
                          {item.label}
                        </Link>
                      </Button>
                    );
                  })}
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
    );
};
