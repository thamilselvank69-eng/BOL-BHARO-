-- Synthetic Seed Data for Tamil Nadu Revenue Services & Demo Verification
INSERT INTO public.service_catalog (
  id, state, service_name_en, service_name_ta, description_en, description_ta,
  eligibility_en, eligibility_ta, official_service_url, official_fee, source_url,
  last_verified_date, verification_status
) VALUES (
  'tn-revenue-income-cert',
  'Tamil Nadu',
  'Income Certificate (REV-103)',
  'வருமானச் சான்றிதழ் (REV-103)',
  'Official certificate issued by the Revenue Department of Tamil Nadu certifying the annual family income for educational scholarships, government welfare schemes, and job reservations.',
  'கல்வி உதவித்தொகை, அரசு நலத்திட்டங்கள் மற்றும் வேலைவாய்ப்புகளுக்காக குடும்பத்தின் ஆண்டு வருமானத்தை உறுதிசெய்ய வருவாய்த்துறை வழங்கும் அதிகாரப்பூர்வ சான்றிதழ்.',
  'Any citizen residing in Tamil Nadu earning income through agriculture, wages, business, salary, or other lawful means.',
  'தமிழ்நாட்டில் வசிக்கும், விவசாயம், கூலி, தொழில் அல்லது மாத சம்பளம் மூலம் வருமானம் ஈட்டும் எந்தவொரு குடிமகனும்.',
  'https://tnesevai.tn.gov.in',
  60.00,
  'https://www.tnesevai.tn.gov.in/Citizen/Instructions.aspx',
  '2026-05-15',
  'VERIFIED_OFFICIAL'
) ON CONFLICT (id) DO NOTHING;

-- Seed requirements
INSERT INTO public.service_requirements (service_id, document_name_en, document_name_ta, is_mandatory, description_en, description_ta)
VALUES 
('tn-revenue-income-cert', 'Applicant Recent Photo', 'விண்ணப்பதாரர் சமீபத்திய புகைப்படம்', true, 'Passport size photograph in JPG/PNG format (max 50KB)', 'பாஸ்போர்ட் அளவு புகைப்படம் (அதிகபட்சம் 50KB)'),
('tn-revenue-income-cert', 'Address Proof (Ration Card / Voter ID)', 'முகவரிச் சான்று (ரேஷன் கார்டு / வாக்காளர் அடையாள அட்டை)', true, 'Smart Ration Card, Family Card or Voter ID', 'ஸ்மார்ட் குடும்ப அட்டை அல்லது வாக்காளர் அட்டை'),
('tn-revenue-income-cert', 'Identity Proof (Aadhaar / PAN)', 'அடையாளச் சான்று (ஆதார் அட்டை / பான் அட்டை)', true, 'Aadhaar Card or other government approved ID', 'ஆதார் அட்டை அல்லது பிற அரசு அங்கீகரித்த அட்டை'),
('tn-revenue-income-cert', 'Income Proof / Salary Slip / VAO Report', 'வருமானச் சான்று / சம்பள ரசீது / VAO அறிக்கை', true, 'Salary slip from employer or report from Village Administrative Officer (VAO)', 'சம்பள சீட்டு அல்லது கிராம நிர்வாக அலுவலர் (VAO) அறிக்கை'),
('tn-revenue-income-cert', 'Self-Declaration Form', 'சுய உறுதிமொழி படிவம்', true, 'Signed self-declaration of annual income', 'கையொப்பமிட்ட வருமான சுய உறுதிமொழி படிவம்')
ON CONFLICT DO NOTHING;
