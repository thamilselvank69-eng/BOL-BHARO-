export interface SyntheticDocument {
  id: string;
  name: string;
  type: 'AADHAAR' | 'RATION_CARD' | 'SALARY_SLIP';
  categoryName: { en: string; ta: string };
  extractedFields: {
    name?: string;
    father_husband_name?: string;
    dob?: string;
    district?: string;
    address?: string;
    annual_income?: number;
    masked_identifier: string; // e.g. "XXXX-XXXX-4819"
  };
}

export const SAMPLE_SYNTHETIC_DOCUMENTS: SyntheticDocument[] = [
  {
    id: 'syn-aadhaar-1',
    name: 'Sample Aadhaar Card (Synthetic Demo Document)',
    type: 'AADHAAR',
    categoryName: { en: 'Aadhaar Identity Proof', ta: 'ஆதார் அடையாளச் சான்று' },
    extractedFields: {
      name: 'K. Tamilselvan', // Slight mismatch with spoken 'K. Thamilselvan' for mismatch detection
      father_husband_name: 'M. Karuppan',
      dob: '1984-06-12',
      district: 'Madurai',
      address: '14, Gandhi Street, Thirumangalam, Madurai - 625706',
      masked_identifier: 'XXXX-XXXX-8921',
    },
  },
  {
    id: 'syn-ration-card-1',
    name: 'Smart Family Card (Synthetic Demo Document)',
    type: 'RATION_CARD',
    categoryName: { en: 'Ration Address Proof', ta: 'குடும்ப அட்டை முகவரிச் சான்று' },
    extractedFields: {
      name: 'K. Thamilselvan',
      district: 'Madurai',
      address: '14, Gandhi Street, Thirumangalam, Madurai',
      masked_identifier: '33/G/0182910',
    },
  },
];

export interface MismatchWarning {
  field: string;
  fieldLabel: { en: string; ta: string };
  spokenValue: string;
  documentValue: string;
  reason: { en: string; ta: string };
  severity: 'WARNING' | 'INFO';
}

/**
 * Checks for discrepancies between what the user spoke and synthetic OCR extracts
 */
export function checkDocumentMismatches(
  spokenAnswers: Record<string, any>,
  documents: SyntheticDocument[]
): MismatchWarning[] {
  const warnings: MismatchWarning[] = [];

  for (const doc of documents) {
    // Check Name mismatch
    if (spokenAnswers['applicant_name'] && doc.extractedFields.name) {
      const spokenName = String(spokenAnswers['applicant_name'].normalizedValue || spokenAnswers['applicant_name']).trim().toLowerCase();
      const docName = doc.extractedFields.name.trim().toLowerCase();

      // Normalize phonetic differences like Tamilselvan vs Thamilselvan
      if (spokenName !== docName) {
        warnings.push({
          field: 'applicant_name',
          fieldLabel: { en: 'Applicant Name', ta: 'விண்ணப்பதாரர் பெயர்' },
          spokenValue: String(spokenAnswers['applicant_name'].normalizedValue || spokenAnswers['applicant_name']),
          documentValue: doc.extractedFields.name,
          reason: {
            en: `The name you stated differs slightly in spelling from your document (${doc.extractedFields.name}). Government e-Sevai portals verify against the exact Aadhaar spelling.`,
            ta: `நீங்கள் கூறிய பெயரும் (${spokenAnswers['applicant_name'].displayValue || spokenName}) ஆவணத்தில் உள்ள பெயரும் (${doc.extractedFields.name}) எழுத்துப்பிழையில் மாறுபடுகிறது. ஆதார் ஆவணத்தில் உள்ள பெயரையே அரசு போர்ட்டல் ஏற்கும்.`,
          },
          severity: 'WARNING',
        });
      }
    }

    // Check District mismatch if any
    if (spokenAnswers['district'] && doc.extractedFields.district) {
      const spokenDist = String(spokenAnswers['district'].normalizedValue || spokenAnswers['district']).trim().toLowerCase();
      const docDist = doc.extractedFields.district.trim().toLowerCase();
      if (!spokenDist.includes(docDist) && !docDist.includes(spokenDist)) {
        warnings.push({
          field: 'district',
          fieldLabel: { en: 'District', ta: 'மாவட்டம்' },
          spokenValue: String(spokenAnswers['district'].normalizedValue || spokenAnswers['district']),
          documentValue: doc.extractedFields.district,
          reason: {
            en: `Your spoken district does not match the district indicated on the address document (${doc.extractedFields.district}).`,
            ta: `நீங்கள் கூறிய மாவட்டமும் ஆவணத்தில் உள்ள மாவட்டமும் (${doc.extractedFields.district}) பொருந்தவில்லை.`,
          },
          severity: 'WARNING',
        });
      }
    }
  }

  return warnings;
}
