import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import WhoWeAre from './components/sections/home/About/WhoWeAre';
import { InteractiveNarrative } from './components/sections/home/InteractiveNarrative';
import { StatsSection } from './components/sections/home/Stats';
import { FeaturedWorkCarousel } from './components/sections/home/FeaturedWork';
import { CtaSection } from './components/sections/home/CtaSection';
import AboutUsPage from './pages/AboutUsPage';
import ContactPage from './pages/Contact';
import Navigation from './components/layout/Navigation/Navigation'; // ✅ Add import

function HomePage() {
  return (
    <>
      {/* Hero Section with Navigation */}
      <section className="relative w-full h-[810px] overflow-hidden bg-black">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/assets/videos/stories-animation.mp4" type="video/mp4" />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/10"></div>

        {/* Navigation Bar inside Hero */}
        <Navigation className="top-6" />
      </section>

      {/* Rest of the sections */}
      <WhoWeAre />
      <InteractiveNarrative />
      <StatsSection />
      <FeaturedWorkCarousel />
      <CtaSection />
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
