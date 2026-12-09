import React, { useEffect, useState } from 'react';
import { Image } from '@/shared/ui/Image';

export const ProductGallery: React.FC<{ images: string[]; title: string }> = ({
  images,
  title,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  const current = images[activeIndex] || images[0] || '';

  return (
    <div className="flex flex-col gap-3">
      <div className="bg-surface border border-border-subtle rounded-xl aspect-[4/3] p-6 flex items-center justify-center">
        <Image src={current} alt={title} className="w-full h-full object-contain" />
      </div>
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((img, idx) => (
            <button
              key={`gallery-thumb-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View image ${idx + 1} of ${title}`}
              className={`bg-surface rounded-lg border p-2 aspect-square flex items-center justify-center cursor-pointer transition-colors ${
                idx === activeIndex ? 'border-primary ring-2 ring-primary/20' : 'border-border-subtle'
              }`}
            >
              <Image src={img} alt={`${title} thumbnail ${idx + 1}`} className="w-full h-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
