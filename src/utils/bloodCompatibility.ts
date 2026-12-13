import type {
  AvailabilityStatus,
  BloodGroup,
  Donor,
  SmartMatchResult,
} from '../types/lifedrop';

export const BLOOD_GROUPS: BloodGroup[] = [
  'A+',
  'A-',
  'B+',
  'B-',
  'AB+',
  'AB-',
  'O+',
  'O-',
];

/**
 * Medically standard Red Blood Cell (RBC) compatibility table:
 * Maps a recipient blood group to the donor blood groups compatible for RBC transfusion.
 */
export const RECIPIENT_COMPATIBLE_DONORS: Record<BloodGroup, BloodGroup[]> = {
  'O-': ['O-'],
  'O+': ['O+', 'O-'],
  'A-': ['A-', 'O-'],
  'A+': ['A+', 'A-', 'O+', 'O-'],
  'B-': ['B-', 'O-'],
  'B+': ['B+', 'B-', 'O+', 'O-'],
  'AB-': ['AB-', 'A-', 'B-', 'O-'],
  'AB+': ['AB+', 'AB-', 'A+', 'A-', 'B+', 'B-', 'O+', 'O-'],
};

/**
 * Maps a donor blood group to the recipient blood groups that can receive their red blood cells.
 */
export const DONOR_CAN_GIVE_TO: Record<BloodGroup, BloodGroup[]> = {
  'O-': ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
  'O+': ['O+', 'A+', 'B+', 'AB+'],
  'A-': ['A-', 'A+', 'AB-', 'AB+'],
  'A+': ['A+', 'AB+'],
  'B-': ['B-', 'B+', 'AB-', 'AB+'],
  'B+': ['B+', 'AB+'],
  'AB-': ['AB-', 'AB+'],
  'AB+': ['AB+'],
};

export function getCompatibleDonorGroups(recipientGroup: BloodGroup): BloodGroup[] {
  return RECIPIENT_COMPATIBLE_DONORS[recipientGroup];
}

export function getRecipientsForDonor(donorGroup: BloodGroup): BloodGroup[] {
  return DONOR_CAN_GIVE_TO[donorGroup];
}

export interface DonorFilterOptions {
  bloodGroup?: BloodGroup | 'All';
  city?: string;
  availability?: AvailabilityStatus | 'All';
  searchQuery?: string;
}

export function filterDonors(donors: Donor[], filters: DonorFilterOptions): Donor[] {
  const query = (filters.searchQuery ?? '').trim().toLowerCase();

  return donors.filter((donor) => {
    if (filters.bloodGroup && filters.bloodGroup !== 'All' && donor.bloodGroup !== filters.bloodGroup) {
      return false;
    }
    if (filters.city && filters.city !== 'All' && donor.city.toLowerCase() !== filters.city.toLowerCase()) {
      return false;
    }
    if (filters.availability && filters.availability !== 'All' && donor.availability !== filters.availability) {
      return false;
    }
    if (query) {
      const searchable = `${donor.fullName} ${donor.city} ${donor.bloodGroup}`.toLowerCase();
      if (!searchable.includes(query)) {
        return false;
      }
    }
    return true;
  });
}

export interface SmartMatchCriteria {
  requiredBloodGroup: BloodGroup;
  city: string;
  availability: AvailabilityStatus | 'All';
}

/**
 * Smart Blood Match engine:
 * Finds donors whose blood group is RBC-compatible with the required recipient blood group,
 * filtered by city (or 'All') and availability, sorted with exact blood group matches first.
 */
