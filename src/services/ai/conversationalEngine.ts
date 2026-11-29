import { Language } from '../../types';
import { normalizeSpokenIndianNumber } from '../../utils/numberNormalizer';

export interface FormQuestion {
  id: string;
  field: string;
  prompt: {
    en: string;
    ta: string;
  };
  sampleAnswer: {
    en: string;
    ta: string;
  };
  type: 'text' | 'number_currency' | 'district' | 'choice';
}

export const TN_INCOME_CERT_QUESTIONS: FormQuestion[] = [
  {
    id: 'q_applicant_name',
    field: 'applicant_name',
    prompt: {
      en: 'What is your full name as per your identity proof?',
      ta: 'உங்கள் அடையாளச் சான்றில் உள்ளவாறு உங்கள் முழுப் பெயர் என்ன?',
    },
    sampleAnswer: {
      en: 'K. Thamilselvan',
      ta: 'கே. தமிழ்ச்செல்வன்',
    },
    type: 'text',
  },
  {
    id: 'q_father_name',
    field: 'father_guardian_name',
    prompt: {
      en: "What is your father's or husband's name?",
      ta: 'உங்கள் தந்தை அல்லது கணவரின் பெயர் என்ன?',
    },
    sampleAnswer: {
      en: 'M. Karuppan',
      ta: 'எம். கருப்பன்',
    },
    type: 'text',
  },
  {
    id: 'q_district',
    field: 'district',
    prompt: {
      en: 'Which district are you from in Tamil Nadu?',
      ta: 'நீங்கள் தமிழ்நாட்டில் எந்த மாவட்டத்தைச் சேர்ந்தவர்?',
    },
    sampleAnswer: {
      en: 'Madurai',
      ta: 'மதுரை',
    },
    type: 'district',
  },
  {
    id: 'q_address',
    field: 'residential_address',
    prompt: {
      en: 'Please tell your village or door number and street name.',
      ta: 'உங்கள் கதவு எண், தெரு மற்றும் கிராமம் அல்லது ஊரின் பெயரைச் சொல்லுங்கள்.',
    },
    sampleAnswer: {
      en: '14, Gandhi Street, Thirumangalam',
      ta: '14, காந்தி தெரு, திருமங்கலம்',
    },
    type: 'text',
  },
  {
    id: 'q_annual_income',
    field: 'annual_income',
    prompt: {
      en: 'What is your total annual family income from all sources?',
      ta: 'எல்லா வழிகளிலும் சேர்த்து உங்கள் குடும்பத்தின் மொத்த ஆண்டு வருமானம் எவ்வளவு?',
    },
    sampleAnswer: {
      en: 'Dedh lakh (1,50,000 rupees)',
      ta: 'ஒன்றரை லட்சம் ரூபாய் (Dedh lakh)',
    },
    type: 'number_currency',
  },
  {
    id: 'q_purpose',
    field: 'purpose',
    prompt: {
      en: 'What is the purpose of applying for this income certificate?',
      ta: 'இந்த வருமானச் சான்றிதழை எதற்காக விண்ணப்பிக்கிறீர்கள்?',
    },
    sampleAnswer: {
      en: 'College scholarship for my son',
      ta: 'மகனின் கல்லூரி கல்வி உதவித்தொகைக்காக',
    },
    type: 'text',
  },
];

export interface ProcessedInputResult {
  intent: 'SERVICE_INTENT' | 'ANSWER_FIELD' | 'CONFIRMATION' | 'CORRECTION' | 'LANGUAGE_SWITCH' | 'UNKNOWN';
  targetLanguage?: Language;
  normalizedValue?: any;
  displayValue?: string;
  spokenFeedback: {
    en: string;
    ta: string;
  };
  requiresConfirmation: boolean;
  fieldId?: string;
}

/**
 * Intelligent conversation parser supporting Tamil, English, and Tanglish
 */
