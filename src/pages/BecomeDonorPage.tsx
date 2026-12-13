import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HeartHandshake, ShieldCheck } from 'lucide-react';
import { useLifeDrop } from '../context/LifeDropContext';
import {
  AVAILABILITY_OPTIONS,
  GENDER_OPTIONS,
  MEDIA_ASSETS,
  SUPPORTED_CITIES,
} from '../data/seedData';
import type { AvailabilityStatus, BloodGroup, Donor, GenderOption } from '../types/lifedrop';
import { BLOOD_GROUPS, validateDonorForm } from '../utils/bloodCompatibility';
import { SafeImage } from '../components/SafeImage';

interface FormState {
  fullName: string;
  age: string;
  gender: string;
  bloodGroup: string;
  phoneNumber: string;
  city: string;
  lastDonationDate: string;
  availability: string;
}

const EMPTY_FORM: FormState = {
  fullName: '',
  age: '',
  gender: '',
  bloodGroup: '',
  phoneNumber: '',
  city: '',
  lastDonationDate: '',
  availability: 'Available',
};

export function BecomeDonorPage() {
  const { addDonor, currentUser } = useLifeDrop();
  const [form, setForm] = useState<FormState>({
    ...EMPTY_FORM,
    fullName: currentUser?.fullName ?? '',
    city: currentUser?.city ?? '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedDonor, setSubmittedDonor] = useState<Donor | null>(null);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateDonorForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const created = addDonor({
      fullName: form.fullName.trim(),
      age: Number(form.age),
      gender: form.gender as GenderOption,
      bloodGroup: form.bloodGroup as BloodGroup,
      phoneNumber: form.phoneNumber.trim(),
      city: form.city.trim(),
      lastDonationDate: form.lastDonationDate || 'First-time donor',
      availability: form.availability as AvailabilityStatus,
    });

    setSubmittedDonor(created);
    setForm(EMPTY_FORM);
    setErrors({});
  };

  return (
    <div className="bg-[#F6F8FB] min-h-[calc(100vh-4rem)] py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Guidance Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#E53945] mb-2">
                Voluntary Donor Registration
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102A43] tracking-tight">
                Become a Community Blood Donor
              </h1>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Add your blood group and city to the local LIFE DROP directory so emergency coordinators can connect with you when your blood type is needed nearby.
              </p>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3] bg-white">
              <SafeImage
                src={MEDIA_ASSETS.donorCareClinic}
                alt="Friendly blood donation clinician preparing safe sterile supplies"
                className="w-full h-full object-cover"
                fallbackLabel="Safe Donor Care"
              />
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="text-base font-bold text-[#102A43] flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#1565C0]" aria-hidden="true" />
                <span>Basic Eligibility Guidelines</span>
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#E53945] font-bold">·</span>
                  <span>Age between 18 and 65 years and feeling healthy on donation day.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E53945] font-bold">·</span>
                  <span>At least 56 days since your most recent whole-blood donation.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E53945] font-bold">·</span>
                  <span>Final clinical screening is always completed at a licensed hospital or blood bank.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            {submittedDonor && (
              <div
                role="status"
                className="mb-6 bg-emerald-50 border border-emerald-200 rounded-xl p-6 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-6 w-6 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-lg font-bold text-[#102A43]">
                      Donor Profile Saved Successfully
                    </h2>
                    <p className="mt-1 text-sm text-slate-700">
                      Thank you, <strong>{submittedDonor.fullName}</strong>! Your{' '}
                      <strong className="font-mono text-[#E53945]">
                        {submittedDonor.bloodGroup}
                      </strong>{' '}
                      profile in <strong>{submittedDonor.city}</strong> is now live in the LIFE DROP donor directory.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pl-9">
                  <Link
                    to={`/find-donors?group=${encodeURIComponent(submittedDonor.bloodGroup)}&city=${encodeURIComponent(submittedDonor.city)}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#1565C0] hover:bg-[#0F4FA0] rounded-lg"
                  >
                    <span>View in Donor Directory</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSubmittedDonor(null)}
                    className="px-4 py-2 text-sm font-semibold text-[#102A43] border border-slate-300 bg-white hover:bg-slate-50 rounded-lg cursor-pointer"
                  >
                    Register Another Donor
                  </button>
                </div>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
                <HeartHandshake className="h-5 w-5 text-[#E53945]" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#102A43]">
                  Donor Registration Form
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="donor-full-name"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Full Name <span className="text-[#E53945]">*</span>
                  </label>
                  <input
                    id="donor-full-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="e.g. Jordan Ellis"
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-[#E53945]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="donor-age"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Age (18–65) <span className="text-[#E53945]">*</span>
                  </label>
                  <input
                    id="donor-age"
                    type="number"
                    min={18}
                    max={65}
                    value={form.age}
                    onChange={(e) => handleChange('age', e.target.value)}
                    placeholder="e.g. 29"
                    aria-invalid={Boolean(errors.age)}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                  />
                  {errors.age && (
                    <p className="mt-1.5 text-xs font-medium text-[#E53945]">
                      {errors.age}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="donor-gender"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Gender <span className="text-[#E53945]">*</span>
                  </label>
                  <select
                    id="donor-gender"
                    value={form.gender}
                    onChange={(e) => handleChange('gender', e.target.value)}
                    aria-invalid={Boolean(errors.gender)}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                  >
                    <option value="">Select gender</option>
                    {GENDER_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.gender && (
                    <p className="mt-1.5 text-xs font-medium text-[#E53945]">
                      {errors.gender}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="donor-blood-group"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Blood Group <span className="text-[#E53945]">*</span>
                  </label>
                  <select
                    id="donor-blood-group"
                    value={form.bloodGroup}
                    onChange={(e) => handleChange('bloodGroup', e.target.value)}
                    aria-invalid={Boolean(errors.bloodGroup)}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                  >
                    <option value="">Select blood group</option>
                    {BLOOD_GROUPS.map((group) => (
                      <option key={group} value={group}>
                        {group}
                      </option>
                    ))}
                  </select>
                  {errors.bloodGroup && (
                    <p className="mt-1.5 text-xs font-medium text-[#E53945]">
                      {errors.bloodGroup}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="donor-phone"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Phone Number <span className="text-[#E53945]">*</span>
                  </label>
                  <input
                    id="donor-phone"
                    type="tel"
                    value={form.phoneNumber}
                    onChange={(e) => handleChange('phoneNumber', e.target.value)}
                    placeholder="e.g. (212) 555-0184"
                    aria-invalid={Boolean(errors.phoneNumber)}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                  />
                  {errors.phoneNumber && (
                    <p className="mt-1.5 text-xs font-medium text-[#E53945]">
                      {errors.phoneNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="donor-city"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    City <span className="text-[#E53945]">*</span>
                  </label>
                  <select
                    id="donor-city"
                    value={form.city}
                    onChange={(e) => handleChange('city', e.target.value)}
                    aria-invalid={Boolean(errors.city)}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                  >
                    <option value="">Select city</option>
                    {SUPPORTED_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  {errors.city && (
                    <p className="mt-1.5 text-xs font-medium text-[#E53945]">
                      {errors.city}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="donor-last-donation"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Last Donation Date{' '}
                    <span className="text-xs font-normal text-slate-500">(optional)</span>
                  </label>
                  <input
                    id="donor-last-donation"
                    type="date"
                    value={form.lastDonationDate}
                    onChange={(e) => handleChange('lastDonationDate', e.target.value)}
                    aria-invalid={Boolean(errors.lastDonationDate)}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                  />
                  {errors.lastDonationDate && (
                    <p className="mt-1.5 text-xs font-medium text-[#E53945]">
                      {errors.lastDonationDate}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="donor-availability"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Current Availability <span className="text-[#E53945]">*</span>
                  </label>
                  <select
                    id="donor-availability"
                    value={form.availability}
                    onChange={(e) => handleChange('availability', e.target.value)}
                    aria-invalid={Boolean(errors.availability)}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                  >
                    {AVAILABILITY_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                  {errors.availability && (
                    <p className="mt-1.5 text-xs font-medium text-[#E53945]">
                      {errors.availability}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
                <p className="text-xs text-slate-500">
                  Demo records are stored locally in your browser via localStorage.
                </p>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#E53945] hover:bg-[#C82834] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  Register as Donor
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
