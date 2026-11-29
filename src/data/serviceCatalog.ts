import { ServiceCatalogueItem } from '../types';

export const TN_INCOME_CERTIFICATE_CATALOGUE: ServiceCatalogueItem = {
  id: 'tn-revenue-income-cert',
  state: 'Tamil Nadu',
  serviceName: {
    en: 'Income Certificate (REV-103)',
    ta: 'வருமானச் சான்றிதழ் (REV-103)',
  },
  description: {
    en: 'Official certificate issued by the Revenue Department of Tamil Nadu certifying the annual family income for educational scholarships, government welfare schemes, and job reservations.',
    ta: 'கல்வி உதவித்தொகை, அரசு நலத்திட்டங்கள் மற்றும் வேலைவாய்ப்புகளுக்காக குடும்பத்தின் ஆண்டு வருமானத்தை உறுதிசெய்ய வருவாய்த்துறை வழங்கும் அதிகாரப்பூர்வ சான்றிதழ்.',
  },
  eligibility: {
    en: 'Any resident citizen residing in Tamil Nadu earning income through agriculture, wages, business, salary, or other lawful means.',
    ta: 'தமிழ்நாட்டில் வசிக்கும், விவசாயம், கூலி, தொழில் அல்லது மாத சம்பளம் மூலம் வருமானம் ஈட்டும் எந்தவொரு குடிமகனும்.',
  },
  requiredDocuments: [
    {
      id: 'doc-photo',
      name: { en: 'Applicant Recent Photo', ta: 'விண்ணப்பதாரர் சமீபத்திய புகைப்படம்' },
      mandatory: true,
      description: { en: 'Passport size photograph in JPG/PNG format (max 50KB)', ta: 'பாஸ்போர்ட் அளவு புகைப்படம் (அதிகபட்சம் 50KB)' }
    },
    {
      id: 'doc-address',
      name: { en: 'Address Proof (Ration Card / Voter ID)', ta: 'முகவரிச் சான்று (ரேஷன் கார்டு / வாக்காளர் அடையாள அட்டை)' },
      mandatory: true,
      description: { en: 'Smart Ration Card, Family Card or Voter ID', ta: 'ஸ்மார்ட் குடும்ப அட்டை அல்லது வாக்காளர் அட்டை' }
    },
    {
      id: 'doc-identity',
      name: { en: 'Identity Proof (Aadhaar / PAN)', ta: 'அடையாளச் சான்று (ஆதார் அட்டை / பான் அட்டை)' },
      mandatory: true,
      description: { en: 'Aadhaar Card or other government approved ID', ta: 'ஆதார் அட்டை அல்லது பிற அரசு அங்கீகரித்த அட்டை' }
    },
    {
      id: 'doc-salary',
      name: { en: 'Income Proof / Salary Slip / VAO Certificate', ta: 'வருமானச் சான்று / சம்பள ரசீது / கிராம நிர்வாக அலுவலர் அறிக்கை' },
      mandatory: true,
      description: { en: 'Salary slip from employer or report from Village Administrative Officer (VAO)', ta: 'சம்பள சீட்டு அல்லது கிராம நிர்வாக அலுவலர் (VAO) அறிக்கை' }
    },
    {
      id: 'doc-self-declaration',
      name: { en: 'Self-Declaration Form', ta: 'சுய அறிவிப்பு படிவம்' },
      mandatory: true,
      description: { en: 'Signed self-declaration of annual income', ta: 'கையொப்பமிட்ட வருமான சுய உறுதிமொழி படிவம்' }
    }
  ],
  officialServiceUrl: 'https://tnesevai.tn.gov.in',
  officialFee: 60, // TN e-Sevai official statutory fee
  sourceUrl: 'https://www.tnesevai.tn.gov.in/Citizen/Instructions.aspx',
  lastVerifiedDate: '2026-05-15',
  verificationStatus: 'VERIFIED_OFFICIAL'
};

export const ALL_SERVICES: ServiceCatalogueItem[] = [
  TN_INCOME_CERTIFICATE_CATALOGUE,
  {
    id: 'tn-community-cert',
    state: 'Tamil Nadu',
    serviceName: {
      en: 'Community Certificate (REV-101)',
      ta: 'சாதிச் சான்றிதழ் (REV-101)',
    },
    description: {
      en: 'Official verification of caste/community (BC, MBC, SC, ST) in Tamil Nadu.',
      ta: 'தமிழ்நாட்டில் சாதி அல்லது சமுதாயத்தை உறுதிப்படுத்தும் அதிகாரப்பூர்வ சான்றிதழ்.',
    },
    eligibility: {
      en: 'Permanent residents of Tamil Nadu belonging to eligible communities.',
      ta: 'தமிழ்நாட்டில் நிரந்தரமாக வசிக்கும் தகுதிவாய்ந்த சமூகங்களைச் சேர்ந்த குடிமக்கள்.',
    },
    requiredDocuments: [
      {
        id: 'doc-photo-comm',
        name: { en: 'Applicant Photo', ta: 'விண்ணப்பதாரர் புகைப்படம்' },
        mandatory: true,
        description: { en: 'Passport size photograph', ta: 'பாஸ்போர்ட் அளவு புகைப்படம்' }
      },
      {
        id: 'doc-parent-comm',
        name: { en: 'Father/Mother Community Certificate', ta: 'தந்தை / தாயின் சாதிச் சான்றிதழ்' },
        mandatory: true,
        description: { en: 'Parents community certificate or school TC', ta: 'பெற்றோர் சாதிச் சான்றிதழ் அல்லது பள்ளி மாற்றுச் சான்றிதழ்' }
      }
    ],
    officialServiceUrl: 'https://tnesevai.tn.gov.in',
    officialFee: 60,
    sourceUrl: 'https://www.tnesevai.tn.gov.in/Citizen/Instructions.aspx',
    lastVerifiedDate: '2026-05-15',
    verificationStatus: 'VERIFIED_OFFICIAL'
  },
  {
    id: 'tn-nativity-cert',
    state: 'Tamil Nadu',
    serviceName: {
      en: 'Nativity Certificate (REV-102)',
      ta: 'இருப்பிடச் சான்றிதழ் (REV-102)',
    },
    description: {
      en: 'Certifies residential nativity in Tamil Nadu for education and jobs.',
      ta: 'கல்வி மற்றும் வேலைவாய்ப்புகளுக்காக தமிழ்நாட்டு இருப்பிடத்தை உறுதிப்படுத்தும் சான்றிதழ்.',
    },
    eligibility: {
      en: 'Persons residing in Tamil Nadu for at least 5 consecutive years.',
      ta: 'குறைந்தது 5 ஆண்டுகள் தமிழ்நாட்டில் வசிக்கும் நபர்கள்.',
    },
    requiredDocuments: [
      {
        id: 'doc-nativity-proof',
        name: { en: '5-Year Residence Proof', ta: '5 வருட குடியிருப்பு சான்று' },
        mandatory: true,
        description: { en: 'Ration card, rental deed, or voter registration records', ta: 'குடும்ப அட்டை அல்லது வாக்காளர் பதிவு விவரங்கள்' }
      }
    ],
    officialServiceUrl: 'https://tnesevai.tn.gov.in',
    officialFee: 60,
    sourceUrl: 'https://www.tnesevai.tn.gov.in/Citizen/Instructions.aspx',
    lastVerifiedDate: '2026-05-15',
    verificationStatus: 'VERIFIED_OFFICIAL'
  }
];
