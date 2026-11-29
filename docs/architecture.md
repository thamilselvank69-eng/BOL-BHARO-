# BOL BHARO: Complete Technical Architecture

Bol Bharo is a voice-first AI digital paperwork assistant built to enable rural citizens, elderly individuals, daily-wage workers, and digitally marginalized communities to independently prepare government documents and paperwork in their native language (Tamil & English pilot).

## 1. High-Level System Architecture

```mermaid
graph TD
    User([Spoken Input - Tamil / English]) --> AudioCapture[Web Speech Recognition / MediaRecorder]
    AudioCapture --> ConversationalOrchestrator[Conversational Orchestrator]
    
    subgraph "AI & Natural Language Pipeline"
        ConversationalOrchestrator --> IntentClassifier[Intent & Service Recognition]
        ConversationalOrchestrator --> NumberNormalizer[Spoken Number & Currency Normalizer]
        ConversationalOrchestrator --> QnSequencer[One-Question-at-a-Time Controller]
        ConversationalOrchestrator --> DiscrepancyEngine[Document Mismatch Detector]
    end

    ConversationalOrchestrator --> SpeechSynthesis[Speech Synthesis / TTS Adapter]
    SpeechSynthesis --> AudioOutput([Spoken Voice Feedback])

    ConversationalOrchestrator --> DraftStorage[(Application Drafts / Supabase RLS)]
    DraftStorage --> FinalReview[Final Read-back Review]
    FinalReview --> OfficialPortalHandoff[Official TN e-Sevai Portal Handoff]
```

## 2. Key Components

### A. Modular Voice Engine
- **Speech Recognition Adapter (`sttAdapter.ts`)**: Abstracted browser Web Speech API with automatic graceful fallback to pre-rehearsed demo test controls.
- **Speech Synthesis Adapter (`ttsAdapter.ts`)**: Native Tamil (`ta-IN`) and Indian English (`en-IN`) voice synthesis tuned with a relaxed cadence (0.95x rate) for elderly comprehension.
- **Conversational Orchestrator (`conversationalEngine.ts`)**: Manages the multi-turn state machine:
  `IDLE` -> `LISTENING` -> `PROCESSING` -> `RESPONDING` -> `AWAITING_CONFIRMATION` -> `COMPLETED`.

### B. Spoken Number Normalization
- Colloquial Indian numeric phrases are resolved without loss of precision:
  - `"Dedh lakh"` or `"Ondre latcham"` -> `₹1,50,000` (`ஒரு லட்சத்து ஐம்பதாயிரம் ரூபாய்`).
  - `"Two lakhs"` or `"Irandu latcham"` -> `₹2,00,000`.
  - `"75 aayiram"` or `"75 thousand"` -> `₹75,000`.
- All extracted amounts are **read back and explicitly confirmed** before being committed to the draft.

### C. Synthetic Document OCR & Discrepancy Detection
- Compares user answers with OCR extracted document metadata.
- Example: Catches phonetic variations like `K. Thamilselvan` (spoken) vs `K. Tamilselvan` (Aadhaar).
- Proactively alerts the user to avoid rejection at the official Tahsildar level.

### D. Relational Database & Security Architecture
- Supabase PostgreSQL schema with full Row-Level Security (RLS).
- **Zero Government OTP collection guarantee**: OTPs are authenticated directly in the citizen's own session on the official government website (`tnesevai.tn.gov.in`).
- Documents are kept in private, authenticated storage buckets.
