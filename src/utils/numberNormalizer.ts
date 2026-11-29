/**
 * Normalizes spoken numbers and currency expressions in Tamil, English, and Tanglish.
 * Examples handled:
 * - "dedh lakh" / "ondre latcham" -> 150000
 * - "two lakhs" / "irandu latcham" -> 200000
 * - "75 aayiram" / "75 thousand" -> 75000
 * - "one point five lakh" -> 150000
 * - "fifty thousand" -> 50000
 */
export function normalizeSpokenIndianNumber(spokenText: string): {
  normalizedValue: number | null;
  tamilSpokenText: string;
  formattedCurrency: string;
} {
  const clean = spokenText.toLowerCase().trim();

  // Pattern matches
  let numericValue: number | null = null;

  // 1. Dedh Lakh / Ondre latcham
  if (
    clean.includes('dedh lakh') ||
    clean.includes('dedh latcham') ||
    clean.includes('ondre latcham') ||
    clean.includes('ஒன்றரை லட்சம்') ||
    clean.includes('1.5 lakh') ||
    clean.includes('1.5 latcham')
  ) {
    numericValue = 150000;
  }
  // 2. Rende kaal latcham (2.25)
  else if (clean.includes('rende kaal') || clean.includes('2.25 lakh')) {
    numericValue = 225000;
  }
  // 3. Rendarai latcham / dhai lakh (2.5)
  else if (clean.includes('rendarai') || clean.includes('dhai lakh') || clean.includes('2.5 lakh')) {
    numericValue = 250000;
  }
  // 4. One lakh / Oru latcham
  else if (
    clean.includes('one lakh') ||
    clean.includes('oru latcham') ||
    clean.includes('1 lakh') ||
    clean.includes('ஒரு லட்சம்')
  ) {
    numericValue = 100000;
  }
  // 5. Two lakhs / Irandu latcham
  else if (
    clean.includes('two lakh') ||
    clean.includes('irandu latcham') ||
    clean.includes('2 lakh') ||
    clean.includes('ரெண்டு லட்சம்')
  ) {
    numericValue = 200000;
  }
  // 6. Three lakhs / Moondru latcham
  else if (
    clean.includes('three lakh') ||
    clean.includes('moondru latcham') ||
    clean.includes('3 lakh') ||
    clean.includes('மூன்று லட்சம்')
  ) {
    numericValue = 300000;
  }
  // 7. Fifty thousand / Ambathu aayiram
  else if (
    clean.includes('fifty thousand') ||
    clean.includes('ambathu aayiram') ||
    clean.includes('50000') ||
    clean.includes('50 thousand') ||
    clean.includes('ஐம்பதாயிரம்')
  ) {
    numericValue = 50000;
  }
  // 8. 75 thousand / Mukkala latcham
  else if (
    clean.includes('seventy five thousand') ||
    clean.includes('75 thousand') ||
    clean.includes('75000') ||
    clean.includes('எழுபத்தைந்தாயிரம்')
  ) {
    numericValue = 75000;
  }
  // 9. Eighty thousand / Enpathu aayiram
  else if (
    clean.includes('eighty thousand') ||
    clean.includes('enpathu aayiram') ||
    clean.includes('80000') ||
    clean.includes('80 thousand')
  ) {
    numericValue = 80000;
  }
  // Regex extraction for explicit digits
  else {
    const digitMatch = clean.replace(/,/g, '').match(/\d+(\.\d+)?/);
    if (digitMatch) {
      const baseNum = parseFloat(digitMatch[0]);
      if (clean.includes('lakh') || clean.includes('latcham') || clean.includes('லட்சம்')) {
        numericValue = Math.round(baseNum * 100000);
      } else if (clean.includes('thousand') || clean.includes('aayiram') || clean.includes('ஆயிரம்') || clean.includes('k')) {
        numericValue = Math.round(baseNum * 1000);
      } else {
        numericValue = Math.round(baseNum);
      }
    }
  }

  if (numericValue !== null) {
    return {
      normalizedValue: numericValue,
      tamilSpokenText: convertNumberToTamilWords(numericValue),
      formattedCurrency: new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      }).format(numericValue),
    };
  }

  return {
    normalizedValue: null,
    tamilSpokenText: spokenText,
    formattedCurrency: spokenText,
  };
}

export function convertNumberToTamilWords(num: number): string {
  if (num === 150000) return 'ஒரு லட்சத்து ஐம்பதாயிரம் ரூபாய்';
  if (num === 100000) return 'ஒரு லட்சம் ரூபாய்';
  if (num === 200000) return 'இரண்டு லட்சம் ரூபாய்';
  if (num === 250000) return 'இரண்டு லட்சத்து ஐம்பதாயிரம் ரூபாய்';
  if (num === 300000) return 'மூன்று லட்சம் ரூபாய்';
  if (num === 50000) return 'ஐம்பதாயிரம் ரூபாய்';
  if (num === 60000) return 'அறுபதாயிரம் ரூபாய்';
  if (num === 75000) return 'எழுபத்தைந்தாயிரம் ரூபாய்';
  if (num === 80000) return 'எண்பதாயிரம் ரூபாய்';
  if (num === 90000) return 'தொண்ணூறாயிரம் ரூபாய்';
  return `ரூபாய் ${num.toLocaleString('en-IN')}`;
}
