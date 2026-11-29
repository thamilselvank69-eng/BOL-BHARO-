export type Language = 'ta' | 'en';

export interface ServiceCatalogueItem {
  id: string;
  state: string;
  serviceName: {
    en: string;
    ta: string;
  };
  description: {
    en: string;
    ta: string;
  };
  eligibility: {
    en: string;
    ta: string;
  };
  requiredDocuments: Array<{
    id: string;
    name: { en: string; ta: string };
    mandatory: boolean;
    description: { en: string; ta: string };
  }>;
  officialServiceUrl: string;
  officialFee: number;
  sourceUrl: string;
  lastVerifiedDate: string;
  verificationStatus: 'VERIFIED_OFFICIAL' | 'UNDER_REVIEW' | 'COMMUNITY_SOURCED';
}

export type VoiceState = 
  | 'IDLE'
  | 'LISTENING'
  | 'PROCESSING'
  | 'RESPONDING'
  | 'AWAITING_CONFIRMATION'
  | 'PAUSED'
  | 'ERROR'
  | 'COMPLETED';

export interface ApplicationFieldAnswer {
  fieldId?: string;
  questionPrompt?: { en: string; ta: string };
  userSpokenRaw?: string;
  normalizedValue?: any;
  displayValue?: string;
  display?: string;
  raw?: string;
  normalized?: any;
  confirmed?: boolean;
  confidence?: number;
}

export interface ApplicationDraft {
  id: string;
  userId?: string;
  serviceId: string;
  language: Language;
  createdAt: string;
  updatedAt: string;
  status: 'DRAFT' | 'PREPARED_NOT_SUBMITTED' | 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';
  answers: Record<string, ApplicationFieldAnswer>;
  syntheticDocs: Array<{
    id: string;
    name: string;
    category: string;
    extractedFields: Record<string, string>;
    mismatches?: Array<{
      field: string;
      spokenValue: string;
      documentValue: string;
      reason: string;
    }>;
  }>;
  consentGiven: boolean;
  submissionGuidanceViewed: boolean;
  referenceNumber?: string;
}

export interface StructuredAiExtraction {
  intent: string;
  language: Language;
  field?: string;
  value?: string | number;
  displayValue?: string;
  confidence: number;
  requires_confirmation: boolean;
  status: VoiceState;
  botResponseText: {
    en: string;
    ta: string;
  };
  isCorrection?: boolean;
}
