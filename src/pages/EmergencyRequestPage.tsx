import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { useLifeDrop } from '../context/LifeDropContext';
import { PRIORITY_OPTIONS, SUPPORTED_CITIES } from '../data/seedData';
import type {
  BloodGroup,
  EmergencyPriority,
  EmergencyRequest,
} from '../types/lifedrop';
import {
  BLOOD_GROUPS,
  validateEmergencyRequestForm,
} from '../utils/bloodCompatibility';

interface RequestFormState {
  patientName: string;
  bloodGroupRequired: string;
  hospitalName: string;
  city: string;
  contactNumber: string;
  unitsRequired: string;
  priority: string;
  additionalDetails: string;
}

export function EmergencyRequestPage() {
  const { requests, addEmergencyRequest } = useLifeDrop();
  const [searchParams] = useSearchParams();

  const initialGroup = searchParams.get('group');
  const initialCity = searchParams.get('city');

  const [form, setForm] = useState<RequestFormState>({
    patientName: '',
    bloodGroupRequired:
      initialGroup && BLOOD_GROUPS.includes(initialGroup as BloodGroup)
        ? initialGroup
        : '',
    hospitalName: '',
    city: initialCity || '',
    contactNumber: '',
    unitsRequired: '2',
    priority: 'Urgent',
    additionalDetails: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRequest, setSubmittedRequest] =
    useState<EmergencyRequest | null>(null);

  const handleChange = (field: keyof RequestFormState, value: string) => {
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
    const validationErrors = validateEmergencyRequestForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const saved = addEmergencyRequest({
      patientName: form.patientName.trim(),
      bloodGroupRequired: form.bloodGroupRequired as BloodGroup,
      hospitalName: form.hospitalName.trim(),
      city: form.city.trim(),
      contactNumber: form.contactNumber.trim(),
      unitsRequired: Number(form.unitsRequired),
      priority: form.priority as EmergencyPriority,
      additionalDetails: form.additionalDetails.trim(),
    });

    setSubmittedRequest(saved);
    setForm({
      patientName: '',
      bloodGroupRequired: '',
      hospitalName: '',
      city: '',
      contactNumber: '',
      unitsRequired: '2',
      priority: 'Urgent',
      additionalDetails: '',
    });
    setErrors({});
  };

  const priorityTextColor = (priority: EmergencyPriority) => {
    if (priority === 'Critical') return 'text-[#E53945] font-bold';
    if (priority === 'Urgent') return 'text-amber-700 font-semibold';
    return 'text-[#1565C0] font-semibold';
  };

  const openRequests = requests.filter((r) => r.status === 'Open');

  return (
    <div className="bg-[#F6F8FB] min-h-[calc(100vh-4rem)] py-10 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#E53945] mb-2">
              Urgent Blood Coordination
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102A43] tracking-tight">
              Emergency Blood Request
            </h1>
            <p className="mt-2 text-base text-slate-600 max-w-2xl">
              Submit an urgent blood request for a patient or hospital ward. Submitted requests are saved immediately in this browser and surfaced in the Admin Dashboard.
            </p>
          </div>
          <Link
            to="/smart-match"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1565C0] bg-white border border-[#1565C0] hover:bg-[#EFF6FF] rounded-lg whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Run Smart Blood Match</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Request Form */}
          <div className="lg:col-span-7 space-y-6">
            {submittedRequest && (
              <div
                role="status"
                className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-6 w-6 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-lg font-bold text-[#102A43]">
                      Emergency Request Submitted
                    </h2>
                    <p className="mt-1 text-sm text-slate-700">
                      Request for <strong>{submittedRequest.patientName}</strong> (
                      <strong className="font-mono text-[#E53945]">
                        {submittedRequest.bloodGroupRequired}
                      </strong>
                      , {submittedRequest.unitsRequired}{' '}
                      {submittedRequest.unitsRequired === 1 ? 'unit' : 'units'}) at{' '}
                      <strong>{submittedRequest.hospitalName}</strong> has been saved to localStorage.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pl-9">
                  <Link
                    to={`/smart-match?group=${encodeURIComponent(
                      submittedRequest.bloodGroupRequired
                    )}&city=${encodeURIComponent(submittedRequest.city)}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#1565C0] hover:bg-[#0F4FA0] rounded-lg"
                  >
                    <span>Find Compatible Donors Now</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSubmittedRequest(null)}
                    className="px-4 py-2 text-sm font-semibold text-[#102A43] border border-slate-300 bg-white hover:bg-slate-50 rounded-lg cursor-pointer"
                  >
                    Dismiss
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
                <AlertCircle className="h-5 w-5 text-[#E53945]" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#102A43]">
                  Patient &amp; Hospital Details
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="req-patient-name"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Patient Name <span className="text-[#E53945]">*</span>
                  </label>
                  <input
                    id="req-patient-name"
                    type="text"
                    value={form.patientName}
                    onChange={(e) => handleChange('patientName', e.target.value)}
                    placeholder="e.g. Samuel Reed"
                    aria-invalid={Boolean(errors.patientName)}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                  />
                  {errors.patientName && (
                    <p className="mt-1.5 text-xs font-medium text-[#E53945]">
                      {errors.patientName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="req-blood-group"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Blood Group Required <span className="text-[#E53945]">*</span>
                  </label>
                  <select
                    id="req-blood-group"
                    value={form.bloodGroupRequired}
                    onChange={(e) =>
                      handleChange('bloodGroupRequired', e.target.value)
                    }
                    aria-invalid={Boolean(errors.bloodGroupRequired)}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                  >
                    <option value="">Select blood group</option>
                    {BLOOD_GROUPS.map((group) => (
                      <option key={group} value={group}>
                        {group}
                      </option>
                    ))}
                  </select>
                  {errors.bloodGroupRequired && (
                    <p className="mt-1.5 text-xs font-medium text-[#E53945]">
                      {errors.bloodGroupRequired}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="req-units"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Units Required <span className="text-[#E53945]">*</span>
                  </label>
                  <input
                    id="req-units"
                    type="number"
                    min={1}
                    max={20}
                    value={form.unitsRequired}
                    onChange={(e) => handleChange('unitsRequired', e.target.value)}
                    aria-invalid={Boolean(errors.unitsRequired)}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#102A43] tabular-nums focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                  />
                  {errors.unitsRequired && (
                    <p className="mt-1.5 text-xs font-medium text-[#E53945]">
                      {errors.unitsRequired}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="req-hospital"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Hospital Name <span className="text-[#E53945]">*</span>
                  </label>
                  <input
                    id="req-hospital"
                    type="text"
                    value={form.hospitalName}
                    onChange={(e) => handleChange('hospitalName', e.target.value)}
                    placeholder="e.g. City General Medical Center"
                    aria-invalid={Boolean(errors.hospitalName)}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                  />
                  {errors.hospitalName && (
                    <p className="mt-1.5 text-xs font-medium text-[#E53945]">
                      {errors.hospitalName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="req-city"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    City <span className="text-[#E53945]">*</span>
                  </label>
                  <select
                    id="req-city"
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
                    htmlFor="req-contact"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Contact Number <span className="text-[#E53945]">*</span>
                  </label>
                  <input
                    id="req-contact"
                    type="tel"
                    value={form.contactNumber}
                    onChange={(e) => handleChange('contactNumber', e.target.value)}
                    placeholder="e.g. (312) 555-0192"
                    aria-invalid={Boolean(errors.contactNumber)}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                  />
                  {errors.contactNumber && (
                    <p className="mt-1.5 text-xs font-medium text-[#E53945]">
                      {errors.contactNumber}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="req-priority"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Emergency Priority <span className="text-[#E53945]">*</span>
                  </label>
                  <select
                    id="req-priority"
                    value={form.priority}
                    onChange={(e) => handleChange('priority', e.target.value)}
                    aria-invalid={Boolean(errors.priority)}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                  >
                    {PRIORITY_OPTIONS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                  {errors.priority && (
                    <p className="mt-1.5 text-xs font-medium text-[#E53945]">
                      {errors.priority}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="req-details"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Additional Details{' '}
                    <span className="text-xs font-normal text-slate-500">
                      (ward, liaison desk, or notes)
                    </span>
                  </label>
                  <textarea
                    id="req-details"
                    rows={3}
                    value={form.additionalDetails}
                    onChange={(e) =>
                      handleChange('additionalDetails', e.target.value)
                    }
                    placeholder="Provide hospital wing, transfusion timing, or blood bank desk contact notes."
                    className="w-full p-3.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  For life-threatening emergencies, always contact local emergency medical services first.
                </p>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#E53945] hover:bg-[#C82834] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  Submit Emergency Request
                </button>
              </div>
            </form>
          </div>

          {/* Live Open Emergency Requests Sidebar */}
          <aside className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#102A43]">
                Active Emergency Requests
              </h2>
              <span className="text-xs font-semibold text-slate-500 tabular-nums">
                {openRequests.length} open
              </span>
            </div>

            {openRequests.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-sm text-slate-600">
                No active emergency requests right now. New submissions will appear here immediately.
              </div>
            ) : (
              <div className="space-y-4" data-testid="active-requests-list">
                {openRequests.map((req) => (
                  <article
                    key={req.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className={`text-xs ${priorityTextColor(req.priority)}`}>
                          {req.priority} Priority · {req.unitsRequired}{' '}
                          {req.unitsRequired === 1 ? 'Unit' : 'Units'} Required
                        </p>
                        <h3 className="mt-1 text-base font-bold text-[#102A43]">
                          {req.patientName}
                        </h3>
                      </div>
                      <span className="h-10 w-10 rounded-lg bg-[#FDECEE] text-[#E53945] font-mono text-sm font-extrabold flex items-center justify-center shrink-0">
                        {req.bloodGroupRequired}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-600">
                      <p className="flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5 text-[#1565C0] shrink-0" aria-hidden="true" />
                        <span>{req.hospitalName}</span>
                      </p>
                      <p className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          {req.city}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                          <Phone className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          {req.contactNumber}
                        </span>
                      </p>
                    </div>

                    {req.additionalDetails && (
                      <p className="text-xs text-slate-500 leading-relaxed pt-2 border-t border-slate-100">
                        {req.additionalDetails}
                      </p>
                    )}

                    <div className="pt-1">
                      <Link
                        to={`/smart-match?group=${encodeURIComponent(
                          req.bloodGroupRequired
                        )}&city=${encodeURIComponent(req.city)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1565C0] hover:text-[#0F4FA0]"
                      >
                        <span>Match Compatible Donors</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
