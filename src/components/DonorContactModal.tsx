import { useState } from 'react';
import { Check, Copy, MapPin, Phone, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Donor } from '../types/lifedrop';

interface DonorContactModalProps {
  donor: Donor | null;
  onClose: () => void;
}

export function DonorContactModal({ donor, onClose }: DonorContactModalProps) {
  const [copied, setCopied] = useState(false);

  if (!donor) return null;

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(donor.phoneNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/60 px-4 py-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="donor-contact-title"
    >
      <div className="w-full max-w-md bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h2
            id="donor-contact-title"
            className="text-lg font-bold text-[#102A43]"
          >
            Contact Donor
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#102A43] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-lg bg-[#FDECEE] text-[#E53945] font-bold text-xl flex items-center justify-center font-mono shrink-0">
              {donor.bloodGroup}
            </div>
            <div>
              <h3 className="text-base font-bold text-[#102A43]">{donor.fullName}</h3>
              <p className="text-sm text-slate-600 flex items-center gap-1.5 mt-0.5">
                <MapPin className="h-3.5 w-3.5 text-[#1565C0]" aria-hidden="true" />
                <span>{donor.city}</span>
                <span aria-hidden="true">·</span>
                <span>{donor.availability}</span>
              </p>
            </div>
          </div>

          <div className="bg-[#F6F8FB] border border-slate-200 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-slate-500">Demo Contact Number</p>
                <p className="text-base font-semibold text-[#102A43] font-mono tabular-nums mt-0.5">
                  {donor.phoneNumber}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#1565C0] bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Number</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Last recorded donation: <span className="font-medium text-[#102A43]">{donor.lastDonationDate || 'Not specified'}</span>.
              Coordinate blood bank screening through your hospital’s clinical team before transfusion.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <a
              href={`tel:${donor.phoneNumber.replace(/[^+\d]/g, '')}`}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1565C0] hover:bg-[#0F4FA0] rounded-lg transition-colors"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Donor</span>
            </a>
            <Link
              to={`/emergency-request?group=${encodeURIComponent(donor.bloodGroup)}&city=${encodeURIComponent(donor.city)}`}
              onClick={onClose}
              className="flex-1 text-center px-4 py-2.5 text-sm font-semibold text-[#E53945] border border-[#E53945]/40 hover:bg-[#FDECEE] rounded-lg transition-colors"
            >
              Log Emergency Request
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
