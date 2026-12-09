import React, { useEffect, useState } from 'react';
import { Laptop } from 'lucide-react';

interface ImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const Image: React.FC<ImageProps> = ({ src, alt, className = '' }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F1F5F9] to-[#E2E8F0] text-muted p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Laptop className="w-10 h-10 text-navy/40 mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium text-navy/70 line-clamp-2 max-w-[180px]">{alt}</span>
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
};
