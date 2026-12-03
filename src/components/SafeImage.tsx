import {useState} from 'react';
import {Car} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({src, alt, className = '', fallbackLabel}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#242424] via-[#1B1B1B] to-[#171717] border border-[#393939] text-[#BFC3C7] p-6 text-center ${className}`}
      >
        <Car className="w-8 h-8 text-[#E32636] mb-3" strokeWidth={1.5} />
        <span className="font-display text-sm font-medium text-white">
          {fallbackLabel ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
