import React from 'react';

interface MimesiLogoProps {
  size?: 'sm' | 'md';
}

export const MimesiLogo: React.FC<MimesiLogoProps> = ({ size = 'md' }) => {
  const heightClass = size === 'sm' ? 'h-7 sm:h-8' : 'h-8 sm:h-9';

  return (
    <span className="inline-flex items-center whitespace-nowrap shrink-0 select-none">
      <img
        src="/assets/aistudio/cropped-logo-header-2_5bde9998.png"
        alt="Mimesi — Your Media Intelligence"
        className={`${heightClass} w-auto object-contain block`}
      />
    </span>
  );
};