export function findSmartBloodMatches(
  donors: Donor[],
  criteria: SmartMatchCriteria
): SmartMatchResult[] {
  const compatibleGroups = new Set(getCompatibleDonorGroups(criteria.requiredBloodGroup));

  const matches: SmartMatchResult[] = [];

  for (const donor of donors) {
    if (!compatibleGroups.has(donor.bloodGroup)) {
      continue;
    }
    if (criteria.city !== 'All' && donor.city.toLowerCase() !== criteria.city.toLowerCase()) {
      continue;
    }
    if (criteria.availability !== 'All' && donor.availability !== criteria.availability) {
      continue;
    }

    matches.push({
      donor,
      matchType: donor.bloodGroup === criteria.requiredBloodGroup ? 'Exact Match' : 'Compatible Donor',
      isSameCity: criteria.city === 'All' || donor.city.toLowerCase() === criteria.city.toLowerCase(),
    });
  }

  const availabilityRank: Record<AvailabilityStatus, number> = {
    Available: 0,
    'Recently Donated': 1,
    Unavailable: 2,
  };

  return matches.sort((a, b) => {
    if (a.matchType !== b.matchType) {
      return a.matchType === 'Exact Match' ? -1 : 1;
    }
    const availDiff = availabilityRank[a.donor.availability] - availabilityRank[b.donor.availability];
    if (availDiff !== 0) {
      return availDiff;
    }
    return a.donor.fullName.localeCompare(b.donor.fullName);
  });
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGIT_PATTERN = /\d/g;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.match(PHONE_DIGIT_PATTERN) ?? [];
  return digits.length >= 7 && digits.length <= 15;
}

export interface SignUpFormValues {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  city: string;
}

export function validateSignUpForm(
  values: SignUpFormValues,
  existingEmails: string[] = []
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  } else if (existingEmails.some((e) => e.toLowerCase() === values.email.trim().toLowerCase())) {
    errors.email = 'An account with this email already exists. Please log in instead.';
  }
  if (!isValidPhone(values.phoneNumber)) {
    errors.phoneNumber = 'Please enter a valid phone number (at least 7 digits).';
  }
  if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters long.';
  }
  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  if (values.city.trim().length < 2) {
    errors.city = 'Please select or enter your city.';
  }

  return errors;
}

export interface DonorFormValues {
  fullName: string;
  age: string;
  gender: string;
  bloodGroup: string;
  phoneNumber: string;
  city: string;
  lastDonationDate: string;
  availability: string;
}

export function validateDonorForm(values: DonorFormValues): Record<string, string> {
  const errors: Record<string, string> = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter the donor’s full name.';
  }
  const ageNum = Number(values.age);
  if (!values.age || Number.isNaN(ageNum) || !Number.isInteger(ageNum) || ageNum < 18 || ageNum > 65) {
    errors.age = 'Donors must be between 18 and 65 years old.';
  }
  if (!values.gender) {
    errors.gender = 'Please select a gender option.';
  }
  if (!BLOOD_GROUPS.includes(values.bloodGroup as BloodGroup)) {
    errors.bloodGroup = 'Please select a valid blood group.';
  }
  if (!isValidPhone(values.phoneNumber)) {
    errors.phoneNumber = 'Please provide a valid contact phone number.';
  }
  if (values.city.trim().length < 2) {
    errors.city = 'Please select or enter a city.';
  }
  if (values.lastDonationDate) {
    const parsed = new Date(values.lastDonationDate);
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    if (Number.isNaN(parsed.getTime()) || parsed > today) {
      errors.lastDonationDate = 'Last donation date cannot be in the future.';
    }
  }
  if (!values.availability) {
    errors.availability = 'Please select current availability.';
  }

  return errors;
}

export interface EmergencyRequestFormValues {
  patientName: string;
  bloodGroupRequired: string;
  hospitalName: string;
  city: string;
  contactNumber: string;
  unitsRequired: string;
  priority: string;
  additionalDetails: string;
}

export function validateEmergencyRequestForm(
  values: EmergencyRequestFormValues
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (values.patientName.trim().length < 2) {
    errors.patientName = 'Please enter the patient’s full name.';
  }
  if (!BLOOD_GROUPS.includes(values.bloodGroupRequired as BloodGroup)) {
    errors.bloodGroupRequired = 'Please select the required blood group.';
  }
  if (values.hospitalName.trim().length < 2) {
    errors.hospitalName = 'Please enter the hospital or clinic name.';
  }
  if (values.city.trim().length < 2) {
    errors.city = 'Please select or enter the city.';
  }
  if (!isValidPhone(values.contactNumber)) {
    errors.contactNumber = 'Please enter a reachable phone number.';
  }
  const units = Number(values.unitsRequired);
  if (!values.unitsRequired || Number.isNaN(units) || !Number.isInteger(units) || units < 1 || units > 20) {
    errors.unitsRequired = 'Units required must be a whole number between 1 and 20.';
  }
  if (!values.priority) {
    errors.priority = 'Please choose an emergency priority level.';
  }

  return errors;
}
