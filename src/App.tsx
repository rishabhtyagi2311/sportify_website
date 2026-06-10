import React from 'react';
import { Activity } from 'lucide-react';
import HeroSection from './components/overview';
import SportsVerseSection from './components/footballFeature';
import AcademySection from './components/academy';
import VenueSection from './components/venueFeature';
import sportifyLogo from './assets/sportify_name.png';

export default function App() {
  // Smooth scroll handler
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll to top for the logo
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans overflow-x-hidden">
      
      {/* --- PREMIUM NAVBAR --- */}
      {/* Changed to white, added hover:bg-white/40 and backdrop-blur for the transparent hover effect */}
      <nav className="fixed top-0 left-0 right-0 h-24 z-50 bg-white border-b border-slate-200 transition-all duration-500 ease-in-out ">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          
          {/* 1. Logo (Clicking it takes you to the top) */}
          <div onClick={scrollToTop} className="flex-shrink-0 cursor-pointer flex items-center">
            {/* Increased height (h-16 to h-20) which will automatically scale up the horizontal width */}
            <img 
              src={sportifyLogo} 
              alt="Sportify" 
              className="h-16 md:h-20 w-auto object-contain drop-shadow-sm" 
            />
          </div>

          {/* 2. Center Navigation Links */}
          {/* Changed text color to dark slate so it's visible on the white navbar */}
          <div className="hidden md:flex items-center gap-10">
            <button 
              onClick={() => scrollToSection('football')}
              className="text-sm font-bold text-slate-800 hover:text-green-600 transition-colors uppercase tracking-wider cursor-pointer"
            >
              Football
            </button>
            <button 
              onClick={() => scrollToSection('academy')}
              className="text-sm font-bold text-slate-800 hover:text-green-600 transition-colors uppercase tracking-wider cursor-pointer"
            >
              Academy
            </button>
            <button 
              onClick={() => scrollToSection('venues')}
              className="text-sm font-bold text-slate-800 hover:text-green-600 transition-colors uppercase tracking-wider cursor-pointer"
            >
              Venues
            </button>
          </div>

        </div>
      </nav>

      {/* --- MAIN SECTIONS WITH IDs --- */}
      {/* Added pt-24 so the content isn't hidden behind the newly enlarged navbar */}
      <main className="pt-24">
        <div id="overview">
          <HeroSection />
        </div>
        
        <div id="football">
          <SportsVerseSection />
        </div>
        
        <div id="academy">
          <AcademySection />
        </div>
        
        <div id="venues">
          <VenueSection />
        </div>
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-[#050505] py-12 px-6 border-t border-slate-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 cursor-pointer" onClick={scrollToTop}>
            <Activity className="w-6 h-6 text-green-500" />
            <span className="text-xl font-black text-white tracking-widest">SPORTIFY</span>
          </div>
          <p className="text-slate-500 text-sm">© 2026 Sportify. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-slate-400">
            <a href="#" className="hover:text-green-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-green-500 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

    </div>
  );
}