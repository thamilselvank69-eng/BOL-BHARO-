import React from 'react';
import { Link } from 'react-router-dom';
import { Mic, ShieldCheck, CheckCircle, ArrowRight, Play, Sparkles, AlertCircle, FileCheck2, HelpCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { TN_INCOME_CERTIFICATE_CATALOGUE } from '../data/serviceCatalog';

export const LandingPage: React.FC = () => {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-900 text-sm font-semibold">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>
                  {language === 'ta'
                    ? '100% குரல் வழியே அரசு விண்ணப்பத் தயாரிப்பு'
                    : '100% Voice-First Digital Paperwork Assistant'}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
                {language === 'ta' ? (
                  <>
                    நீங்கள் பேசுங்கள். <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-teal-700">
                      நாங்கள் வழிகாட்டுகிறோம்.
                    </span>
                  </>
                ) : (
                  <>
                    Your Voice. <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-teal-700">
                      Your Documents. Your Control.
                    </span>
                  </>
                )}
              </h1>

              <p className="text-lg sm:text-xl text-slate-700 leading-relaxed max-w-2xl">
                {language === 'ta'
                  ? 'கணினி சென்டர் செல்லாமல், ஆங்கிலம் தெரியாமல், உங்கள் சொந்த தாய்மொழியில் (தமிழ்) பேசி வருமானச் சான்றிதழ் போன்ற அரசு விண்ணப்பங்களை தயார் செய்யுங்கள்.'
                  : 'Complete essential digital paperwork independently through natural conversations in your own mother tongue without typing or relying on middle-men.'}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  to="/assistant"
                  className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-lg shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <Mic className="w-6 h-6 animate-pulse" />
                  <span>{language === 'ta' ? 'பேசத் தொடங்குங்கள்' : 'Start Talking'}</span>
                  <ArrowRight className="w-5 h-5 ml-1" />
                </Link>

                <Link
                  to="/assistant?demo=true"
                  className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-base border-2 border-slate-200 shadow-sm transition-all cursor-pointer"
                >
                  <Play className="w-5 h-5 text-teal-700 fill-teal-700" />
                  <span>{language === 'ta' ? 'மாதிரி டெமோ காண்க' : 'Try Demo Scenario'}</span>
                </Link>
              </div>

              {/* Trust Micro-Badges */}
              <div className="pt-6 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                  <CheckCircle className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{language === 'ta' ? 'டைப்பிங் தேவையில்லை' : 'No Typing Needed'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                  <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{language === 'ta' ? 'OTP கேட்கப்படாது' : 'Zero OTP Collected'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                  <FileCheck2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{language === 'ta' ? 'அரசு விதிகளுக்கு உட்பட்டது' : '100% Transparent'}</span>
                </div>
              </div>
            </div>

            {/* Right Card: Interactive Voice Preview */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100 rounded-full blur-3xl -z-10" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-teal-100 rounded-full blur-3xl -z-10" />

                <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-3.5 w-3.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-teal-500"></span>
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-teal-900">
                      {language === 'ta' ? 'நேரடி குரல் மாதிரி' : 'Live Voice Preview'}
                    </span>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 rounded-md text-slate-700">
                    Tamil Nadu e-Sevai
                  </span>
                </div>

                {/* Simulated Conversation Snippet */}
                <div className="py-6 space-y-4">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-xs font-bold text-slate-500 mb-1">Bol Bharo Assistant</p>
                    <p className="text-sm font-medium text-slate-900">
                      "வணக்கம்! உங்களுக்கு என்ன உதவி வேண்டும்?"
                    </p>
                  </div>

                  <div className="bg-amber-500/10 p-4 rounded-2xl border border-amber-500/20 ml-6">
                    <p className="text-xs font-bold text-amber-900 mb-1">
                      {language === 'ta' ? 'பயனர் (குரல்)' : 'User (Spoken)'}
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      "Enakku income certificate apply pannanum."
                    </p>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-xs font-bold text-teal-700 mb-1">Bol Bharo Assistant</p>
                    <p className="text-sm font-medium text-slate-900">
                      "சரி! உங்களுக்கு Income Certificate விண்ணப்பிக்க உதவி செய்கிறேன். உங்கள் முழுப் பெயர் என்ன?"
                    </p>
                  </div>
                </div>

                <Link
                  to="/assistant"
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm transition-colors"
                >
                  <span>{language === 'ta' ? 'முழு உரையாடலைத் தொடங்குங்கள்' : 'Open Voice Workspace'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Step-by-Step */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-black text-slate-900">
              {language === 'ta' ? 'எளிமையான 4 படிகள்' : 'How Bol Bharo Works in 4 Steps'}
            </h2>
            <p className="mt-3 text-slate-600 text-base">
              {language === 'ta'
                ? 'எந்தவொரு சிக்கலான கணினி அறிவும் தேவையில்லை. ஒரு மனிதரிடம் பேசுவது போலவே பேசுங்கள்.'
                : 'No complex technical knowledge needed. Just converse like talking to a trusted friend.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 font-black flex items-center justify-center text-lg mb-4">
                1
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                {language === 'ta' ? 'இயல்பாகப் பேசுங்கள்' : 'Speak Naturally'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {language === 'ta'
                  ? 'உங்கள் பெயர், ஊர் மற்றும் வருமான விவரங்களை உங்கள் சொந்த தமிழில் அல்லது ஆங்கிலத்தில் கூறுங்கள்.'
                  : 'Answer simple questions in spoken Tamil, English, or Tanglish without typing.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-teal-600 text-white font-black flex items-center justify-center text-lg mb-4">
                2
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                {language === 'ta' ? 'துல்லிய உறுதிப்படுத்தல்' : 'Strict Normalization'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {language === 'ta'
                  ? '"Dedh lakh" போன்ற பேச்சுவழக்கு எண்களை ₹1,50,000 ஆக மாற்றி உங்களிடம் திரும்பக் கேட்டு உறுதிப்படுத்தும்.'
                  : 'Understands colloquial numbers like "dedh lakh" (₹1,50,000) and confirms every detail.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-white font-black flex items-center justify-center text-lg mb-4">
                3
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                {language === 'ta' ? 'ஆவண சரிபார்ப்பு' : 'Smart Document Check'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {language === 'ta'
                  ? 'ஆவணத்தில் உள்ள பெயரும் நீங்கள் சொன்ன பெயரும் மாறுபட்டால் உடனடியாக எச்சரித்து திருத்த உதவும்.'
                  : 'Highlights any spelling mismatch between your spoken name and official documents.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-amber-600 text-white font-black flex items-center justify-center text-lg mb-4">
                4
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                {language === 'ta' ? 'அரசு போர்டல் சமர்ப்பிப்பு' : 'Official Handoff'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {language === 'ta'
                  ? 'விண்ணப்பம் தயாரானதும், அரசு அதிகாரப்பூர்வ e-Sevai போர்ட்டலில் உங்களை வழிகாட்டுகிறது. OTP உங்கள் கட்டுப்பாட்டில் மட்டுமே இருக்கும்.'
                  : 'Provides a clean checklist and guides you on the official TN e-Sevai portal. OTP stays in your control.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust, Security & Non-Negotiables Section */}
      <section className="py-16 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold mb-4">
                <ShieldCheck className="w-4 h-4" />
                <span>{language === 'ta' ? 'பாதுகாப்பு மற்றும் வெளிப்படைத்தன்மை' : 'Security & Trust Guarantee'}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black mb-4">
                {language === 'ta' ? 'உங்கள் தகவல் உங்கள் கட்டுப்பாட்டில் மட்டுமே.' : 'Your Information Belongs To You.'}
              </h2>
              <p className="text-slate-300 text-base leading-relaxed mb-8">
                {language === 'ta'
                  ? 'Bol Bharo ஒருபோதும் உங்கள் அரசு கடவுச்சொற்கள் அல்லது OTP-களைக் கேட்காது. இடைத்தரகர்கள் இல்லாமல் நீங்கள் சுயமாக விண்ணப்பிக்க உதவும் ஒரு வழிகாட்டி மட்டுமே.'
                  : 'Bol Bharo will NEVER intercept, request, or store your Government OTPs. We empower you to prepare applications independently with zero exploitation.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-800">
              <div className="space-y-2">
                <h4 className="font-bold text-amber-400">
                  {language === 'ta' ? '1. Zero OTP Collection' : '1. Zero OTP Collection'}
                </h4>
                <p className="text-xs text-slate-400">
                  {language === 'ta'
                    ? 'அரசு போர்ட்டல் அனுப்பும் ஒருமுறை கடவுச்சொல் (OTP) உங்கள் மொபைலில் நீங்கள் மட்டுமே உள்ளிட வேண்டும்.'
                    : 'All portal authentication happens strictly in your own browser tab directly with the government.'}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-amber-400">
                  {language === 'ta' ? '2. அதிகாரப்பூர்வ ஆதாரங்கள்' : '2. Verified Information Only'}
                </h4>
                <p className="text-xs text-slate-400">
                  {language === 'ta'
                    ? 'TN e-Sevai போர்ட்டலின் அதிகாரப்பூர்வ கட்டணம் (ரூ. 60) மற்றும் ஆவணப் பட்டியல் மட்டுமே காட்டப்படும்.'
                    : 'We never fabricate government fees, timelines, or official submission claims.'}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-amber-400">
                  {language === 'ta' ? '3. வெளிப்படையான நிலை' : '3. Honest Integration'}
                </h4>
                <p className="text-xs text-slate-400">
                  {language === 'ta'
                    ? 'நீங்கள் அதிகாரப்பூர்வ போர்ட்டலில் கட்டணம் செலுத்தும் வரை உங்கள் விண்ணப்பம் "தயாரிக்கப்பட்டது - சமர்ப்பிக்கப்படவில்லை" என்றே தெளிவாகக் குறிக்கப்படும்.'
                    : 'Clearly marked as "Prepared – Not Submitted" until official completion.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
