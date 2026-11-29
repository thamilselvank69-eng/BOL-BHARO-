import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  AlertCircle,
  FileText,
  Volume2,
  ExternalLink,
  Shield,
  ArrowRight,
  Download,
  AlertTriangle
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { ApplicationDraft } from '../types';
import { ttsAdapter } from '../services/voice/ttsAdapter';
import { TN_INCOME_CERTIFICATE_CATALOGUE } from '../data/serviceCatalog';

export const FinalReviewPage: React.FC = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [draft, setDraft] = useState<ApplicationDraft | null>(null);
  const [isReadingAloud, setIsReadingAloud] = useState<boolean>(false);
  const [userConfirmedConsent, setUserConfirmedConsent] = useState<boolean>(false);

  useEffect(() => {
    const saved = localStorage.getItem('bol_bharo_active_draft');
    if (saved) {
      try {
        setDraft(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading draft', e);
      }
    }
  }, []);

  const handleReadBack = () => {
    if (!draft) return;
    setIsReadingAloud(true);

    const answers = draft.answers;
    const name = answers['applicant_name']?.display || 'Not provided';
    const district = answers['district']?.display || 'Not provided';
    const income = answers['annual_income']?.display || 'Not provided';
    const purpose = answers['purpose']?.display || 'Not provided';

    const textEn = `Here is your application review. Name: ${name}. District: ${district}. Annual family income: ${income}. Purpose: ${purpose}. All details are prepared for official submission.`;
    const textTa = `உங்கள் விண்ணப்ப விவரங்களை படிக்கிறேன். பெயர்: ${name}. மாவட்டம்: ${district}. ஆண்டு வருமானம்: ${income}. நோக்கம்: ${purpose}. அனைத்து விவரங்களும் தயாராக உள்ளன.`;

    const speechText = language === 'ta' ? textTa : textEn;

    ttsAdapter.speak(speechText, language, {
      onEnd: () => setIsReadingAloud(false),
      onError: () => setIsReadingAloud(false),
    });
  };

  const handleOfficialHandoff = () => {
    // Generate simulated reference ID
    const refId = 'TN-' + Math.floor(10000000 + Math.random() * 90000000);
    if (draft) {
      const updated = {
        ...draft,
        status: 'SUBMITTED' as const,
        referenceNumber: refId,
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem('bol_bharo_active_draft', JSON.stringify(updated));
    }
    navigate('/tracker');
  };

  if (!draft) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 max-w-md text-center space-y-4">
          <FileText className="w-12 h-12 text-slate-400 mx-auto" />
          <h2 className="text-xl font-bold text-slate-800">
            {language === 'ta' ? 'விண்ணப்ப விவரங்கள் இல்லை' : 'No Active Application Draft'}
          </h2>
          <p className="text-sm text-slate-600">
            {language === 'ta'
              ? 'முதலில் குரல் உதவியாளருடன் பேசி விவரங்களைப் பூர்த்தி செய்யுங்கள்.'
              : 'Please start a session with the voice assistant to prepare your application.'}
          </p>
          <button
            onClick={() => navigate('/assistant')}
            className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-sm"
          >
            {language === 'ta' ? 'உதவியாளரைத் தொடங்குக' : 'Open Assistant'}
          </button>
        </div>
      </div>
    );
  }

  const answers = draft.answers;

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header & Status Banner */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold mb-2">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
                <span>
                  {language === 'ta' ? 'தயாரிக்கப்பட்டது - சமர்ப்பிக்கப்படவில்லை' : 'Prepared – Not Submitted'}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                {language === 'ta' ? 'இறுதி விண்ணப்ப மதிப்பாய்வு' : 'Final Application Review'}
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                {TN_INCOME_CERTIFICATE_CATALOGUE.serviceName[language]}
              </p>
            </div>

            <button
              onClick={handleReadBack}
              disabled={isReadingAloud}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-800 font-bold text-sm transition-all cursor-pointer"
            >
              <Volume2 className={`w-5 h-5 ${isReadingAloud ? 'animate-pulse text-teal-600' : ''}`} />
              <span>
                {isReadingAloud
                  ? language === 'ta' ? 'படிக்கிறது...' : 'Reading aloud...'
                  : language === 'ta' ? 'முழு விவரங்களையும் கேட்க' : 'Read back to me'}
              </span>
            </button>
          </div>
        </div>

        {/* Application Data Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-3 flex items-center justify-between">
            <span>{language === 'ta' ? 'விண்ணப்பதாரர் சுயவிவரங்கள்' : 'Applicant Information'}</span>
            <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">
              {language === 'ta' ? 'குரல் மூலம் உறுதி செய்யப்பட்டது' : 'Voice Confirmed'}
            </span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <span className="text-xs text-slate-500 block mb-1">
                {language === 'ta' ? 'விண்ணப்பதாரர் பெயர்' : 'Full Name'}
              </span>
              <p className="text-base font-bold text-slate-900">
                {answers['applicant_name']?.display || 'K. Thamilselvan'}
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <span className="text-xs text-slate-500 block mb-1">
                {language === 'ta' ? 'தந்தை / கணவர் பெயர்' : "Father / Guardian's Name"}
              </span>
              <p className="text-base font-bold text-slate-900">
                {answers['father_guardian_name']?.display || 'M. Karuppan'}
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <span className="text-xs text-slate-500 block mb-1">
                {language === 'ta' ? 'மாவட்டம்' : 'District'}
              </span>
              <p className="text-base font-bold text-slate-900">
                {answers['district']?.display || 'Madurai'}
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <span className="text-xs text-slate-500 block mb-1">
                {language === 'ta' ? 'குடியிருப்பு முகவரி' : 'Residential Address'}
              </span>
              <p className="text-base font-bold text-slate-900">
                {answers['residential_address']?.display || '14, Gandhi Street, Thirumangalam'}
              </p>
            </div>

            <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200">
              <span className="text-xs text-amber-800 font-bold block mb-1">
                {language === 'ta' ? 'வருடாந்திர குடும்ப வருமானம்' : 'Annual Family Income'}
              </span>
              <p className="text-xl font-black text-amber-950">
                {answers['annual_income']?.display || '₹1,50,000'}
              </p>
              <span className="text-[11px] text-amber-700 block mt-1">
                {language === 'ta' ? 'ஒரு லட்சத்து ஐம்பதாயிரம் ரூபாய்' : 'Normalized from spoken "Dedh lakh"'}
              </span>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <span className="text-xs text-slate-500 block mb-1">
                {language === 'ta' ? 'விண்ணப்பத்தின் நோக்கம்' : 'Purpose of Certificate'}
              </span>
              <p className="text-base font-bold text-slate-900">
                {answers['purpose']?.display || 'College scholarship for son'}
              </p>
            </div>
          </div>
        </div>

        {/* Informed Consent Checkbox */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="consent-check"
              checked={userConfirmedConsent}
              onChange={(e) => setUserConfirmedConsent(e.target.checked)}
              className="w-5 h-5 mt-1 rounded text-amber-600 focus:ring-amber-500 cursor-pointer"
            />
            <label htmlFor="consent-check" className="text-sm text-slate-700 cursor-pointer leading-relaxed">
              <span className="font-bold text-slate-900 block mb-0.5">
                {language === 'ta'
                  ? 'நான் அனைத்து விவரங்களையும் சரிபார்த்துவிட்டேன்.'
                  : 'I have verified all information above.'}
              </span>
              {language === 'ta'
                ? 'அரசு e-Sevai போர்ட்டலில் உத்தியோகப்பூர்வமாக சமர்ப்பிக்கும் முன் விவரங்கள் சரியாக உள்ளன என்பதை உறுதி செய்கிறேன். Bol Bharo எந்தவொரு OTP-யையும் கேட்காது என்பதை நான் புரிந்துகொள்கிறேன்.'
                : 'I confirm the accuracy of these details before proceeding to the official government portal. I acknowledge Bol Bharo does not collect OTPs.'}
            </label>
          </div>
        </div>

        {/* Official Portal Submission Handoff */}
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white space-y-6">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Shield className="w-4 h-4" />
            <span>{language === 'ta' ? 'அதிகாரப்பூர்வ அரசு இணையதளத்தில் சமர்ப்பித்தல்' : 'Official Government Submission'}</span>
          </div>

          <div>
            <h3 className="text-2xl font-black mb-2">
              {language === 'ta' ? 'அடுத்த படி: தமிழ்நாடு e-Sevai போர்டல்' : 'Next Step: Tamil Nadu e-Sevai Portal'}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
              {language === 'ta'
                ? 'உங்கள் விண்ணப்ப விவரங்கள் தயாராக உள்ளன. அதிகாரப்பூர்வ TN e-Sevai போர்ட்டலில் ரூ. 60 அரசு கட்டணம் செலுத்தி அதிகாரப்பூர்வ ரசீதைப் பெறுங்கள்.'
                : 'Your form fields are prepared. Complete your statutory ₹60 fee payment and final OTP confirmation directly on the official Government portal.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={handleOfficialHandoff}
              disabled={!userConfirmedConsent}
              className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-base transition-all shadow-xl cursor-pointer ${
                userConfirmedConsent
                  ? 'bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-amber-500/25'
                  : 'bg-slate-700 text-slate-400 cursor-not-allowed opacity-60'
              }`}
            >
              <span>{language === 'ta' ? 'அரசு போர்டல் சமர்ப்பிப்பைப் பதிவு செய்க' : 'Record Official Handoff'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <a
              href="https://tnesevai.tn.gov.in"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-all"
            >
              <span>{language === 'ta' ? 'e-Sevai இணையதளத்தைத் திறக்க' : 'Open TN e-Sevai Portal'}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
