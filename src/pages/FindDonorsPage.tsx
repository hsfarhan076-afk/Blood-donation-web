import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  Sparkles,
  UserPlus,
  XCircle,
} from 'lucide-react';
import { useLifeDrop } from '../context/LifeDropContext';
import { AVAILABILITY_OPTIONS, SUPPORTED_CITIES } from '../data/seedData';
import type { AvailabilityStatus, BloodGroup, Donor } from '../types/lifedrop';
import { BLOOD_GROUPS, filterDonors } from '../utils/bloodCompatibility';
import { DonorContactModal } from '../components/DonorContactModal';

export function FindDonorsPage() {
  const { donors } = useLifeDrop();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialGroupParam = searchParams.get('group');
  const initialGroup: BloodGroup | 'All' =
    initialGroupParam && BLOOD_GROUPS.includes(initialGroupParam as BloodGroup)
      ? (initialGroupParam as BloodGroup)
      : 'All';

  const [bloodGroup, setBloodGroup] = useState<BloodGroup | 'All'>(initialGroup);
  const [city, setCity] = useState<string>(searchParams.get('city') || 'All');
  const [availability, setAvailability] = useState<AvailabilityStatus | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDonor, setSelectedDonor] = useState<Donor | null>(null);

  const cityOptions = useMemo(() => {
    const unique = new Set<string>(SUPPORTED_CITIES);
    donors.forEach((d) => unique.add(d.city));
    return Array.from(unique).sort((a, b) => a.localeCompare(b));
  }, [donors]);

  const filteredDonors = useMemo(
    () =>
      filterDonors(donors, {
        bloodGroup,
        city,
        availability,
        searchQuery,
      }),
    [donors, bloodGroup, city, availability, searchQuery]
  );

  const handleGroupChange = (value: BloodGroup | 'All') => {
    setBloodGroup(value);
    const next = new URLSearchParams(searchParams);
    if (value === 'All') {
      next.delete('group');
    } else {
      next.set('group', value);
    }
    setSearchParams(next, { replace: true });
  };

  const handleResetFilters = () => {
    setBloodGroup('All');
    setCity('All');
    setAvailability('All');
    setSearchQuery('');
    setSearchParams({}, { replace: true });
  };

  const renderAvailabilityIndicator = (status: AvailabilityStatus) => {
    if (status === 'Available') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Available</span>
        </span>
      );
    }
    if (status === 'Recently Donated') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
          <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Recently Donated</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
        <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Unavailable</span>
      </span>
    );
  };

  const hasActiveFilters =
    bloodGroup !== 'All' ||
    city !== 'All' ||
    availability !== 'All' ||
    searchQuery.trim().length > 0;

  return (
    <div className="bg-[#F6F8FB] min-h-[calc(100vh-4rem)]">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-[#1565C0] mb-2">
                Community Donor Directory
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102A43] tracking-tight">
                Find Blood Donors
              </h1>
              <p className="mt-2 text-base text-slate-600 max-w-2xl">
                Search registered community donors by blood group, city, and current availability. Need ABO/Rh compatible options? Use Smart Blood Match.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to={`/smart-match${bloodGroup !== 'All' ? `?group=${encodeURIComponent(bloodGroup)}` : ''}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1565C0] bg-[#EFF6FF] hover:bg-[#DCEBFF] rounded-lg transition-colors whitespace-nowrap"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Smart Blood Match</span>
              </Link>
              <Link
                to="/become-donor"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#E53945] hover:bg-[#C82834] rounded-lg transition-colors whitespace-nowrap"
              >
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                <span>Become a Donor</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Filter Bar */}
        <section
          aria-label="Donor search filters"
          className="bg-white border border-slate-200 rounded-xl p-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label
                htmlFor="filter-blood-group"
                className="block text-xs font-semibold text-[#102A43] mb-1.5"
              >
                Blood Group
              </label>
              <select
                id="filter-blood-group"
                value={bloodGroup}
                onChange={(e) => handleGroupChange(e.target.value as BloodGroup | 'All')}
                className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
              >
                <option value="All">All Blood Groups</option>
                {BLOOD_GROUPS.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-city"
                className="block text-xs font-semibold text-[#102A43] mb-1.5"
              >
                City
              </label>
              <select
                id="filter-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
              >
                <option value="All">All Cities</option>
                {cityOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-availability"
                className="block text-xs font-semibold text-[#102A43] mb-1.5"
              >
                Availability
              </label>
              <select
                id="filter-availability"
                value={availability}
                onChange={(e) =>
                  setAvailability(e.target.value as AvailabilityStatus | 'All')
                }
                className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
              >
                <option value="All">All Statuses</option>
                {AVAILABILITY_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-search"
                className="block text-xs font-semibold text-[#102A43] mb-1.5"
              >
                Search Donor or City
              </label>
              <div className="relative">
                <Search
                  className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="filter-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g. Priya, Chicago..."
                  className="w-full h-11 pl-9 pr-3 rounded-lg border border-slate-300 bg-white text-sm text-[#102A43] placeholder:text-slate-400 focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-600 tabular-nums">
              Showing <strong className="text-[#102A43]">{filteredDonors.length}</strong> of{' '}
              <strong className="text-[#102A43]">{donors.length}</strong> registered donors
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1565C0] hover:text-[#0F4FA0] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear Filters</span>
              </button>
            )}
          </div>
        </section>

        {/* Donor Results */}
        {filteredDonors.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-4">
            <h2 className="text-xl font-bold text-[#102A43]">
              No Exact Donor Matches Found
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Try clearing your filters or run Smart Blood Match to find medically compatible donor blood groups in nearby cities.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-4 py-2.5 text-sm font-semibold text-[#102A43] border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
              >
                Reset Filters
              </button>
              <Link
                to={`/smart-match${bloodGroup !== 'All' ? `?group=${encodeURIComponent(bloodGroup)}` : ''}`}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1565C0] hover:bg-[#0F4FA0] rounded-lg"
              >
                Try Smart Blood Match
              </Link>
            </div>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            data-testid="donor-list"
          >
            {filteredDonors.map((donor) => (
              <article
                key={donor.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-bold text-[#102A43] leading-snug">
                        {donor.fullName}
                      </h2>
                      <p className="mt-1 text-xs text-slate-500">
                        {donor.gender} · Age {donor.age}
                      </p>
                    </div>
                    <div
                      className="h-12 w-12 rounded-lg bg-[#FDECEE] text-[#E53945] font-mono text-lg font-extrabold flex items-center justify-center shrink-0"
                      aria-label={`Blood group ${donor.bloodGroup}`}
                    >
                      {donor.bloodGroup}
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-slate-600 pt-2 border-t border-slate-100">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-slate-600">
                        <MapPin className="h-4 w-4 text-[#1565C0] shrink-0" aria-hidden="true" />
                        <span>{donor.city}</span>
                      </span>
                      {renderAvailabilityIndicator(donor.availability)}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Calendar className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                      <span>
                        Last donation:{' '}
                        <span className="font-medium text-slate-700 tabular-nums">
                          {donor.lastDonationDate || 'First-time donor'}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedDonor(donor)}
                  aria-label={`Contact ${donor.fullName}`}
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
