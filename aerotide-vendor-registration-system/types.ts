
export interface VendorDocument {
  name: string;
  fileData: string | null; // Base64 string
  fileName: string | null;
}

export interface VendorFormData {
  // Section 1
  legalName: string;
  tradeName: string;
  orgType: string;
  year: string;
  registeredAddress: string;
  communicationAddress: string;
  contactPerson: string;
  designation: string;
  phone: string;
  email: string;
  
  // Section 2
  natureOfServices: string[];
  otherService: string;
  areasOfOperation: string;
  majorClients: string;
  
  // Section 3
  panNumber: string;
  gstin: string;
  gstType: 'Regular' | 'Composition' | '';
  tan: string;
  msmeNumber: string;
  iec: string;
  
  // Section 4
  bankName: string;
  branchName: string;
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  accountType: 'Current' | 'Savings' | '';
  
  // Section 5
  uploadedDocuments: VendorDocument[];
  
  // Section 6
  authSignatoryName: string;
  authDesignation: string;
  date: string;
  city: string;
  agreed: boolean;
}

export enum OrganizationType {
  PROPRIETORSHIP = 'PROPRIETORSHIP',
  PARTNERSHIP = 'PARTNERSHIP',
  PVT_LTD = 'PVT LTD',
  LTD = 'LTD',
  LLP = 'LLP'
}

export const SERVICES = [
  'TRANSPORTATION',
  'FREIGHT FORWARDING',
  'CUSTOMS CLEARANCE (CHA)',
  'WAREHOUSING',
  'LAST MILE DELIVERY'
];

export const DOCUMENTS = [
  'Certificate of Incorporation / Registration',
  'PAN Card',
  'GST Certificate',
  'Cancelled Cheque',
  'Address Proof',
  'MSME Certificate (if applicable)',
  'Authorization Letter / Board Resolution'
];
