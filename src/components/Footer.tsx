import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { LifeDropLogo } from './LifeDropLogo';

export function Footer() {
  return (
    <footer className="bg-[#102A43] text-slate-200 border-t border-[#1D3E5E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <LifeDropLogo variant="dark" />
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
              Community Blood Donor Registry and Emergency Request System connecting voluntary blood donors with hospitals and families when every minute counts.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white tracking-wide mb-4">
              Community Registry
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/find-donors" className="text-slate-300 hover:text-white transition-colors">
                  Find Blood Donors
                </Link>
              </li>
              <li>
                <Link to="/smart-match" className="text-slate-300 hover:text-white transition-colors">
                  Smart Blood Match
                </Link>
              </li>
              <li>
                <Link to="/become-donor" className="text-slate-300 hover:text-white transition-colors">
                  Become a Donor
                </Link>
              </li>
              <li>
                <Link to="/emergency-request" className="text-slate-300 hover:text-white transition-colors">
                  Emergency Blood Request
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white tracking-wide mb-4">
              Organization &amp; Access
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-slate-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-slate-300 hover:text-white transition-colors">
                  Member Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="text-slate-300 hover:text-white transition-colors">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="text-slate-300 hover:text-white transition-colors">
                  Admin Access
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white tracking-wide mb-4">
              Emergency Coordination Desk
            </h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#E53945] mt-0.5 shrink-0" aria-hidden="true" />
                <span>24/7 Helpline: +1 (800) 555-0194</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#E53945] mt-0.5 shrink-0" aria-hidden="true" />
                <span>care@lifedrop-registry.org</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#E53945] mt-0.5 shrink-0" aria-hidden="true" />
                <span>420 Medical Plaza Suite 300, New York, NY 10016</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} LIFE DROP Community Blood Donor Registry. Frontend demonstration stored locally in your browser.</p>
          <p>Always verify transfusion compatibility with a qualified medical professional.</p>
        </div>
      </div>
    </footer>
  );
}
