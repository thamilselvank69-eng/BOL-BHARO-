import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { VoiceAssistantWorkspace } from './pages/VoiceAssistantWorkspace';
import { RequirementsPage } from './pages/RequirementsPage';
import { FinalReviewPage } from './pages/FinalReviewPage';
import { ApplicationTrackerPage } from './pages/ApplicationTrackerPage';
import { AdminDashboard } from './pages/AdminDashboard';

export function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-slate-900 selection:bg-amber-200 selection:text-amber-900">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/assistant" element={<VoiceAssistantWorkspace />} />
              <Route path="/requirements" element={<RequirementsPage />} />
              <Route path="/review" element={<FinalReviewPage />} />
              <Route path="/tracker" element={<ApplicationTrackerPage />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>

          {/* Simple Accessible Footer */}
          <footer className="bg-slate-900 text-slate-400 text-xs py-8 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="font-bold text-slate-200">BOL BHARO — Your Voice. Your Documents. Your Control.</p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Designed for rural families, elderly citizens, and daily-wage workers in Tamil Nadu.
                </p>
              </div>
              <div className="flex items-center gap-6">
                <span>Zero Government OTP Collection</span>
                <span>Verified Official Sources</span>
                <span>Tamil & English Native</span>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
