import React, { useState, useEffect } from 'react';
import { Menu, User, Sun, Moon } from 'lucide-react';
import SideMenu from './SideMenu';
import AuthModal from './AuthModal';
import CustomerDashboard from './CustomerDashboard';
import { UserProfile } from '../types';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  
  // Theme state
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);

    // Initialize theme based on localStorage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogin = (loggedInUser: UserProfile) => {
    setUser(loggedInUser);
    setShowAuthModal(false);
    setShowDashboard(true); // Open dashboard immediately after login
  };

  const handleLogout = () => {
    setUser(null);
    setShowDashboard(false);
    // Optional: localStorage.removeItem('lastUser');
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.pushState(null, '', '/');
  };

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-center h-[70px] px-4 transition-all duration-500 
        ${isScrolled 
          ? 'backdrop-blur-md bg-white/40 dark:bg-black/40 border-b border-white/20 dark:border-white/10 shadow-sm supports-[backdrop-filter]:bg-white/20' 
          : 'bg-transparent border-transparent shadow-none'}`}
      >
        <div className="w-full max-w-[520px] h-full flex items-center justify-between relative">
          
          {/* Left Side: Login Button */}
          <div className="z-20 flex items-center">
             {user ? (
               <button 
                 onClick={() => setShowDashboard(true)}
                 className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold transition-all ${isScrolled ? 'bg-brand/10 text-brand dark:text-white dark:bg-white/10' : 'bg-white/20 text-white backdrop-blur-md border border-white/30'}`}
               >
                 <div className="w-5 h-5 rounded-full bg-gold flex items-center justify-center text-brand">
                    <User size={12} />
                 </div>
                 <span>ملفي</span>
               </button>
             ) : (
               <button 
                 onClick={() => setShowAuthModal(true)}
                 className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${isScrolled ? 'bg-brand text-gold shadow-md' : 'bg-white text-brand shadow-lg'}`}
               >
                 <User size={13} />
                 <span>دخول / تسجيل</span>
               </button>
             )}
          </div>

          {/* Center: Logo */}
          <a href="/" onClick={handleLogoClick} className="absolute left-1/2 -translate-x-1/2 transition-opacity hover:opacity-90 flex items-center z-10">
            <img 
              src="https://j.top4top.io/p_36106srws0.png" 
              alt="Rifans Financial" 
              className="h-[32px] object-contain drop-shadow-sm transition-all duration-300"
            />
          </a>

          {/* Right Side: Theme Toggle & Menu Button */}
          <div className="flex items-center gap-2 z-20">
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors ${
                 isScrolled ? 'text-brand dark:text-gold hover:bg-black/5 dark:hover:bg-white/10' : 'text-white hover:bg-white/10'
              }`}
              aria-label="تبديل المظهر"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button 
              onClick={() => setIsMenuOpen(true)}
              className={`p-2 rounded-full transition-colors ${
                 isScrolled ? 'text-brand dark:text-gold hover:bg-black/5 dark:hover:bg-white/10' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Open Menu"
            >
              <Menu size={26} />
            </button>
          </div>

        </div>
      </header>

      <SideMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      
      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)} 
          onLogin={handleLogin} 
        />
      )}

      {showDashboard && user && (
        <CustomerDashboard 
          user={user} 
          onClose={() => setShowDashboard(false)} 
          onLogout={handleLogout} 
        />
      )}
    </>
  );
};

export default Header;