import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { TN_INCOME_CERTIFICATE_CATALOGUE, ALL_SERVICES } from '../data/serviceCatalog';
import { ExternalLink, CheckCircle2, Shield, Calendar, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RequirementsPage: React.FC = () => {
  const { language } = useLanguage();
  const cert = TN_INCOME_CERTIFICATE_CATALOGUE;

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold mb-3">
            <Shield className="w-3.5 h-3.5" />
            <span>{language === 'ta' ? 'அரசு அதிகாரப்பூர்வ தகவல்' : 'Verified Official Information'}</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900">
            {cert.serviceName[language]}
          </h1>
          <p className="mt-2 text-slate-600 text-base">
            {cert.description[language]}
          </p>
        </div>

        {/* Verification & Fee Card */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase">
              {language === 'ta' ? 'அரசு சட்டப்பூர்வ கட்டணம்' : 'Official Statutory Fee'}
            </span>
            <p className="text-2xl font-black text-slate-900 mt-1">₹{cert.officialFee}</p>
            <span className="text-xs text-teal-700 font-medium">TN e-Sevai fixed tariff</span>
          </div>

          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase">
              {language === 'ta' ? 'சரிபார்க்கப்பட்ட தேதி' : 'Last Verified Date'}
            </span>
            <div className="flex items-center gap-1.5 mt-1 text-slate-900 font-bold">
              <Calendar className="w-4 h-4 text-slate-500" />
              <span>{cert.lastVerifiedDate}</span>
            </div>
            <span className="text-xs text-slate-500">Official Portal verified</span>
          </div>

          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase">
              {language === 'ta' ? 'அதிகாரப்பூர்வ தளம்' : 'Official Source Portal'}
            </span>
            <div className="mt-1">
              <a
                href={cert.officialServiceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-teal-900 underline"
              >
                <span>tnesevai.tn.gov.in</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <span className="text-xs text-slate-500">Government of Tamil Nadu</span>
          </div>
        </div>

        {/* Required Documents Checklist */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-teal-600" />
            <span>{language === 'ta' ? 'தேவையான ஆவணங்கள் பட்டியல்' : 'Required Documents Checklist'}</span>
          </h2>

          <div className="divide-y divide-slate-100">
            {cert.requiredDocuments.map((doc, idx) => (
              <div key={doc.id} className="py-4 flex items-start gap-4">
                <span className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-900 text-base">{doc.name[language]}</h3>
                    {doc.mandatory && (
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-red-100 text-red-800">
                        {language === 'ta' ? 'கட்டாயம்' : 'Mandatory'}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 mt-1">{doc.description[language]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-bold text-amber-950 text-base">
              {language === 'ta' ? 'எல்லா ஆவணங்களும் தயாராக உள்ளதா?' : 'Do you have these documents ready?'}
            </h4>
            <p className="text-sm text-amber-800 mt-0.5">
              {language === 'ta'
                ? 'உங்கள் குரல் மூலமாக சில நிமிடங்களில் இந்த விண்ணப்பத்தை பூர்த்தி செய்யுங்கள்.'
                : 'Complete the entire application questionnaire through your voice in just a few minutes.'}
            </p>
          </div>
          <Link
            to="/assistant"
            className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shrink-0 transition-colors"
          >
            {language === 'ta' ? 'விண்ணப்பிக்க தொடங்குங்கள்' : 'Start Voice Application'}
          </Link>
        </div>
      </div>
    </div>
  );
};
