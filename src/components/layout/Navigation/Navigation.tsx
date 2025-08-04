import React, { useState, useEffect } from 'react';
import { MenuIcon, CloseIcon } from '../../ui/Button/Icons';

interface NavigationProps {
  className?: string;
}

const Navigation: React.FC<NavigationProps> = ({ className = '' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const menuItems = [
    { label: 'ABOUT', href: '/about' },
    { label: 'PORTFOLIO', href: '/portfolio' },
    { label: 'CONTACT', href: '/contact' }
  ];

  return (
    <>
      {/* Navigation Bar - Desktop and Mobile */}
      <nav
        className={`
          z-50
          w-full
          flex
          justify-center
          mt-6 md:mt-10
          px-4 md:px-0
          ${className}
        `}
      >
        <div
          className={`
            relative
            flex
            items-center
            justify-between
            w-full max-w-[1200px]
            h-[56px] md:h-[68px]
            bg-[#222222]/60
            backdrop-blur-md
            rounded-full
            shadow-none
            px-4 md:px-6
          `}
        >
          {/* Logo - Both Desktop and Mobile */}
          <a
            href="/"
            aria-label="Home"
            className="flex flex-col justify-center select-none pl-2 pr-4 md:pr-6"
            style={{
              color: '#FFFFFF',
              fontFamily: 'Switzer, sans-serif',
              fontWeight: 400,
              fontSize: window.innerWidth >= 768 ? 18 : 14,
              lineHeight: 1.05,
              letterSpacing: 0.5
            }}
          >
            <span style={{ display: 'block', lineHeight: 1 }}>BORDERLESS</span>
            <span style={{ display: 'block', lineHeight: 1 }}>CREATIVES</span>
          </a>

          {/* Desktop Menu - Shows ONLY on desktop (md and above) */}
          <div className="hidden md:flex items-center gap-[8px] h-full">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`
                  text-[#E8E8E8] font-medium
                  text-[16px] font-switzer
                  leading-[1.2]
                  px-[16px]
                  h-[36px]
                  flex items-center
                  rounded-full
                  whitespace-nowrap
                  transition-all duration-300 ease-out
                  hover:bg-[#1A1A1A] hover:text-[#E8E8E8]
                `}
                style={{
                  fontFamily: 'Switzer, sans-serif',
                  fontWeight: 500,
                  minHeight: 36,
                  lineHeight: '120%'
                }}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button - Shows ONLY on mobile (below md breakpoint) */}
          <button
            onClick={toggleMobileMenu}
            className="flex md:hidden text-[#E8E8E8] p-2 rounded-full transition-all duration-300 ease-out hover:bg-white/10 hover:text-white"
            aria-label="Toggle mobile menu"
            style={{
              width: 40,
              height: 40,
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {isMobileMenuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Small Mobile Menu Dropdown - According to your screenshot dimensions */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] md:hidden">
          {/* Semi-transparent backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={toggleMobileMenu}
          />
          
          {/* Small menu dropdown positioned at the top */}
          <div className="relative w-full flex justify-center mt-6 px-4">
            <div 
              className="w-full max-w-[1200px] relative"
            >
              {/* Navigation bar (same as main nav) */}
              <div
                className="flex items-center justify-between w-full h-[56px] bg-[#222222]/60 backdrop-blur-md rounded-full px-4"
              >
                {/* Logo in dropdown */}
                <a
                  href="/"
                  aria-label="Home"
                  className="flex flex-col justify-center select-none pl-2 pr-4"
                  style={{
                    color: '#FFFFFF',
                    fontFamily: 'Switzer, sans-serif',
                    fontWeight: 400,
                    fontSize: 14,
                    lineHeight: 1.05,
                    letterSpacing: 0.5
                  }}
                >
                  <span style={{ display: 'block', lineHeight: 1 }}>BORDERLESS</span>
                  <span style={{ display: 'block', lineHeight: 1 }}>CREATIVES</span>
                </a>

                {/* Close button */}
                <button
                  onClick={toggleMobileMenu}
                  className="text-[#E8E8E8] p-2 rounded-full transition-all duration-300 ease-out hover:bg-white/10 hover:text-white"
                  aria-label="Close mobile menu"
                  style={{
                    width: 40,
                    height: 40,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>
              
              {/* Small dropdown menu container - positioned below nav bar */}
              <div 
                className="absolute top-full left-0 right-0 mt-2"
                style={{
                  maxWidth: '100%'
                }}
              >
                <div 
                  className="bg-[#222222]/90 backdrop-blur-md rounded-3xl p-6 mx-4"
                  style={{
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)'
                  }}
                >
                  {/* Menu items in small dropdown */}
                  <div className="flex flex-col space-y-4">
                    {menuItems.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={toggleMobileMenu}
                        className="text-white text-center py-3 rounded-lg transition-all duration-300 ease-out hover:bg-[#E5E5E5] hover:text-[#1A1A1A]"
                        style={{
                          fontFamily: 'Switzer, sans-serif',
                          fontSize: '18px',
                          fontWeight: 400,
                          lineHeight: '120%',
                          letterSpacing: '0.02em'
                        }}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
