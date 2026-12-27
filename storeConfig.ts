/**
 * STORE CONFIGURATION — Edit this single file to customize for a new pharmacy client.
 *
 * Swap in:
 * 1. Store name, address, timings, phone & Google Maps link
 * 2. Drug license holder name, Form 20 / Form 21 numbers, validity date & optional PDF/image URL
 * 3. Registered pharmacist details & portrait photo path
 * 4. Weekly medicine stock list
 */

export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export interface MedicineItem {
  id: string;
  medicineName: string;
  genericName: string;
  brandName: string;
  status: StockStatus;
}

export interface DrugLicenseEntry {
  formLabel: string;
  licenseNumber: string;
  category: string;
  issueDate: string;
  validUpto: string;
}

export interface StoreConfig {
  portalTitle: string;
  complianceCircular: string;
  complianceAuthority: string;
  lastUpdatedDate: string;
  /** Optional override URL for the counter QR poster (?poster=true). Leave empty "" to use the live site URL automatically. */
  publicUrlOverride: string;

  store: {
    exactName: string;
    shortWordmark: string;
    storeType: string;
    addressLine1: string;
    addressLine2: string;
    city: string;
    district: string;
    state: string;
    pinCode: string;
    phoneDisplay: string;
    phoneTel: string;
    timingsSummary: string;
    weeklyOff: string;
    googleMapsUrl: string;
    storefrontPhotoUrl: string;
    storefrontCaption: string;
  };

  coldChain: {
    photoUrl: string;
    title: string;
    tempLabel: string;
  };

  complianceChecklist: string[];

  helpline: {
    title: string;
    description: string;
    tollFreeDisplay: string;
    tollFreeTel: string;
  };

  drugLicense: {
    holderName: string;
    firmConstitution: string;
    issuingAuthority: string;
    districtOffice: string;
    validitySummary: string;
    premisesArea: string;
    licenses: DrugLicenseEntry[];
    /**
     * Paste an image (.jpg/.png/.webp) or PDF URL of the real scanned Drug License here.
     * When left empty "", the preview modal renders a crisp official-format specimen sheet
     * automatically populated from the fields above.
     */
    certificateUrl: string;
    certificateFileType: 'image' | 'pdf' | 'specimen';
  };

  pharmacist: {
    fullName: string;
    registrationNumber: string;
    councilName: string;
    qualification: string;
    registeredSince: string;
    renewalValidUpto: string;
    dutyHours: string;
    verificationLabel: string;
    photoUrl: string;
  };

  stockDisclaimer: string;
  medicines: MedicineItem[];

  footer: {
    poweredByName: string;
    poweredByUrl: string;
  };
}

