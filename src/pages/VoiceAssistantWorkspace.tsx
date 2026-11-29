import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Play,
  RotateCcw,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  Shield,
  FileCheck2,
  HelpCircle,
  FileText
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { VoiceState, Language, ApplicationDraft } from '../types';
import { ttsAdapter } from '../services/voice/ttsAdapter';
import { sttAdapter } from '../services/voice/sttAdapter';
import {
  TN_INCOME_CERT_QUESTIONS,
  FormQuestion,
  processConversationalInput
} from '../services/ai/conversationalEngine';
import {
  SAMPLE_SYNTHETIC_DOCUMENTS,
  checkDocumentMismatches,
  MismatchWarning
} from '../services/documents/ocrMismatchService';
import confetti from 'canvas-confetti';

export const VoiceAssistantWorkspace: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Voice States
  const [voiceState, setVoiceState] = useState<VoiceState>('IDLE');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(-1); // -1 is Welcome/Intent phase
  const [transcript, setTranscript] = useState<string>('');
  const [assistantMessage, setAssistantMessage] = useState<{ en: string; ta: string }>({
    en: 'Vanakkam! Welcome to Bol Bharo. How can I help you today?',
    ta: 'வணக்கம்! Bol Bharo-விற்கு வரவேற்கிறோம். உங்களுக்கு என்ன உதவி வேண்டும்?',
  });
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(false);
  const [isAwaitingConfirmation, setIsAwaitingConfirmation] = useState<boolean>(false);
  const [pendingValue, setPendingValue] = useState<{ field: string; raw: string; normalized: any; display: string } | null>(null);

  // Form State
  const [answers, setAnswers] = useState<Record<string, { raw: string; normalized: any; display: string; confirmed: boolean }>>({});
  const [mismatches, setMismatches] = useState<MismatchWarning[]>([]);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  // Demo Rehearsed Walkthrough Steps
  const isDemoParam = searchParams.get('demo') === 'true';

  const demoSteps = [
    {
      userSpoken: 'Enakku income certificate apply pannanum.',
      label: { en: '1. Intent: Apply Income Cert', ta: '1. நோக்கம்: வருமானச் சான்றிதழ்' },
    },
    {
      userSpoken: 'K. Thamilselvan',
      label: { en: '2. Name: K. Thamilselvan', ta: '2. பெயர்: K. Thamilselvan' },
    },
    {
      userSpoken: 'Aamaam, correct',
      label: { en: 'Confirm Name', ta: 'பெயரை உறுதிப்படுத்துதல்' },
    },
    {
      userSpoken: 'M. Karuppan',
      label: { en: "3. Father's Name: M. Karuppan", ta: '3. தந்தை பெயர்: M. Karuppan' },
    },
    {
      userSpoken: 'Yes, correct',
      label: { en: 'Confirm Father Name', ta: 'தந்தை பெயரை உறுதிப்படுத்துதல்' },
    },
    {
      userSpoken: 'Madurai district',
      label: { en: '4. District: Madurai', ta: '4. மாவட்டம்: மதுரை' },
    },
    {
      userSpoken: 'Aamaam',
      label: { en: 'Confirm District', ta: 'மாவட்டத்தை உறுதிப்படுத்துதல்' },
    },
    {
      userSpoken: '14, Gandhi Street, Thirumangalam',
      label: { en: '5. Address: Thirumangalam', ta: '5. முகவரி: திருமங்கலம்' },
    },
    {
      userSpoken: 'Correct',
      label: { en: 'Confirm Address', ta: 'முகவரியை உறுதிப்படுத்துதல்' },
    },
    {
      userSpoken: 'En family annual income dedh lakh.',
      label: { en: '6. Spoken Income: "Dedh Lakh"', ta: '6. பேச்சு வருமானம்: "Dedh Lakh"' },
    },
    {
      userSpoken: 'Aamaam, sari',
      label: { en: 'Confirm ₹1,50,000', ta: 'ரூ. 1,50,000 உறுதிப்படுத்துதல்' },
    },
    {
      userSpoken: 'College scholarship for my son',
      label: { en: '7. Purpose: College Scholarship', ta: '7. நோக்கம்: கல்லூரி கல்வி உதவித்தொகை' },
    },
    {
      userSpoken: 'Yes',
      label: { en: 'Confirm Purpose & Complete', ta: 'முழு விண்ணப்பத்தை உறுதிப்படுத்துதல்' },
    },
  ];

  // Initialize Welcome
  useEffect(() => {
    speakMessage(assistantMessage[language]);
  }, []);

  const speakMessage = (text: string) => {
    if (isAudioMuted) return;
    setVoiceState('RESPONDING');
    ttsAdapter.speak(text, language, {
      onEnd: () => {
        setVoiceState(isAwaitingConfirmation ? 'AWAITING_CONFIRMATION' : 'IDLE');
      },
      onError: () => {
        setVoiceState('IDLE');
      },
    });
  };

  // Trigger microphone listening
  const handleToggleListening = () => {
    if (voiceState === 'LISTENING') {
      sttAdapter.stopListening();
      setVoiceState('IDLE');
      return;
    }

    ttsAdapter.cancel();
    setVoiceState('LISTENING');
    setTranscript('');

    sttAdapter.startListening(language, {
      onStart: () => setVoiceState('LISTENING'),
      onResult: (text, isFinal) => {
        setTranscript(text);
        if (isFinal) {
          handleProcessSpokenText(text);
        }
      },
      onError: (err) => {
        console.warn('STT error:', err);
        setVoiceState('IDLE');
      },
      onEnd: () => {
        // Handled through onResult or state transition
      },
    });
  };

  // Main Conversational State Machine
  const handleProcessSpokenText = (text: string) => {
    setVoiceState('PROCESSING');
    sttAdapter.stopListening();

    const currentQ = currentQuestionIndex >= 0 ? TN_INCOME_CERT_QUESTIONS[currentQuestionIndex] : undefined;
    const result = processConversationalInput(text, language, currentQ, isAwaitingConfirmation);

    // 1. Language switch
    if (result.intent === 'LANGUAGE_SWITCH' && result.targetLanguage) {
      setLanguage(result.targetLanguage);
      setAssistantMessage(result.spokenFeedback);
      speakMessage(result.spokenFeedback[result.targetLanguage]);
      return;
    }

    // 2. Initial Service Intent
    if (result.intent === 'SERVICE_INTENT' && currentQuestionIndex === -1) {
      setCurrentQuestionIndex(0);
      const nextQ = TN_INCOME_CERT_QUESTIONS[0];
      const botResponse = {
        en: `${result.spokenFeedback.en} First question: ${nextQ.prompt.en}`,
        ta: `${result.spokenFeedback.ta} முதல் கேள்வி: ${nextQ.prompt.ta}`,
      };
      setAssistantMessage(botResponse);
      speakMessage(botResponse[language]);
      return;
    }

    // 3. User confirming a pending answer
    if (result.intent === 'CONFIRMATION' && isAwaitingConfirmation && pendingValue) {
      const updatedAnswers = {
        ...answers,
        [pendingValue.field]: {
          raw: pendingValue.raw,
          normalized: pendingValue.normalized,
          display: pendingValue.display,
          confirmed: true,
        },
      };
      setAnswers(updatedAnswers);
      setIsAwaitingConfirmation(false);
      setPendingValue(null);

      // Check document mismatches dynamically
      const detectedMismatches = checkDocumentMismatches(updatedAnswers, SAMPLE_SYNTHETIC_DOCUMENTS);
      setMismatches(detectedMismatches);

      // Check if more questions exist
      if (currentQuestionIndex + 1 < TN_INCOME_CERT_QUESTIONS.length) {
        const nextIndex = currentQuestionIndex + 1;
        setCurrentQuestionIndex(nextIndex);
        const nextQ = TN_INCOME_CERT_QUESTIONS[nextIndex];
        const nextMsg = {
          en: `Great! Next question: ${nextQ.prompt.en}`,
          ta: `சரி! அடுத்த கேள்வி: ${nextQ.prompt.ta}`,
        };
        setAssistantMessage(nextMsg);
        speakMessage(nextMsg[language]);
      } else {
        // All questions completed!
        setIsCompleted(true);
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
        const completeMsg = {
          en: "Excellent! All details for your Tamil Nadu Income Certificate application are prepared. Let's review everything.",
          ta: 'அருமை! உங்கள் வருமானச் சான்றிதழ் விண்ணப்பத்திற்கான அனைத்து விவரங்களும் சேகரிக்கப்பட்டுவிட்டன. இப்போது அனைத்தையும் மதிப்பாய்வு செய்வோம்.',
        };
        setAssistantMessage(completeMsg);
        speakMessage(completeMsg[language]);
      }
      return;
    }

    // 4. User rejecting or wanting to correct
    if (result.intent === 'CORRECTION' && isAwaitingConfirmation) {
      setIsAwaitingConfirmation(false);
      setPendingValue(null);
      const repeatMsg = {
        en: `Understood. Please say your ${currentQ?.field.replace('_', ' ')} again clearly.`,
        ta: `சரி. தயவுசெய்து உங்கள் சரியான விவரத்தை மீண்டும் கூறுங்கள்.`,
      };
      setAssistantMessage(repeatMsg);
      speakMessage(repeatMsg[language]);
      return;
    }

    // 5. Answer to a question
    if (result.intent === 'ANSWER_FIELD' && currentQ) {
      setPendingValue({
        field: currentQ.field,
        raw: text,
        normalized: result.normalizedValue,
        display: result.displayValue || text,
      });
      setIsAwaitingConfirmation(true);
      setAssistantMessage(result.spokenFeedback);
      speakMessage(result.spokenFeedback[language]);
      return;
    }

    // Default unknown / fallback
    setAssistantMessage(result.spokenFeedback);
    speakMessage(result.spokenFeedback[language]);
  };

  // Re-read current question or prompt
  const handleRepeatCurrent = () => {
    speakMessage(assistantMessage[language]);
  };

  // Navigate to Final Review
  const handleProceedToReview = () => {
    // Save draft into localStorage for persistence
    const draft: ApplicationDraft = {
      id: 'draft-' + Date.now(),
      serviceId: 'tn-revenue-income-cert',
      language,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'PREPARED_NOT_SUBMITTED',
      answers: answers as any,
      syntheticDocs: SAMPLE_SYNTHETIC_DOCUMENTS as any,
      consentGiven: true,
      submissionGuidanceViewed: true,
    };
    localStorage.setItem('bol_bharo_active_draft', JSON.stringify(draft));
    navigate('/review');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Workspace Top Status Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-xs">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-pulse" />
              <h1 className="text-xl font-black text-slate-900">
                {language === 'ta' ? 'குரல் வழிகாட்டி அறை' : 'Voice Assistant Workspace'}
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {language === 'ta'
                ? 'தமிழ்நாடு வருமானச் சான்றிதழ் (REV-103) விண்ணப்பத் தயாரிப்பு'
                : 'Tamil Nadu Revenue Department: Income Certificate Preparation'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Audio Toggle */}
            <button
              onClick={() => {
                if (!isAudioMuted) ttsAdapter.cancel();
                setIsAudioMuted(!isAudioMuted);
              }}
              className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 transition-colors"
              title={isAudioMuted ? 'Unmute Audio' : 'Mute Audio'}
            >
              {isAudioMuted ? <VolumeX className="w-5 h-5 text-red-500" /> : <Volume2 className="w-5 h-5 text-slate-700" />}
            </button>

            {/* Repeat Button */}
            <button
              onClick={handleRepeatCurrent}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{language === 'ta' ? 'மீண்டும் கேட்க' : 'Repeat'}</span>
            </button>
          </div>
        </div>

        {/* Center Main Stage: Voice Orb & Conversation Stream */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Voice Interaction Core (Left 7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md flex flex-col justify-between space-y-8 min-h-[460px]">
            {/* Progress indicator */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>
                  {currentQuestionIndex >= 0
                    ? `${language === 'ta' ? 'கேள்வி' : 'Question'} ${currentQuestionIndex + 1} / ${TN_INCOME_CERT_QUESTIONS.length}`
                    : language === 'ta' ? 'அறிமுகம்' : 'Introduction'}
                </span>
                <span className="uppercase text-amber-700 font-extrabold tracking-wider">{voiceState}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div
                  className="bg-amber-500 h-2 rounded-full transition-all duration-500"
                  style={{
                    width: `${
                      currentQuestionIndex >= 0
                        ? ((currentQuestionIndex + (isCompleted ? 1 : 0.5)) / TN_INCOME_CERT_QUESTIONS.length) * 100
                        : 5
                    }%`,
                  }}
                />
              </div>
            </div>

            {/* Assistant Speech Bubble */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 relative">
              <div className="flex items-center gap-2 mb-2 text-xs font-bold text-teal-800 uppercase tracking-wider">
                <Volume2 className="w-4 h-4 text-teal-600 animate-pulse" />
                <span>Bol Bharo Assistant</span>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                "{assistantMessage[language]}"
              </p>
            </div>

            {/* Center Animated Microphone Button */}
            <div className="flex flex-col items-center justify-center space-y-4 py-4">
              <button
                onClick={handleToggleListening}
                className={`relative w-28 h-28 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-2xl ${
                  voiceState === 'LISTENING'
                    ? 'bg-red-500 text-white scale-105 shadow-red-500/40'
                    : voiceState === 'RESPONDING'
                    ? 'bg-teal-600 text-white shadow-teal-600/30'
                    : 'bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-amber-500/30'
                }`}
                aria-label="Toggle Microphone"
              >
                {voiceState === 'LISTENING' && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                )}
                {voiceState === 'LISTENING' ? (
                  <MicOff className="w-12 h-12" />
                ) : (
                  <Mic className="w-12 h-12" />
                )}
              </button>

              <div className="text-center">
                <p className="font-bold text-slate-800 text-sm">
                  {voiceState === 'LISTENING'
                    ? language === 'ta' ? 'கேட்கிறது... இப்போது பேசுங்கள்' : 'Listening... Speak now'
                    : voiceState === 'PROCESSING'
                    ? language === 'ta' ? 'செயலாக்குகிறது...' : 'Understanding speech...'
                    : voiceState === 'RESPONDING'
                    ? language === 'ta' ? 'பதிலளிக்கிறது...' : 'Speaking...'
                    : language === 'ta' ? 'மைக் மீது தட்டிப் பேசுங்கள்' : 'Tap mic to speak'}
                </p>
                {transcript && (
                  <p className="text-xs text-slate-500 italic mt-1 max-w-sm">"{transcript}"</p>
                )}
              </div>
            </div>

            {/* Bottom Actions if Completed */}
            {isCompleted && (
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-teal-800 text-sm font-bold">
                  <CheckCircle className="w-5 h-5 text-teal-600" />
                  <span>{language === 'ta' ? 'அனைத்து விவரங்களும் தயார்!' : 'Application Ready!'}</span>
                </div>
                <button
                  onClick={handleProceedToReview}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-all shadow-md cursor-pointer"
                >
                  <span>{language === 'ta' ? 'மதிப்பாய்வு செய்ய' : 'Review & Submit'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Right Panel: Rehearsed Demo Prompts & Live Form Answers (Right 5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Live Document Mismatch Alert (Crucial Hackathon Differentiation) */}
            {mismatches.length > 0 && (
              <div className="p-5 rounded-2xl bg-amber-500/10 border-2 border-amber-500/30 text-amber-950 space-y-2">
                <div className="flex items-center gap-2 font-black text-sm text-amber-900">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                  <span>{language === 'ta' ? 'ஆவண எழுத்துப் பிழை எச்சரிக்கை!' : 'Document Spelling Mismatch Detected!'}</span>
                </div>
                {mismatches.map((m, i) => (
                  <div key={i} className="text-xs space-y-1">
                    <p className="font-semibold text-slate-800">{m.reason[language]}</p>
                    <div className="flex items-center gap-4 text-[11px] bg-white p-2 rounded-lg border border-amber-200">
                      <div>
                        <span className="text-slate-400 block">{language === 'ta' ? 'நீங்கள் கூறியது:' : 'Spoken:'}</span>
                        <span className="font-bold text-slate-900">{m.spokenValue}</span>
                      </div>
                      <div className="border-l border-slate-200 pl-4">
                        <span className="text-slate-400 block">{language === 'ta' ? 'ஆதாரில் உள்ளபடி:' : 'On Aadhaar:'}</span>
                        <span className="font-bold text-teal-700">{m.documentValue}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Collected Answers Overview */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-base flex items-center justify-between">
                <span>{language === 'ta' ? 'சேகரிக்கப்பட்ட விவரங்கள்' : 'Collected Application Details'}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 font-semibold text-slate-600">
                  {Object.keys(answers).length} / {TN_INCOME_CERT_QUESTIONS.length}
                </span>
              </h3>

              <div className="space-y-3">
                {TN_INCOME_CERT_QUESTIONS.map((q) => {
                  const ans = answers[q.field];
                  return (
                    <div
                      key={q.id}
                      className={`p-3 rounded-xl border text-xs transition-all ${
                        ans
                          ? 'bg-teal-50/50 border-teal-200'
                          : 'bg-slate-50 border-slate-200/60 opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-slate-500">{q.prompt[language]}</span>
                        {ans && <CheckCircle className="w-3.5 h-3.5 text-teal-600" />}
                      </div>
                      <p className="font-bold text-slate-900 text-sm">
                        {ans ? ans.display : (language === 'ta' ? 'இன்னும் கேட்கப்படவில்லை' : 'Not answered yet')}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Demo Walkthrough Trigger Pill Buttons (For Zero-Hassle Judge Evaluation) */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-amber-800 tracking-wider flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5 fill-amber-700 text-amber-700" />
                  <span>{language === 'ta' ? 'நடுவர்களுக்கான மாதிரி பதில்கள்' : 'Rehearsed Demo Controls'}</span>
                </span>
                <span className="text-[10px] bg-amber-100 px-2 py-0.5 rounded-full font-bold text-amber-900">
                  Click to speak
                </span>
              </div>

              <div className="flex flex-wrap gap-2 max-h-56 overflow-y-auto pr-1">
                {demoSteps.map((step, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setTranscript(step.userSpoken);
                      handleProcessSpokenText(step.userSpoken);
                    }}
                    className="text-left text-xs px-3 py-2 rounded-xl bg-slate-100 hover:bg-amber-100 border border-slate-200 hover:border-amber-300 font-semibold text-slate-800 transition-colors cursor-pointer"
                  >
                    {step.label[language]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
