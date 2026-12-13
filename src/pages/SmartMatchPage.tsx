import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ShieldAlert,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useLifeDrop } from '../context/LifeDropContext';
import { AVAILABILITY_OPTIONS, SUPPORTED_CITIES } from '../data/seedData';
import type { AvailabilityStatus, BloodGroup, Donor } from '../types/lifedrop';
import {
  BLOOD_GROUPS,
  findSmartBloodMatches,
  getCompatibleDonorGroups,
} from '../utils/bloodCompatibility';
import { DonorContactModal } from '../components/DonorContactModal';

export function SmartMatchPage() {
  const { donors } = useLifeDrop();
  const [searchParams] = useSearchParams();

  const initialGroupParam = searchParams.get('group');
  const initialGroup: BloodGroup =
    initialGroupParam && BLOOD_GROUPS.includes(initialGroupParam as BloodGroup)
      ? (initialGroupParam as BloodGroup)
      : 'A+';

  const [requiredBloodGroup, setRequiredBloodGroup] = useState<BloodGroup>(initialGroup);
  const [selectedCity, setSelectedCity] = useState<string>(
    searchParams.get('city') || 'All'
  );
  const [availability, setAvailability] = useState<AvailabilityStatus | 'All'>('Available');
  const [selectedDonor, setSelectedDonor] = useState<Donor | null>(null);

  const cityOptions = useMemo(() => {
    const unique = new Set<string>(SUPPORTED_CITIES);
    donors.forEach((d) => unique.add(d.city));
    return Array.from(unique).sort((a, b) => a.localeCompare(b));
  }, [donors]);

  const compatibleGroups = useMemo(
    () => getCompatibleDonorGroups(requiredBloodGroup),
    [requiredBloodGroup]
  );

  const matches = useMemo(
    () =>
      findSmartBloodMatches(donors, {
        requiredBloodGroup,
        city: selectedCity,
        availability,
      }),
    [donors, requiredBloodGroup, selectedCity, availability]
  );

  const renderAvailability = (status: AvailabilityStatus) => {
    if (status === 'Available') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Available</span>
        </span>
      );
    }
    if (status === 'Recently Donated') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Recently Donated</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Unavailable</span>
      </span>
    );
  };

  return (
    <div className="bg-[#F6F8FB] min-h-[calc(100vh-4rem)]">
      <div className="bg-[#102A43] text-white border-b border-[#1D3E5E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-[#FF8A92] inline-flex items-center gap-1.5 mb-2">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Smart Blood Match</span>
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Compatible Donor Matcher
              </h1>
              <p className="mt-2 text-base text-slate-300 max-w-2xl">
                Search registered donors whose red blood cell group is compatible with the patient’s required blood group, filtered by city and donor availability.
              </p>
            </div>
            <Link
              to="/find-donors"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FF8A92] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Browse Full Donor Directory</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Mandatory Clinical Disclaimer */}
        <div
          role="note"
          className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-5 flex items-start gap-3.5"
        >
          <ShieldAlert
            className="h-5 w-5 text-[#1565C0] mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <div className="text-sm text-[#102A43] leading-relaxed">
            <strong className="font-bold">Medical Verification Required:</strong>{' '}
            This Smart Blood Match tool provides general red blood cell ABO/Rh compatibility guidance for demonstration and community coordination only. Actual blood transfusion compatibility, cross-matching, and donor screening must always be verified by a qualified medical professional.
          </div>
        </div>

        {/* Search Controls */}
        <section
          aria-label="Smart match criteria"
          className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label
                htmlFor="smart-blood-group"
                className="block text-xs font-semibold text-[#102A43] mb-1.5"
              >
                Required Patient Blood Group
              </label>
              <select
                id="smart-blood-group"
                value={requiredBloodGroup}
                onChange={(e) => setRequiredBloodGroup(e.target.value as BloodGroup)}
                className="w-full h-11 pl-3.5 pr-8 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
              >
                {BLOOD_GROUPS.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="smart-city"
                className="block text-xs font-semibold text-[#102A43] mb-1.5"
              >
                Selected City
              </label>
              <select
                id="smart-city"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full h-11 pl-3.5 pr-8 rounded-lg border border-slate-300 bg-white text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
              >
                <option value="All">All Cities</option>
                {cityOptions.map((cityName) => (
                  <option key={cityName} value={cityName}>
                    {cityName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="smart-availability"
                className="block text-xs font-semibold text-[#102A43] mb-1.5"
              >
                Donor Availability
              </label>
              <select
                id="smart-availability"
                value={availability}
                onChange={(e) =>
                  setAvailability(e.target.value as AvailabilityStatus | 'All')
                }
                className="w-full h-11 pl-3.5 pr-8 rounded-lg border border-slate-300 bg-white text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
              >
                <option value="Available">Available Only</option>
                <option value="All">All Availability Statuses</option>
                {AVAILABILITY_OPTIONS.filter((s) => s !== 'Available').map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-sm text-slate-600">
              Compatible RBC donor groups for{' '}
              <strong className="font-mono text-[#E53945]">{requiredBloodGroup}</strong>:{' '}
              <span className="font-mono font-semibold text-[#102A43]">
                {compatibleGroups.join(', ')}
              </span>
            </div>
            <p className="text-sm font-semibold text-[#102A43] tabular-nums">
              {matches.length} compatible {matches.length === 1 ? 'donor' : 'donors'} found
            </p>
          </div>
        </section>

        {/* Results */}
        {matches.length === 0 ? (
          <div
            className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-4"
            data-testid="smart-match-empty"
          >
            <AlertTriangle
              className="h-9 w-9 text-[#E53945] mx-auto"
              aria-hidden="true"
            />
            <h2 className="text-xl font-bold text-[#102A43]">
              No Matching Compatible Donors Found
            </h2>
            <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
              We could not find any registered donors compatible with{' '}
              <strong className="font-mono text-[#102A43]">{requiredBloodGroup}</strong>{' '}
              {selectedCity !== 'All' ? `in ${selectedCity}` : 'across all cities'} with status{' '}
              <strong>{availability === 'All' ? 'Any' : availability}</strong>. Try broadening the city filter or submit an Emergency Blood Request right away.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {selectedCity !== 'All' && (
                <button
                  type="button"
                  onClick={() => setSelectedCity('All')}
                  className="px-4 py-2.5 text-sm font-semibold text-[#1565C0] border border-[#1565C0] hover:bg-[#EFF6FF] rounded-lg cursor-pointer"
                >
                  Search All Cities
                </button>
              )}
              {availability !== 'All' && (
                <button
                  type="button"
                  onClick={() => setAvailability('All')}
                  className="px-4 py-2.5 text-sm font-semibold text-[#102A43] border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
                >
                  Show All Availability
                </button>
              )}
              <Link
                to={`/emergency-request?group=${encodeURIComponent(requiredBloodGroup)}${selectedCity !== 'All' ? `&city=${encodeURIComponent(selectedCity)}` : ''}`}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-[#E53945] hover:bg-[#C82834] rounded-lg"
              >
                Submit Emergency Request
              </Link>
            </div>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            data-testid="smart-match-results"
          >
            {matches.map(({ donor, matchType }) => (
              <article
                key={donor.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p
                        className={`text-xs font-semibold ${
                          matchType === 'Exact Match'
                            ? 'text-[#E53945]'
                            : 'text-[#1565C0]'
                        }`}
                      >
                        {matchType} · Compatible with {requiredBloodGroup}
                      </p>
                      <h2 className="mt-1 text-lg font-bold text-[#102A43]">
                        {donor.fullName}
                      </h2>
                    </div>
                    <div className="h-12 w-12 rounded-lg bg-[#FDECEE] text-[#E53945] font-mono text-lg font-extrabold flex items-center justify-center shrink-0">
                      {donor.bloodGroup}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-sm">
                    <span className="inline-flex items-center gap-1.5 text-slate-600">
                      <MapPin className="h-4 w-4 text-[#1565C0]" aria-hidden="true" />
                      <span>{donor.city}</span>
                    </span>
                    {renderAvailability(donor.availability)}
                  </div>

                  <p className="text-xs text-slate-500">
                    Last donation:{' '}
                    <span className="font-medium text-slate-700 tabular-nums">
                      {donor.lastDonationDate || 'First-time donor'}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedDonor(donor)}
                  aria-label={`Contact compatible donor ${donor.fullName}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1565C0] hover:bg-[#0F4FA0] rounded-lg transition-colors cursor-pointer"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Donor</span>
                </button>
              </article>
            ))}
          </div>
        )}
      </div>

      <DonorContactModal
        donor={selectedDonor}
        onClose={() => setSelectedDonor(null)}
      />
    </div>
  );
}
