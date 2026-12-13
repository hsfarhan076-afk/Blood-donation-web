import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HeartPulse, ShieldCheck, Users } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/seedData';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  const principles = [
    {
      icon: HeartPulse,
      title: 'Zero Delay During Emergencies',
      description:
        'When hospitals face sudden blood shortages, families should not lose precious minutes chasing outdated lists. LIFE DROP organizes local donor availability by blood group and city.',
    },
    {
      icon: ShieldCheck,
      title: 'Clinical Verification First',
      description:
        'Our Smart Blood Match tool helps identify potentially compatible red blood cell donors quickly while keeping formal screening and cross-matching squarely with licensed medical professionals.',
    },
    {
      icon: Users,
      title: 'Community-Led Participation',
      description:
        'Voluntary donors control their own profiles and availability status, making local blood drives and emergency outreach transparent, respectful, and sustainable.',
    },
  ];

  const eligibilityChecklist = [
    'Ages 18 to 65 in general good health at the time of donation.',
    'Minimum weight of 110 lbs (50 kg) and adequate hydration before arrival.',
    'At least 56 days between standard whole-blood donations.',
    'Photo ID and medical screening completed on-site at a certified blood bank.',
  ];

  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-[#F6F8FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-[#1565C0]">About LIFE DROP</p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#102A43] tracking-tight leading-tight">
              Strengthening Community Readiness for Every Blood Emergency
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              LIFE DROP is a Community Blood Donor Registry and Emergency Request System built to help voluntary donors, families, and healthcare coordinators connect quickly and clearly when blood supplies run low.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-[16/8] min-h-[260px]">
            <SafeImage
              src={MEDIA_ASSETS.communityDrive}
              alt="Community blood drive volunteers welcoming local donors at a bright healthcare center"
              className="w-full h-full object-cover"
              fallbackLabel="Community Blood Drive"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
                >
                  <div className="h-11 w-11 rounded-lg bg-[#EFF6FF] text-[#1565C0] flex items-center justify-center">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-lg font-bold text-[#102A43]">{item.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#F6F8FB] border border-slate-200 rounded-2xl p-7 sm:p-10">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-semibold text-[#E53945]">
                Safe Donation Preparation
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102A43] tracking-tight">
                What to Know Before You Donate
              </h2>
              <ul className="space-y-3">
                {eligibilityChecklist.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      className="h-4 w-4 text-emerald-700 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/become-donor"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#E53945] hover:bg-[#C82834] rounded-lg"
                >
                  <span>Become a Donor</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/smart-match"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#1565C0] bg-white border border-[#1565C0] hover:bg-[#EFF6FF] rounded-lg"
                >
                  <span>Explore Smart Blood Match</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3]">
                <SafeImage
                  src={MEDIA_ASSETS.heroDonation}
                  alt="Nurse speaking warmly with a voluntary blood donor during a safe clinic visit"
                  className="w-full h-full object-cover"
                  fallbackLabel="Safe Clinic Care"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