export function processConversationalInput(
  rawInput: string,
  currentLanguage: Language,
  currentQuestion?: FormQuestion,
  isAwaitingConfirmation?: boolean
): ProcessedInputResult {
  const text = rawInput.trim();
  const lower = text.toLowerCase();

  // 1. Language switch check
  if (lower.includes('tamil-la pesu') || lower.includes('speak in tamil') || lower.includes('tamil venum') || lower.includes('தமிழ்')) {
    return {
      intent: 'LANGUAGE_SWITCH',
      targetLanguage: 'ta',
      spokenFeedback: {
        en: 'Switched to Tamil. சரி, இனி நாம் தமிழில் பேசுவோம்.',
        ta: 'சரி! இனி நாம் தமிழில் பேசுவோம். உங்களுக்கு என்ன உதவி வேண்டும்?',
      },
      requiresConfirmation: false,
    };
  }

  if (lower.includes('speak in english') || lower.includes('english please') || lower.includes('switch to english')) {
    return {
      intent: 'LANGUAGE_SWITCH',
      targetLanguage: 'en',
      spokenFeedback: {
        en: 'Switched to English. How can I help you today?',
        ta: 'ஆங்கிலத்திற்கு மாற்றப்பட்டது. How can I help you today?',
      },
      requiresConfirmation: false,
    };
  }

  // 2. Awaiting confirmation handling
  if (isAwaitingConfirmation) {
    if (
      lower.includes('aama') ||
      lower.includes('aamaam') ||
      lower.includes('yes') ||
      lower.includes('correct') ||
      lower.includes('sari') ||
      lower.includes('சரி') ||
      lower.includes('ஆமாம்') ||
      lower.includes('confirm')
    ) {
      return {
        intent: 'CONFIRMATION',
        spokenFeedback: {
          en: 'Confirmed. Moving to the next step.',
          ta: 'உறுதி செய்யப்பட்டது. அடுத்த படிக்குச் செல்வோம்.',
        },
        requiresConfirmation: false,
      };
    }

    if (
      lower.includes('no') ||
      lower.includes('illai') ||
      lower.includes('illa') ||
      lower.includes('thappu') ||
      lower.includes('change') ||
      lower.includes('இல்லை') ||
      lower.includes('தவறு')
    ) {
      return {
        intent: 'CORRECTION',
        spokenFeedback: {
          en: 'No problem. Please say the correct details again.',
          ta: 'பரவாயில்லை. சரியான விவரத்தை மீண்டும் கூறுங்கள்.',
        },
        requiresConfirmation: false,
      };
    }
  }

  // 3. Service Intent detection
  if (
    lower.includes('income certificate') ||
    lower.includes('varumaana') ||
    lower.includes('வருமான') ||
    lower.includes('வருமானம்') ||
    lower.includes('income cert')
  ) {
    return {
      intent: 'SERVICE_INTENT',
      spokenFeedback: {
        en: "Understood! I will guide you to prepare the Tamil Nadu Income Certificate application. Let's start with your details.",
        ta: 'சரி! உங்களுக்கு வருமானச் சான்றிதழ் விண்ணப்பம் தயாரிக்க உதவி செய்கிறேன். முதலில் சில விவரங்களை தெரிந்து கொள்வோம்.',
      },
      requiresConfirmation: false,
    };
  }

  // 4. If currently answering a question
  if (currentQuestion) {
    if (currentQuestion.type === 'number_currency') {
      const normalized = normalizeSpokenIndianNumber(text);
      if (normalized.normalizedValue !== null) {
        return {
          intent: 'ANSWER_FIELD',
          fieldId: currentQuestion.field,
          normalizedValue: normalized.normalizedValue,
          displayValue: normalized.formattedCurrency,
          requiresConfirmation: true,
          spokenFeedback: {
            en: `I understood your annual income as ${normalized.formattedCurrency}. Is this correct? Say Yes or No.`,
            ta: `உங்கள் குடும்பத்தின் ஆண்டு வருமானம் ${normalized.tamilSpokenText} (${normalized.formattedCurrency}) என்று புரிந்துகொண்டேன். இது சரியானதா? ஆமாம் அல்லது இல்லை என்று சொல்லுங்கள்.`,
          },
        };
      }
    }

    // Default text/district/name
    return {
      intent: 'ANSWER_FIELD',
      fieldId: currentQuestion.field,
      normalizedValue: text,
      displayValue: text,
      requiresConfirmation: true,
      spokenFeedback: {
        en: `You said ${text}. Is this correct? Say Yes or No.`,
        ta: `நீங்கள் கூறியது: ${text}. இது சரியானதா? ஆமாம் அல்லது இல்லை என்று கூறுங்கள்.`,
      },
    };
  }

  return {
    intent: 'UNKNOWN',
    spokenFeedback: {
      en: "I didn't quite catch that. Could you please repeat?",
      ta: 'நீங்கள் கூறியது தெளிவாகக் கேட்கவில்லை. தயவுசெய்து மீண்டும் ஒருமுறை கூற முடியுமா?',
    },
    requiresConfirmation: false,
  };
}
