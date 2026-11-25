import { useState } from 'react';
import { Bike } from 'lucide-react';

interface ShowcaseImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ShowcaseImage({ src, alt, fallbackTitle, className = '' }: ShowcaseImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFE7DA] text-[#3E2A1E] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-14 h-14 rounded-2xl bg-[#3E2A1E]/10 flex items-center justify-center mb-3">
          <Bike className="w-7 h-7 text-[#3E2A1E]" aria-hidden="true" />
        </div>
        <p className="font-display font-bold text-base text-[#111111]">{fallbackTitle}</p>
        <p className="text-sm text-[#3E2A1E]/80 mt-1">OPICAPS Custom Cycling Caps</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
