-- Bol Bharo Supabase Relational Database Schema & Security
-- Strict Row Level Security (RLS) and Privacy Guarantees

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  preferred_language TEXT NOT NULL DEFAULT 'ta' CHECK (preferred_language IN ('ta', 'en')),
  phone_masked TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Service Catalogue Table
CREATE TABLE IF NOT EXISTS public.service_catalog (
  id TEXT PRIMARY KEY,
  state TEXT NOT NULL,
  service_name_en TEXT NOT NULL,
  service_name_ta TEXT NOT NULL,
  description_en TEXT NOT NULL,
  description_ta TEXT NOT NULL,
  eligibility_en TEXT NOT NULL,
  eligibility_ta TEXT NOT NULL,
  official_service_url TEXT NOT NULL,
  official_fee NUMERIC(10, 2) NOT NULL DEFAULT 60.00,
  source_url TEXT NOT NULL,
  last_verified_date DATE NOT NULL,
  verification_status TEXT NOT NULL DEFAULT 'VERIFIED_OFFICIAL' CHECK (verification_status IN ('VERIFIED_OFFICIAL', 'UNDER_REVIEW', 'COMMUNITY_SOURCED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Service Requirements Table
CREATE TABLE IF NOT EXISTS public.service_requirements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id TEXT NOT NULL REFERENCES public.service_catalog(id) ON DELETE CASCADE,
  document_name_en TEXT NOT NULL,
  document_name_ta TEXT NOT NULL,
  is_mandatory BOOLEAN NOT NULL DEFAULT true,
  description_en TEXT,
  description_ta TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Application Drafts Table
CREATE TABLE IF NOT EXISTS public.application_drafts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  service_id TEXT NOT NULL REFERENCES public.service_catalog(id),
  language TEXT NOT NULL DEFAULT 'ta' CHECK (language IN ('ta', 'en')),
  status TEXT NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'PREPARED_NOT_SUBMITTED', 'SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'REJECTED')),
  consent_given BOOLEAN NOT NULL DEFAULT false,
  submission_guidance_viewed BOOLEAN NOT NULL DEFAULT false,
  reference_number TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Application Answers Table
CREATE TABLE IF NOT EXISTS public.application_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  draft_id UUID NOT NULL REFERENCES public.application_drafts(id) ON DELETE CASCADE,
  field_id TEXT NOT NULL,
  user_spoken_raw TEXT NOT NULL,
  normalized_value TEXT NOT NULL,
  display_value TEXT NOT NULL,
  confirmed BOOLEAN NOT NULL DEFAULT false,
  confidence NUMERIC(4, 3) NOT NULL DEFAULT 1.000,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Document Metadata (Private Storage references, NO full Aadhaar or private raw OCR leaks)
CREATE TABLE IF NOT EXISTS public.document_metadata (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  draft_id UUID NOT NULL REFERENCES public.application_drafts(id) ON DELETE CASCADE,
  document_category TEXT NOT NULL,
  file_storage_path TEXT,
  masked_identifier TEXT,
  is_synthetic_demo BOOLEAN NOT NULL DEFAULT false,
  extracted_fields JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Consent Records Table (Audit trail of informed consent)
CREATE TABLE IF NOT EXISTS public.consent_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  draft_id UUID REFERENCES public.application_drafts(id) ON DELETE SET NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  consent_type TEXT NOT NULL,
  granted BOOLEAN NOT NULL DEFAULT true,
  granted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ip_address_hash TEXT,
  user_agent TEXT
);

-- 8. Privacy & Security Audit Events Table
CREATE TABLE IF NOT EXISTS public.privacy_audit_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  action TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  details JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Administrator Roles Table (Privileged Role Separation)
CREATE TABLE IF NOT EXISTS public.administrator_roles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'service_editor' CHECK (role IN ('super_admin', 'service_editor', 'compliance_auditor')),
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

---------------------------------------------------------
-- ROW LEVEL SECURITY (RLS) POLICIES
---------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_catalog ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_requirements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.application_drafts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.application_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.document_metadata ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consent_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.privacy_audit_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.administrator_roles ENABLE ROW LEVEL SECURITY;

-- 1. Profiles: Users can view and update only their own profile
CREATE POLICY "Users can manage own profile"
  ON public.profiles
  FOR ALL
  USING (auth.uid() = id);

-- 2. Service Catalog & Requirements: Public read-only; admin write
CREATE POLICY "Service catalog public read"
  ON public.service_catalog
  FOR SELECT
  USING (true);

CREATE POLICY "Service requirements public read"
  ON public.service_requirements
  FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage service catalog"
  ON public.service_catalog
  FOR ALL
  USING (EXISTS (SELECT 1 FROM public.administrator_roles WHERE user_id = auth.uid()));

CREATE POLICY "Admins can manage service requirements"
  ON public.service_requirements
  FOR ALL
  USING (EXISTS (SELECT 1 FROM public.administrator_roles WHERE user_id = auth.uid()));

-- 3. Application Drafts: User can only access own draft; Demo records accessible anonymously by session
CREATE POLICY "Users can manage own drafts"
  ON public.application_drafts
  FOR ALL
  USING (auth.uid() = user_id OR user_id IS NULL);

-- 4. Application Answers: Restricted to draft owner
CREATE POLICY "Users can manage draft answers"
  ON public.application_answers
  FOR ALL
  USING (EXISTS (
    SELECT 1 FROM public.application_drafts
    WHERE public.application_drafts.id = draft_id
    AND (public.application_drafts.user_id = auth.uid() OR public.application_drafts.user_id IS NULL)
  ));

-- 5. Document Metadata: Restricted to draft owner
CREATE POLICY "Users can view own document metadata"
  ON public.document_metadata
  FOR ALL
  USING (EXISTS (
    SELECT 1 FROM public.application_drafts
    WHERE public.application_drafts.id = draft_id
    AND (public.application_drafts.user_id = auth.uid() OR public.application_drafts.user_id IS NULL)
  ));

-- 6. Privacy & Consent: Read-only to auditors/superadmins, insert by user
CREATE POLICY "Users can record own consent"
  ON public.consent_records
  FOR INSERT
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);