export const storeConfig: StoreConfig = {
  portalTitle: 'UP FSDA Public Disclosure Portal',
  complianceCircular: 'FSDA/OC/2026-27/3208',
  complianceAuthority: 'Food Safety & Drug Administration, Uttar Pradesh',
  lastUpdatedDate: '27 Dec 2026',
  publicUrlOverride: '',

  store: {
    exactName: 'Kalyan Medicos & Retail Pharmacy',
    shortWordmark: 'Kalyan Medicos',
    storeType: 'Licensed Retail Medical Store (Allopathic)',
    addressLine1: 'Shop No. 14, Ground Floor, Vishal Plaza',
    addressLine2: 'Station Road, Near Main Market Crossing, Gomti Nagar',
    city: 'Lucknow',
    district: 'Lucknow',
    state: 'Uttar Pradesh',
    pinCode: '226010',
    phoneDisplay: '+91 98390 42180',
    phoneTel: '+919839042180',
    timingsSummary: '8:30 AM – 10:30 PM',
    weeklyOff: 'Open all 7 days',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Gomti+Nagar+Lucknow+Uttar+Pradesh+226010',
    storefrontPhotoUrl: '/src/assets/images/storefront_dispensing_counter_1798375867271.jpg',
    storefrontCaption: 'Gomti Nagar Dispensing Counter',
  },

  coldChain: {
    photoUrl: '/src/assets/images/cold_chain_refrigerator_1798375869306.jpg',
    title: 'Cold Chain Unit • Insulin & Vaccines',
    tempLabel: '3.8°C OK',
  },

  complianceChecklist: [
    'Cold Chain Storage Active (2°C – 8°C)',
    'Cash Memo & GST Billing Available',
    'Original Drug License Displayed at Counter',
  ],

  helpline: {
    title: 'UP FSDA Consumer Helpline',
    description:
      'Report overpricing, expired stock, or unbilled sales directly to the District Drug Inspector Office.',
    tollFreeDisplay: '1800-180-5533',
    tollFreeTel: '18001805533',
  },

  drugLicense: {
    holderName: 'Rajesh Kumar Srivastava',
    firmConstitution: 'Proprietorship',
    issuingAuthority: 'Assistant Commissioner (Drugs), Lucknow Division',
    districtOffice: 'UP FSDA Licensing Authority, Sector 18, Lucknow',
    validitySummary: 'Valid up to 14 Aug 2030',
    premisesArea: '24.5 Sq. Meters (Air-Conditioned Storage)',
    licenses: [
      {
        formLabel: 'Form 20',
        licenseNumber: 'UP/LKO/20/2025/04821',
        category: 'Retail sale of drugs other than Schedules C, C(1) and X',
        issueDate: '15 Aug 2025',
        validUpto: '14 Aug 2030',
      },
      {
        formLabel: 'Form 21',
        licenseNumber: 'UP/LKO/21/2025/04822',
        category: 'Retail sale of drugs specified in Schedules C and C(1)',
        issueDate: '15 Aug 2025',
        validUpto: '14 Aug 2030',
      },
    ],
    certificateUrl: '',
    certificateFileType: 'specimen',
  },

  pharmacist: {
    fullName: 'Alok Kumar Tiwari',
    registrationNumber: 'UPPC/2018/074512',
    councilName: 'Uttar Pradesh Pharmacy Council, Lucknow',
    qualification: 'B.Pharm',
    registeredSince: '12 Jun 2018',
    renewalValidUpto: '31 Dec 2028',
    dutyHours: '9:00 AM – 9:00 PM',
    verificationLabel: 'Verified Registered Pharmacist',
    photoUrl: '/src/assets/images/pharmacist_portrait_1798364573978.jpg',
  },

  stockDisclaimer: 'Stock updated weekly. Visit counter for live availability.',

  medicines: [
    {
      id: 'med-01',
      medicineName: 'Paracetamol 650 mg Tablet',
      genericName: 'Paracetamol IP 650 mg',
      brandName: 'Dolo 650',
      status: 'In Stock',
    },
    {
      id: 'med-02',
      medicineName: 'Azithromycin 500 mg Tablet',
      genericName: 'Azithromycin IP 500 mg',
      brandName: 'Azithral 500',
      status: 'In Stock',
    },
    {
      id: 'med-03',
      medicineName: 'Pantoprazole 40 mg Tablet',
      genericName: 'Pantoprazole Sodium Gastro-resistant IP 40 mg',
      brandName: 'Pan 40',
      status: 'In Stock',
    },
    {
      id: 'med-04',
      medicineName: 'Cetirizine 10 mg Tablet',
      genericName: 'Cetirizine Hydrochloride IP 10 mg',
      brandName: 'Cetzine 10',
      status: 'In Stock',
    },
    {
      id: 'med-05',
      medicineName: 'Amoxicillin 500 mg + Clavulanic Acid 125 mg',
      genericName: 'Amoxycillin & Potassium Clavulanate IP',
      brandName: 'Augmentin 625 Duo',
      status: 'In Stock',
    },
    {
      id: 'med-06',
      medicineName: 'Metformin 500 mg SR Tablet',
      genericName: 'Metformin Hydrochloride SR IP 500 mg',
      brandName: 'Glycomet-500 SR',
      status: 'In Stock',
    },
    {
      id: 'med-07',
      medicineName: 'Atorvastatin 10 mg Tablet',
      genericName: 'Atorvastatin Calcium IP 10 mg',
      brandName: 'Atorva 10',
      status: 'Low Stock',
    },
    {
      id: 'med-08',
      medicineName: 'Amlodipine 5 mg Tablet',
      genericName: 'Amlodipine Besilate IP 5 mg',
      brandName: 'Amlong 5',
      status: 'In Stock',
    },
    {
      id: 'med-09',
      medicineName: 'Montelukast 10 mg + Levocetirizine 5 mg',
      genericName: 'Montelukast & Levocetirizine HCl IP',
      brandName: 'Montair-LC',
      status: 'In Stock',
    },
    {
      id: 'med-10',
      medicineName: 'Cefixime 200 mg Tablet',
      genericName: 'Cefixime Trihydrate IP 200 mg',
      brandName: 'Taxim-O 200',
      status: 'Low Stock',
    },
    {
      id: 'med-11',
      medicineName: 'Oral Rehydration Salts (ORS) Powder',
      genericName: 'Sodium Chloride, Potassium Chloride, Sodium Citrate & Dextrose IP',
      brandName: 'Electral Powder',
      status: 'In Stock',
    },
    {
      id: 'med-12',
      medicineName: 'Ibuprofen 400 mg + Paracetamol 325 mg',
      genericName: 'Ibuprofen & Paracetamol Tablets IP',
      brandName: 'Combiflam',
      status: 'In Stock',
    },
    {
      id: 'med-13',
      medicineName: 'Telmisartan 40 mg Tablet',
      genericName: 'Telmisartan IP 40 mg',
      brandName: 'Telma 40',
      status: 'In Stock',
    },
    {
      id: 'med-14',
      medicineName: 'Omeprazole 20 mg Capsule',
      genericName: 'Omeprazole Gastro-resistant IP 20 mg',
      brandName: 'Omez 20',
      status: 'Out of Stock',
    },
    {
      id: 'med-15',
      medicineName: 'Cholecalciferol (Vitamin D3) 60000 IU',
      genericName: 'Cholecalciferol IP 60,000 IU',
      brandName: 'Uprise-D3 60K',
      status: 'In Stock',
    },
  ],

  footer: {
    poweredByName: 'AutopilotKaro',
    poweredByUrl: 'https://autopilotkaro.com',
  },
};
