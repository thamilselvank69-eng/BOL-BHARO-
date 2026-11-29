# BOL BHARO (போல் பாரோ)
> **Your Voice. Your Documents. Your Control.**  
> *A voice-first AI digital paperwork assistant empowering citizens to prepare essential government documents through natural speech in their native language.*

---

## 🌟 Overview
Bol Bharo is an accessible, voice-first application designed for rural families, elderly citizens, daily-wage workers, and people with limited digital confidence.

In our Tamil Nadu pilot, citizens can prepare an **Income Certificate (REV-103)** application through natural conversations in Tamil or English without typing a single character.

---

## 🚀 Key Features

1. **Voice-First Interaction**: Full conversational voice loop with Web Speech Recognition and Speech Synthesis.
2. **One Question at a Time**: Never overwhelms users with complex, dense government forms.
3. **Colloquial Number & Currency Normalization**:
   - Parses colloquial terms like *"dedh lakh"* or *"ondre latcham"* into strict currency (`₹1,50,000`).
   - Confirms all normalized amounts back to the user in words.
4. **Synthetic Document OCR & Mismatch Warnings**:
   - Compares user answers with OCR extracted document metadata.
   - Highlights spelling and regional discrepancies (e.g. `K. Thamilselvan` vs `K. Tamilselvan`) before portal submission.
5. **Full Read-Back Verification**: Reads the complete prepared application aloud for final consent.
6. **Zero Government OTP Persistence**:
   - Bol Bharo strictly **never** asks for, intercepts, or persists government OTPs or credentials.
   - Citizens remain in complete control during the official submission handoff on `tnesevai.tn.gov.in`.
7. **Transparent Status Tracking**: Real status tracking with clear **DEMO DATA** markers for unverified records.
8. **Admin Service Governance Portal**: Manage official statutory fees, verified source links, and document requirements.

---

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS v4, Framer Motion, Lucide React, Zod
- **Backend & Database**: Supabase PostgreSQL, Row-Level Security (RLS) policies, Private Storage schema
- **Voice & AI**: Web Speech Recognition Adapter, Web Speech Synthesis Adapter, Conversational State Orchestrator, Deterministic Offline Demo Mode
- **Testing**: Vitest unit and integration test suite

---

## ⚡ Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment (Optional)
```bash
cp .env.example .env
```
*Note: Bol Bharo works 100% out-of-the-box in Demo Mode without requiring any external paid API keys or active Supabase backend.*

### 3. Run Development Server
```bash
npm run dev
```

### 4. Build for Production
```bash
npm run build
```

---

## 🧪 Testing

```bash
npm run test
```
Tests verify:
- Spoken number normalization ("dedh lakh" -> ₹1,50,000).
- Document mismatch detection between spoken answers and OCR metadata.
- Tamil currency word formatting.

---

## 📜 Non-Negotiable Trust Standards
- **Zero OTP Collection**: All official citizen logins and OTP authentication occur directly in the user's browser on official government servers.
- **Verified Statutory Fees**: Only official government fees (e.g., ₹60 for TN e-Sevai) are listed.
- **Honest Integration**: Applications are labeled `"Prepared – Not Submitted"` until completed by the citizen.
