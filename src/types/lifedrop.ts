export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export type AvailabilityStatus = 'Available' | 'Recently Donated' | 'Unavailable';

export type GenderOption = 'Female' | 'Male' | 'Non-binary' | 'Prefer not to say';

export type EmergencyPriority = 'Critical' | 'Urgent' | 'Standard';

export type RequestStatus = 'Open' | 'Fulfilled';

export interface Donor {
  id: string;
  fullName: string;
  age: number;
  gender: GenderOption;
  bloodGroup: BloodGroup;
  phoneNumber: string;
  city: string;
  lastDonationDate: string;
  availability: AvailabilityStatus;
  createdAt: string;
}

export interface EmergencyRequest {
  id: string;
  patientName: string;
  bloodGroupRequired: BloodGroup;
  hospitalName: string;
  city: string;
  contactNumber: string;
  unitsRequired: number;
  priority: EmergencyPriority;
  additionalDetails: string;
  status: RequestStatus;
  createdAt: string;
}

export interface DemoUser {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
  city: string;
  createdAt: string;
}

export interface AuthSession {
  userId: string;
  fullName: string;
  email: string;
  city: string;
  rememberMe: boolean;
}

export interface SmartMatchResult {
  donor: Donor;
  matchType: 'Exact Match' | 'Compatible Donor';
  isSameCity: boolean;
}
