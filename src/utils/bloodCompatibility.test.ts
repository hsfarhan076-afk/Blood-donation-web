import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterDonors,
  findSmartBloodMatches,
  getCompatibleDonorGroups,
  getRecipientsForDonor,
  validateDonorForm,
  validateEmergencyRequestForm,
  validateSignUpForm,
} from './bloodCompatibility';
import { INITIAL_DONORS } from '../data/seedData';

test('RBC compatibility rules match standard ABO/Rh transfusion guidelines', () => {
  assert.deepEqual(getCompatibleDonorGroups('O-'), ['O-']);
  assert.deepEqual(getCompatibleDonorGroups('O+'), ['O+', 'O-']);
  assert.deepEqual(getCompatibleDonorGroups('A+'), ['A+', 'A-', 'O+', 'O-']);
  assert.deepEqual(getCompatibleDonorGroups('AB-'), ['AB-', 'A-', 'B-', 'O-']);
  assert.equal(getCompatibleDonorGroups('AB+').length, 8);
  assert.equal(getRecipientsForDonor('O-').length, 8);
  assert.deepEqual(getRecipientsForDonor('AB+'), ['AB+']);
});

test('Smart Blood Match finds compatible donors and prioritizes exact group matches', () => {
  const results = findSmartBloodMatches(INITIAL_DONORS, {
    requiredBloodGroup: 'A+',
    city: 'New York',
    availability: 'Available',
  });

  // In New York: Marcus Holloway (A+, Available) and Dr. Priya Nair (O-, Available)
  assert.equal(results.length, 2);
  assert.equal(results[0].donor.bloodGroup, 'A+');
  assert.equal(results[0].matchType, 'Exact Match');
  assert.equal(results[1].donor.bloodGroup, 'O-');
  assert.equal(results[1].matchType, 'Compatible Donor');
});

test('Smart Blood Match returns empty array when no compatible available donors exist in city', () => {
  const results = findSmartBloodMatches(INITIAL_DONORS, {
    requiredBloodGroup: 'O-',
    city: 'Denver',
    availability: 'Available',
  });
  assert.equal(results.length, 0);
});

test('Donor directory filter respects blood group, city, availability, and search query', () => {
  const filtered = filterDonors(INITIAL_DONORS, {
    bloodGroup: 'O-',
    city: 'All',
    availability: 'Available',
    searchQuery: 'Priya',
  });
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].fullName, 'Dr. Priya Nair');
});

test('Sign-up validation catches duplicate email, short password, and mismatched confirm password', () => {
  const errors = validateSignUpForm(
    {
      fullName: 'A',
      email: 'elena.vance@lifedrop.org',
      phoneNumber: '123',
      password: 'abc',
      confirmPassword: 'xyz',
      city: '',
    },
    ['elena.vance@lifedrop.org']
  );

  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.phoneNumber);
  assert.ok(errors.password);
  assert.ok(errors.confirmPassword);
  assert.ok(errors.city);

  const clean = validateSignUpForm(
    {
      fullName: 'Maya Lin',
      email: 'maya.lin@example.com',
      phoneNumber: '(212) 555-0190',
      password: 'securePassword',
      confirmPassword: 'securePassword',
      city: 'New York',
    },
    ['elena.vance@lifedrop.org']
  );
  assert.deepEqual(clean, {});
});

test('Donor registration validation enforces 18-65 age range and required fields', () => {
  const invalid = validateDonorForm({
    fullName: '',
    age: '16',
    gender: '',
    bloodGroup: 'INVALID',
    phoneNumber: '55',
    city: '',
    lastDonationDate: '2099-01-01',
    availability: '',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.age);
  assert.ok(invalid.gender);
  assert.ok(invalid.bloodGroup);
  assert.ok(invalid.phoneNumber);
  assert.ok(invalid.city);
  assert.ok(invalid.lastDonationDate);
  assert.ok(invalid.availability);

  const valid = validateDonorForm({
    fullName: 'Liam Turner',
    age: '28',
    gender: 'Male',
    bloodGroup: 'O-',
    phoneNumber: '(512) 555-0124',
    city: 'Austin',
    lastDonationDate: '2026-08-01',
    availability: 'Available',
  });
  assert.deepEqual(valid, {});
});

test('Emergency request validation checks units bounds and required clinical details', () => {
  const invalid = validateEmergencyRequestForm({
    patientName: '',
    bloodGroupRequired: '',
    hospitalName: '',
    city: '',
    contactNumber: '12',
    unitsRequired: '0',
    priority: '',
    additionalDetails: '',
  });
  assert.ok(invalid.patientName);
  assert.ok(invalid.bloodGroupRequired);
  assert.ok(invalid.hospitalName);
  assert.ok(invalid.city);
  assert.ok(invalid.contactNumber);
  assert.ok(invalid.unitsRequired);
  assert.ok(invalid.priority);

  const valid = validateEmergencyRequestForm({
    patientName: 'Claire Morgan',
    bloodGroupRequired: 'AB-',
    hospitalName: 'Mercy General Hospital',
    city: 'Chicago',
    contactNumber: '(312) 555-0195',
    unitsRequired: '3',
    priority: 'Critical',
    additionalDetails: 'ER Ward 4',
  });
  assert.deepEqual(valid, {});
});
