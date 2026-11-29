import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import {
  CheckCircle2,
  Clock,
  FileText,
  AlertCircle,
  ExternalLink,
  Search,
  Calendar,
  Volume2
} from 'lucide-react';
import { ttsAdapter } from '../services/voice/ttsAdapter';

interface TrackerRecord {
  id: string;
  serviceName: { en: string; ta: string };
  referenceNumber: string;
  appliedDate: string;
  status: 'SUBMITTED' | 'UNDER_REVIEW' | 'ADDITIONAL_DOCS_NEEDED' | 'APPROVED' | 'REJECTED';
  remarks: { en: string; ta: string };
  isDemoData: boolean;
}

export const ApplicationTrackerPage: React.FC = () => {
  const { language } = useLanguage();
  const [records, setRecords] = useState<TrackerRecord[]>([]);

  useEffect(() => {
    // Check if there is an active draft submitted
    const saved = localStorage.getItem('bol_bharo_active_draft');
    const demoItems: TrackerRecord[] = [
      {
        id: 'rec-1',
        serviceName: {
          en: 'Income Certificate (REV-103)',
          ta: 'வருமானச் சான்றிதழ் (REV-103)',
        },
        referenceNumber: 'TN-REV-2026-98124901',
        appliedDate: '2026-05-18',
        status: 'UNDER_REVIEW',
        remarks: {
          en: 'Under verification with Village Administrative Officer (VAO), Thirumangalam taluk.',
          ta: 'திருமங்கலம் கிராம நிர்வாக அலுவலர் (VAO) ஆய்வில் உள்ளது.',
        },
        isDemoData: true,
      },
      {
        id: 'rec-2',
        serviceName: {
          en: 'Community Certificate (REV-101)',
          ta: 'சாதிச் சான்றிதழ் (REV-101)',
        },
        referenceNumber: 'TN-REV-2026-44109283',
        appliedDate: '2026-04-02',
        status: 'APPROVED',
        remarks: {
          en: 'Application approved by Tahsildar. Digital copy ready for download.',
          ta: 'வட்டாட்சியரால் அங்கீகரிக்கப்பட்டது. டிஜிட்டல் சான்றிதழ் தயார்.',
        },
        isDemoData: true,
      },
    ];

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.referenceNumber) {
          demoItems.unshift({
            id: parsed.id,
            serviceName: {
              en: 'Income Certificate (REV-103)',
              ta: 'வருமானச் சான்றிதழ் (REV-103)',
            },
            referenceNumber: parsed.referenceNumber,
            appliedDate: new Date().toISOString().split('T')[0],
            status: 'SUBMITTED',
            remarks: {
              en: 'Application submitted to TN e-Sevai portal queue. Pending VAO assignment.',
              ta: 'TN e-Sevai வரிசையில் சமர்ப்பிக்கப்பட்டது. VAO ஒதுக்கீட்டிற்கு காத்திருக்கிறது.',
            },
            isDemoData: false,
          });
        }
      } catch (e) {
        // ignore
      }
    }

    setRecords(demoItems);
  }, []);

  const handleSpeakStatus = (rec: TrackerRecord) => {
    const textEn = `Status for reference ${rec.referenceNumber}: ${rec.status.replace('_', ' ')}. ${rec.remarks.en}`;
    const textTa = `விண்ணப்ப எண் ${rec.referenceNumber} நிலை: ${rec.status}. ${rec.remarks.ta}`;
    ttsAdapter.speak(language === 'ta' ? textTa : textEn, language);
  };

  const getStatusBadge = (status: TrackerRecord['status']) => {
    switch (status) {
      case 'APPROVED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{language === 'ta' ? 'அங்கீகரிக்கப்பட்டது' : 'Approved'}</span>
          </span>
        );
      case 'UNDER_REVIEW':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
            <Clock className="w-3.5 h-3.5" />
            <span>{language === 'ta' ? 'ஆய்வில் உள்ளது' : 'Under Review'}</span>
          </span>
        );
      case 'SUBMITTED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
            <Clock className="w-3.5 h-3.5" />
            <span>{language === 'ta' ? 'சமர்ப்பிக்கப்பட்டது' : 'Submitted'}</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-800">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{status}</span>
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900">
            {language === 'ta' ? 'விண்ணப்ப நிலை கண்காணிப்பாளர்' : 'Application Status Tracker'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {language === 'ta'
              ? 'உங்கள் தயாரித்த விண்ணப்பங்களின் நிலையை குரல் மூலமும் திரையிலும் சரிபார்க்கலாம்.'
              : 'Track the status of your prepared and submitted government applications.'}
          </p>
        </div>

        {/* Tracker List */}
        <div className="space-y-4">
          {records.map((rec) => (
            <div
              key={rec.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-slate-900 text-lg">
                      {rec.serviceName[language]}
                    </h3>
                    {rec.isDemoData && (
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 border border-slate-200">
                        Demo Simulation
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-mono font-bold text-slate-600">
                    Ref: <span className="text-slate-900">{rec.referenceNumber}</span>
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {getStatusBadge(rec.status)}
                  <button
                    onClick={() => handleSpeakStatus(rec)}
                    className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors"
                    title="Speak status aloud"
                  >
                    <Volume2 className="w-4 h-4 text-teal-700" />
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-700 flex items-start gap-3">
                <FileText className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                <p>{rec.remarks[language]}</p>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>
                    {language === 'ta' ? 'விண்ணப்பித்த தேதி:' : 'Applied Date:'} {rec.appliedDate}
                  </span>
                </div>
                <a
                  href="https://tnesevai.tn.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-teal-700 font-bold hover:underline"
                >
                  <span>TN e-Sevai Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
