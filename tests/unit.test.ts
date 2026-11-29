import { describe, it, expect } from 'vitest';
import { normalizeSpokenIndianNumber } from '../src/utils/numberNormalizer';
import { checkDocumentMismatches } from '../src/services/documents/ocrMismatchService';

describe('Spoken Number & Currency Normalizer', () => {
  it('correctly parses "dedh lakh" to 150000', () => {
    const res = normalizeSpokenIndianNumber('En family annual income dedh lakh.');
    expect(res.normalizedValue).toBe(150000);
    expect(res.tamilSpokenText).toBe('ஒரு லட்சத்து ஐம்பதாயிரம் ரூபாய்');
  });

  it('correctly parses Tamil "ondre latcham" to 150000', () => {
    const res = normalizeSpokenIndianNumber('ஒன்றரை லட்சம்');
    expect(res.normalizedValue).toBe(150000);
  });

  it('correctly parses "two lakh" to 200000', () => {
    const res = normalizeSpokenIndianNumber('two lakh');
    expect(res.normalizedValue).toBe(200000);
  });

  it('correctly parses "50 thousand" to 50000', () => {
    const res = normalizeSpokenIndianNumber('ambathu aayiram');
    expect(res.normalizedValue).toBe(50000);
  });
});

describe('OCR Document Mismatch Detection', () => {
  it('detects mismatch between spoken "K. Thamilselvan" and Aadhaar document "K. Tamilselvan"', () => {
    const spokenAnswers = {
      applicant_name: {
        normalizedValue: 'K. Thamilselvan',
        displayValue: 'K. Thamilselvan',
      },
    };
    const sampleDocs = [
      {
        id: 'doc-1',
        name: 'Aadhaar',
        type: 'AADHAAR' as const,
        categoryName: { en: 'Aadhaar ID', ta: 'ஆதார்' },
        extractedFields: {
          name: 'K. Tamilselvan',
          masked_identifier: 'XXXX-XXXX-1234',
        },
      },
    ];

    const warnings = checkDocumentMismatches(spokenAnswers, sampleDocs);
    expect(warnings.length).toBeGreaterThan(0);
    expect(warnings[0].field).toBe('applicant_name');
  });
});
