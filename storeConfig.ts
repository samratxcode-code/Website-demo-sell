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
  brandName: string;
  genericName: string;
  manufacturer: string;
  packSize: string;
  /** Price to Retailer (INR) — displayed in Hospital Pharmacy View */
  ptr: number;
  /** Price to Consumer / MRP (INR) — displayed in Hospital Pharmacy View */
  ptc: number;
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
  /** Optional override URL for the QR code. Leave empty string "" to use the live site URL automatically. */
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
    email: string;
    timingsSummary: string;
    weeklyOff: string;
    googleMapsUrl: string;
    storePhotoUrl: string;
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
    addressLine2: 'Station Road, Near Civil Hospital Crossing, Gomti Nagar',
    city: 'Lucknow',
    district: 'Lucknow',
    state: 'Uttar Pradesh',
    pinCode: '226010',
    phoneDisplay: '+91 98390 42180',
    phoneTel: '+919839042180',
    email: 'kalyanmedicos.lko@example.in',
    timingsSummary: '8:30 AM – 10:30 PM (Mon–Sun)',
    weeklyOff: 'Open all 7 days',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Gomti+Nagar+Lucknow+Uttar+Pradesh+226010',
    storePhotoUrl: '/src/assets/images/pharmacy_counter_photo_1798364576968.jpg',
  },

  drugLicense: {
    holderName: 'Rajesh Kumar Srivastava',
    firmConstitution: 'Proprietorship',
    issuingAuthority: 'Assistant Commissioner (Drugs), Lucknow Division',
    districtOffice: 'UP FSDA Licensing Authority, Sector 18, Lucknow',
    validitySummary: 'Valid up to 14 Aug 2030',
    premisesArea: '24.5 Sq. Meters (Air-Conditioned Cold Chain Storage)',
    licenses: [
      {
        formLabel: 'Form 20',
        licenseNumber: 'UP/LKO/20/2025/04821',
        category: 'Retail sale of drugs other than those specified in Schedules C, C(1) and X',
        issueDate: '15 Aug 2025',
        validUpto: '14 Aug 2030',
      },
      {
        formLabel: 'Form 21',
        licenseNumber: 'UP/LKO/21/2025/04822',
        category: 'Retail sale of drugs specified in Schedules C and C(1) (excluding Schedule X)',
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
    qualification: 'B.Pharm (Registered Pharmacist)',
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
      brandName: 'Dolo 650',
      genericName: 'Paracetamol (Acetaminophen) IP 650 mg',
      manufacturer: 'Micro Labs Ltd.',
      packSize: 'Strip of 15 tablets',
      ptr: 26.40,
      ptc: 34.00,
      status: 'In Stock',
    },
    {
      id: 'med-02',
      medicineName: 'Azithromycin 500 mg Tablet',
      brandName: 'Azithral 500',
      genericName: 'Azithromycin IP 500 mg',
      manufacturer: 'Alembic Pharmaceuticals Ltd.',
      packSize: 'Strip of 5 tablets',
      ptr: 98.50,
      ptc: 132.00,
      status: 'In Stock',
    },
    {
      id: 'med-03',
      medicineName: 'Pantoprazole 40 mg Tablet',
      brandName: 'Pan 40',
      genericName: 'Pantoprazole Sodium Gastro-resistant IP 40 mg',
      manufacturer: 'Alkem Laboratories Ltd.',
      packSize: 'Strip of 15 tablets',
      ptr: 121.80,
      ptc: 162.50,
      status: 'In Stock',
    },
    {
      id: 'med-04',
      medicineName: 'Cetirizine 10 mg Tablet',
      brandName: 'Cetzine 10',
      genericName: 'Cetirizine Hydrochloride IP 10 mg',
      manufacturer: 'GlaxoSmithKline Pharma Ltd.',
      packSize: 'Strip of 10 tablets',
      ptr: 16.20,
      ptc: 22.00,
      status: 'In Stock',
    },
    {
      id: 'med-05',
      medicineName: 'Amoxicillin 500 mg + Clavulanic Acid 125 mg',
      brandName: 'Augmentin 625 Duo',
      genericName: 'Amoxycillin Trihydrate & Potassium Clavulanate IP',
      manufacturer: 'GlaxoSmithKline Pharma Ltd.',
      packSize: 'Strip of 10 tablets',
      ptr: 164.00,
      ptc: 223.10,
      status: 'In Stock',
    },
    {
      id: 'med-06',
      medicineName: 'Metformin 500 mg SR Tablet',
      brandName: 'Glycomet-500 SR',
      genericName: 'Metformin Hydrochloride Sustained Release IP 500 mg',
      manufacturer: 'USV Private Ltd.',
      packSize: 'Strip of 20 tablets',
      ptr: 35.60,
      ptc: 48.00,
      status: 'In Stock',
    },
    {
      id: 'med-07',
      medicineName: 'Atorvastatin 10 mg Tablet',
      brandName: 'Atorva 10',
      genericName: 'Atorvastatin Calcium IP 10 mg',
      manufacturer: 'Zydus Lifesciences Ltd.',
      packSize: 'Strip of 15 tablets',
      ptr: 72.10,
      ptc: 98.00,
      status: 'Low Stock',
    },
    {
      id: 'med-08',
      medicineName: 'Amlodipine 5 mg Tablet',
      brandName: 'Amlong 5',
      genericName: 'Amlodipine Besilate IP 5 mg',
      manufacturer: 'Micro Labs Ltd.',
      packSize: 'Strip of 15 tablets',
      ptr: 31.40,
      ptc: 43.20,
      status: 'In Stock',
    },
    {
      id: 'med-09',
      medicineName: 'Montelukast 10 mg + Levocetirizine 5 mg',
      brandName: 'Montair-LC',
      genericName: 'Montelukast Sodium & Levocetirizine HCl IP',
      manufacturer: 'Cipla Ltd.',
      packSize: 'Strip of 15 tablets',
      ptr: 248.00,
      ptc: 334.00,
      status: 'In Stock',
    },
    {
      id: 'med-10',
      medicineName: 'Cefixime 200 mg Tablet',
      brandName: 'Taxim-O 200',
      genericName: 'Cefixime Trihydrate IP 200 mg',
      manufacturer: 'Alkem Laboratories Ltd.',
      packSize: 'Strip of 10 tablets',
      ptr: 89.20,
      ptc: 120.50,
      status: 'Low Stock',
    },
    {
      id: 'med-11',
      medicineName: 'Oral Rehydration Salts (ORS) Powder',
      brandName: 'Electral Powder',
      genericName: 'Sodium Chloride, Potassium Chloride, Sodium Citrate & Dextrose IP',
      manufacturer: 'FDC Ltd.',
      packSize: 'Sachet of 21.8 g',
      ptr: 16.50,
      ptc: 22.40,
      status: 'In Stock',
    },
    {
      id: 'med-12',
      medicineName: 'Ibuprofen 400 mg + Paracetamol 325 mg',
      brandName: 'Combiflam',
      genericName: 'Ibuprofen & Paracetamol Tablets IP',
      manufacturer: 'Sanofi Consumer Healthcare India Ltd.',
      packSize: 'Strip of 20 tablets',
      ptr: 34.80,
      ptc: 47.60,
      status: 'In Stock',
    },
    {
      id: 'med-13',
      medicineName: 'Telmisartan 40 mg Tablet',
      brandName: 'Telma 40',
      genericName: 'Telmisartan IP 40 mg',
      manufacturer: 'Glenmark Pharmaceuticals Ltd.',
      packSize: 'Strip of 15 tablets',
      ptr: 168.50,
      ptc: 229.00,
      status: 'In Stock',
    },
    {
      id: 'med-14',
      medicineName: 'Omeprazole 20 mg Capsule',
      brandName: 'Omez 20',
      genericName: 'Omeprazole Gastro-resistant IP 20 mg',
      manufacturer: "Dr. Reddy's Laboratories Ltd.",
      packSize: 'Strip of 20 capsules',
      ptr: 44.00,
      ptc: 61.50,
      status: 'Out of Stock',
    },
    {
      id: 'med-15',
      medicineName: 'Cholecalciferol (Vitamin D3) 60000 IU',
      brandName: 'Uprise-D3 60K',
      genericName: 'Cholecalciferol Granules / Softgel IP 60,000 IU',
      manufacturer: 'Alkem Laboratories Ltd.',
      packSize: 'Strip of 4 capsules',
      ptr: 96.40,
      ptc: 130.00,
      status: 'In Stock',
    },
  ],

  footer: {
    poweredByName: 'AutopilotKaro',
    poweredByUrl: 'https://autopilotkaro.com',
  },
};
