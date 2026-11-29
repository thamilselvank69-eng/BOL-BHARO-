import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mic, Shield, FileText, CheckCircle2, Globe, Settings } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Navbar: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const location = useLocation();

  const toggleLanguage = () => {
    setLanguage(language === 'ta' ? 'en' : 'ta');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-slate-900 via-teal-900 to-amber-600 flex items-center justify-center text-white shadow-md shadow-amber-500/10 group-hover:scale-105 transition-transform">
              <Mic className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tight text-slate-900">BOL BHARO</span>
                <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                  {language === 'ta' ? 'தமிழ்நாடு முன்னோடி' : 'TN Pilot'}
                </span>
              </div>
              <p className="text-xs font-medium text-slate-500">
                {language === 'ta' ? 'உங்கள் குரல். உங்கள் ஆவணங்கள். உங்கள் கட்டுப்பாடு.' : 'Your Voice. Your Documents. Your Control.'}
              </p>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/assistant"
              className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
                location.pathname === '/assistant' ? 'text-amber-600' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>{language === 'ta' ? 'குரல் உதவியாளர்' : 'Voice Assistant'}</span>
            </Link>

            <Link
              to="/requirements"
              className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
                location.pathname === '/requirements' ? 'text-amber-600' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>{language === 'ta' ? 'தேவையான ஆவணங்கள்' : 'Requirements'}</span>
            </Link>

            <Link
              to="/tracker"
              className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
                location.pathname === '/tracker' ? 'text-amber-600' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{language === 'ta' ? 'விண்ணப்ப நிலை' : 'Application Tracker'}</span>
            </Link>

            <Link
              to="/admin"
              className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 transition-colors ${
                location.pathname === '/admin' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>
          </nav>

          {/* Right Action: Language Switch & Trust Badge */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold border border-slate-300 transition-all cursor-pointer"
              aria-label="Toggle language between Tamil and English"
            >
              <Globe className="w-4 h-4 text-teal-700" />
              <span>{language === 'ta' ? 'English' : 'தமிழ்'}</span>
            </button>

            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-medium">
              <Shield className="w-3.5 h-3.5 text-teal-600" />
              <span>{language === 'ta' ? 'OTP சேகரிக்கப்படாது' : 'Zero OTP Collected'}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
