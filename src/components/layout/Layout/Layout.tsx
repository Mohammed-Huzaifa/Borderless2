// Layout.tsx - FIXED
import React from 'react';
// Removed Navigation import
// import { Navigation } from '../Navigation';

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, className = '' }) => {
  return (
    <div className={`min-h-screen ${className}`}>
      {/* Removed global Navigation */}
      <main>
        {children}
      </main>
      {/* <Footer /> */}
    </div>
  );
};

export default Layout;
