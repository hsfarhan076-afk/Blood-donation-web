import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  HeartHandshake,
  Search,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { useLifeDrop } from '../context/LifeDropContext';
import { BLOOD_GROUP_SUMMARIES, MEDIA_ASSETS, SUPPORTED_CITIES } from '../data/seedData';
import { BLOOD_GROUPS, getRecipientsForDonor } from '../utils/bloodCompatibility';
import { SafeImage } from '../components/SafeImage';

export function HomePage() {
  const { donors, requests } = useLifeDrop();

  const availableDonorCount = donors.filter((d) => d.availability === 'Available').length;
  const openRequestsCount = requests.filter((r) => r.status === 'Open').length;

  const stats = [
    {
      label: 'Registered Community Donors',
      value: (1240 + donors.length).toLocaleString(),
      detail: `${availableDonorCount} currently available in live directory`,
    },
    {
      label: 'Emergency Requests Coordinated',
      value: (480 + requests.length).toLocaleString(),
      detail: `${openRequestsCount} active hospital requests right now`,
    },
    {
      label: 'Cities Connected',
      value: String(SUPPORTED_CITIES.length),
      detail: 'Direct local donor discovery by city & group',
    },
    {
      label: 'Average Match Time',
      value: '6 min',
      detail: 'Instant ABO/Rh compatibility search',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Search or Register in Seconds',
      description:
        'Browse donors by blood group, city, and availability—or enroll as a voluntary community donor so neighbors and hospitals can reach you during urgent shortages.',
    },
    {
      number: '02',
      title: 'Run Smart Blood Match',
      description:
        'Enter the required recipient blood group and location. Our Smart Blood Match engine immediately surfaces exact and ABO/Rh-compatible available donors.',
    },
    {
      number: '03',
      title: 'Coordinate Safely with Hospital Staff',
      description:
        'Connect directly with willing donors or file an emergency request for hospital triage. All clinical screening and cross-matching is completed by certified professionals.',
    },
  ];

  const pillars = [
    {
      icon: Search,
      title: 'Instant Compatibility Discovery',
      description:
        'Filter community donors across all eight blood groups and run medically guided ABO/Rh compatibility checks without waiting on manual spreadsheets.',
    },
    {
      icon: Clock,
      title: 'Built for Time-Critical Requests',
      description:
        'Structured emergency request forms capture hospital ward, units needed, and urgency priority so local coordinators can mobilize quickly.',
    },
    {
      icon: ShieldCheck,
      title: 'Clear Medical Safety Standards',
      description:
        'Every compatibility match pairs transparent donor eligibility info with explicit reminders for accredited blood bank cross-matching.',
    },
    {
      icon: HeartHandshake,
      title: 'Community-First Registry',
      description:
        'Voluntary donors keep their availability status up to date after each donation so families reach people who are actually eligible to help.',
    },
  ];

  return (
    <div className="bg-white">
      {/* Split Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#F6F9FD] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-sm font-semibold text-[#1565C0]">
                Community Blood Donor Registry · 24/7 Emergency Coordination
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-[#102A43] leading-[1.1] tracking-tight">
                Every Drop Counts. Every Life Matters.
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                Connecting blood donors with people who need help during emergencies.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/find-donors"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#E53945] hover:bg-[#C82834] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  <span>Find Blood Donors</span>
                </Link>
                <Link
                  to="/become-donor"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#1565C0] bg-white border border-[#1565C0] hover:bg-[#1565C0] hover:text-white rounded-lg transition-colors whitespace-nowrap"
                >
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                  <span>Become a Donor</span>
                </Link>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-6 gap-y-2.5 text-sm text-slate-600">
                <Link
                  to="/smart-match"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#102A43] hover:text-[#E53945] transition-colors"
                >
                  <span>Try Smart Blood Match</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span aria-hidden="true" className="hidden sm:inline text-slate-300">
                  |
                </span>
                <Link
                  to="/emergency-request"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#E53945] hover:text-[#C82834] transition-colors"
                >
                  <span>Submit Emergency Request</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <SafeImage
                  src={MEDIA_ASSETS.heroDonation}
                  alt="Healthcare nurse caring for a smiling voluntary blood donor in a sunlit clinic"
                  className="w-full h-full object-cover"
                  fallbackLabel="LIFE DROP Blood Donation Care"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Statistics Strip */}
          <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white border border-slate-200 rounded-xl p-6"
              >
                <p className="text-3xl font-extrabold text-[#102A43] tabular-nums tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#102A43]">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-slate-500">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blood Group Directory Cards */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#E53945] mb-2">
                Blood Group Availability
              </p>
              <h2 className="text-3xl font-bold text-[#102A43] tracking-tight">
                Explore Registered Donors by Blood Group
              </h2>
              <p className="mt-2.5 text-base text-slate-600">
                Select any blood group to view available local donors or jump straight into compatible matching.
              </p>
            </div>
            <Link
              to="/smart-match"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1565C0] hover:text-[#0F4FA0] whitespace-nowrap shrink-0"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Open Smart Blood Match</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
            {BLOOD_GROUPS.map((group) => {
              const totalInGroup = donors.filter((d) => d.bloodGroup === group).length;
              const availableInGroup = donors.filter(
                (d) => d.bloodGroup === group && d.availability === 'Available'
              ).length;
              const summary = BLOOD_GROUP_SUMMARIES[group];
              const recipients = getRecipientsForDonor(group);

              return (
                <Link
                  key={group}
                  to={`/find-donors?group=${encodeURIComponent(group)}`}
                  className="group bg-white border border-slate-200 hover:border-[#E53945] rounded-xl p-5 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-[#FDECEE] text-[#E53945] text-xl font-extrabold font-mono group-hover:bg-[#E53945] group-hover:text-white transition-colors">
                        {group}
                      </span>
                      <span className="text-xs font-medium text-slate-500 tabular-nums">
                        {availableInGroup} available
                      </span>
                    </div>
                    <p className="mt-4 text-sm font-semibold text-[#102A43]">
                      {summary.role}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Donates to: {recipients.slice(0, 4).join(', ')}
                      {recipients.length > 4 ? ` +${recipients.length - 4} more` : ''}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 tabular-nums">
                      {totalInGroup} total {totalInGroup === 1 ? 'donor' : 'donors'}
                    </span>
                    <span className="font-semibold text-[#1565C0] group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                      Search <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Smart Blood Match Spotlight */}
      <section className="py-16 lg:py-20 bg-[#102A43] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-semibold text-[#FF8A92]">
                Special Feature · Smart Blood Match
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Find Compatible Donors Beyond Exact Blood Types
              </h2>
              <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                During an emergency, an exact blood type may be scarce nearby. Smart Blood Match automatically evaluates standard red blood cell ABO/Rh compatibility alongside city and donor availability so coordinators can locate viable options immediately.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/smart-match"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#E53945] hover:bg-[#C82834] rounded-lg transition-colors"
                >
                  <span>Launch Smart Blood Match</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/emergency-request"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <span>Post Emergency Request</span>
                </Link>
              </div>
              <p className="text-xs text-slate-400 pt-1">
                Clinical reminder: Actual blood transfusion compatibility must always be verified by a qualified medical professional.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-white/15 aspect-[4/3]">
                <SafeImage
                  src={MEDIA_ASSETS.emergencyTransport}
                  alt="Medical logistics courier carrying an insulated blood transport cooler through a bright hospital corridor"
                  className="w-full h-full object-cover"
                  fallbackLabel="Emergency Blood Logistics"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 lg:py-20 bg-[#F6F8FB] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-[4/3] bg-white">
                <SafeImage
                  src={MEDIA_ASSETS.donorCareClinic}
                  alt="Certified phlebotomist preparing sterile blood donation screening supplies in a bright community clinic"
                  className="w-full h-full object-cover"
                  fallbackLabel="Clinical Donor Preparation"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="text-sm font-semibold text-[#1565C0] mb-2">
                  How It Works
                </p>
                <h2 className="text-3xl font-bold text-[#102A43] tracking-tight">
                  Three Clear Steps From Request to Safe Donation
                </h2>
              </div>

              <div className="space-y-6">
                {steps.map((step) => (
                  <div
                    key={step.number}
                    className="flex items-start gap-5 pb-6 border-b border-slate-200 last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono text-lg font-bold text-[#E53945] pt-0.5 shrink-0">
                      {step.number}.
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#102A43]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Life Drop Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#E53945] mb-2">
              Why Choose Life Drop
            </p>
            <h2 className="text-3xl font-bold text-[#102A43] tracking-tight">
              Designed for Clarity, Speed, and Community Trust
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Built around the real workflow hospitals, families, and voluntary donors rely on during urgent blood shortages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white border border-slate-200 rounded-xl p-7 flex items-start gap-4"
                >
                  <div className="h-11 w-11 rounded-lg bg-[#EFF6FF] text-[#1565C0] flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#102A43]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community Blood Drive Visual Banner */}
      <section className="pb-16 lg:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden border border-slate-200">
            <div className="aspect-[16/7] min-h-[280px] w-full">
              <SafeImage
                src={MEDIA_ASSETS.communityDrive}
                alt="Community members checking in at a sunlit local blood donation drive"
                className="w-full h-full object-cover"
                fallbackLabel="Community Blood Donation Drive"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#102A43]/90 via-[#102A43]/70 to-[#102A43]/25 flex items-center">
              <div className="p-7 sm:p-12 max-w-xl space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  One Donation Can Help Save Up to Three Lives
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  Join neighbors across {SUPPORTED_CITIES.length} cities who keep their blood group and availability listed for community emergencies.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    to="/become-donor"
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#E53945] hover:bg-[#C82834] rounded-lg transition-colors"
                  >
                    Register as a Donor
                  </Link>
                  <Link
                    to="/about"
                    className="px-5 py-2.5 text-sm font-semibold text-white border border-white/40 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    Learn About Eligibility
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
