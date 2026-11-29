import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import {
  ALL_SERVICES,
  TN_INCOME_CERTIFICATE_CATALOGUE
} from '../data/serviceCatalog';
import {
  ShieldCheck,
  Calendar,
  ExternalLink,
  Edit3,
  Plus,
  Lock,
  Database,
  Users,
  CheckCircle2
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { language } = useLanguage();
  const [services, setServices] = useState(ALL_SERVICES);
  const [selectedService, setSelectedService] = useState(TN_INCOME_CERTIFICATE_CATALOGUE);
  const [isEditingFee, setIsEditingFee] = useState(false);
  const [feeInput, setFeeInput] = useState(String(selectedService.officialFee));

  const handleUpdateFee = () => {
    const updated = {
      ...selectedService,
      officialFee: parseFloat(feeInput) || 60,
      lastVerifiedDate: new Date().toISOString().split('T')[0],
    };
    setSelectedService(updated);
    setIsEditingFee(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Admin Header */}
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold">
              <Lock className="w-3.5 h-3.5" />
              <span>Admin Role: Service Catalogue Editor</span>
            </div>
            <h1 className="text-3xl font-black">Government Service Catalogue & Governance</h1>
            <p className="text-sm text-slate-300">
              Manage statutory fees, official links, document requirements, and verification timestamps.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono bg-slate-800 px-4 py-3 rounded-2xl border border-slate-700">
            <div>
              <span className="text-slate-400 block">Total Services</span>
              <span className="text-lg font-bold text-white">{services.length}</span>
            </div>
            <div className="border-l border-slate-700 pl-4">
              <span className="text-slate-400 block">Pilot State</span>
              <span className="text-lg font-bold text-amber-400">Tamil Nadu</span>
            </div>
          </div>
        </div>

        {/* Catalogue Management View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Services List (4 Cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
              Configured Services
            </h3>
            {services.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setSelectedService(item);
                  setFeeInput(String(item.officialFee));
                  setIsEditingFee(false);
                }}
                className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  selectedService.id === item.id
                    ? 'bg-white border-amber-500 shadow-md ring-2 ring-amber-500/20'
                    : 'bg-white/70 border-slate-200 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-teal-100 text-teal-900">
                    {item.state}
                  </span>
                  <span className="text-xs font-black text-slate-900">₹{item.officialFee}</span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm">{item.serviceName[language]}</h4>
                <p className="text-xs text-slate-500 mt-1 truncate">{item.id}</p>
              </button>
            ))}
          </div>

          {/* Service Editor Detail (8 Cols) */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">
                  Service Definition
                </span>
                <h2 className="text-2xl font-black text-slate-900 mt-0.5">
                  {selectedService.serviceName[language]}
                </h2>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-bold rounded-full flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{selectedService.verificationStatus}</span>
              </span>
            </div>

            {/* Editable Fee & Verification Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-xs text-slate-500 font-semibold block mb-1">
                  Statutory Government Fee
                </span>
                {isEditingFee ? (
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="number"
                      value={feeInput}
                      onChange={(e) => setFeeInput(e.target.value)}
                      className="w-28 px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm font-bold"
                    />
                    <button
                      onClick={handleUpdateFee}
                      className="px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-bold"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-2xl font-black text-slate-900">₹{selectedService.officialFee}</span>
                    <button
                      onClick={() => setIsEditingFee(true)}
                      className="text-xs font-bold text-amber-700 hover:underline flex items-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Fee</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-xs text-slate-500 font-semibold block mb-1">
                  Last Verified Date
                </span>
                <div className="flex items-center gap-2 mt-1 text-slate-900 font-bold">
                  <Calendar className="w-4 h-4 text-slate-500" />
                  <span>{selectedService.lastVerifiedDate}</span>
                </div>
              </div>
            </div>

            {/* Official Source URL */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs text-slate-500 font-semibold block">Official Portal URL</span>
              <a
                href={selectedService.officialServiceUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-bold text-teal-700 hover:underline flex items-center gap-1.5"
              >
                <span>{selectedService.officialServiceUrl}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Required Documents List */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 text-sm">Required Documents</h4>
              <div className="space-y-2">
                {selectedService.requiredDocuments.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-center justify-between"
                  >
                    <div>
                      <span className="font-bold text-slate-900">{doc.name[language]}</span>
                      <p className="text-slate-500 mt-0.5">{doc.description[language]}</p>
                    </div>
                    {doc.mandatory && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-800">
                        Mandatory
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
