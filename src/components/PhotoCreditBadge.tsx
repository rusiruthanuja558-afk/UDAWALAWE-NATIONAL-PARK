import React from 'react';
import { Camera } from 'lucide-react';
import type { PhotoAttribution } from '../data/wildlifeData';

interface PhotoCreditBadgeProps {
  credit: PhotoAttribution;
  className?: string;
  compact?: boolean;
}

export const PhotoCreditBadge: React.FC<PhotoCreditBadgeProps> = ({
  credit,
  className = '',
  compact = false,
}) => {
  return (
    <div
      className={`inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] leading-tight text-[#F5F5EF]/75 ${className}`}
    >
      <Camera className="w-3 h-3 text-[#D9B56B] shrink-0" aria-hidden="true" />
      <span>{credit.photographer}</span>
      <span aria-hidden="true">·</span>
      <a
        href={credit.licenseUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="text-[#D9B56B] hover:underline focus-visible:outline-1 focus-visible:outline-[#D9B56B]"
      >
        {credit.license}
      </a>
      {!compact && (
        <>
          <span aria-hidden="true">·</span>
          <a
            href={credit.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="underline decoration-white/25 hover:text-[#F5F5EF] focus-visible:outline-1 focus-visible:outline-[#D9B56B]"
          >
            Wikimedia Commons
          </a>
        </>
      )}
    </div>
  );
};
