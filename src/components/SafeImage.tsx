import { useState } from 'react';
import { HeartPulse } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel = 'LIFE DROP Healthcare',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F0F5FA] via-[#FFFFFF] to-[#FDECEE] text-[#102A43] p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <HeartPulse className="h-10 w-10 text-[#E53945] mb-2" aria-hidden="true" />
        <span className="text-sm font-medium text-[#102A43]/80 text-center">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
