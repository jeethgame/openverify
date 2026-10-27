import React from 'react';
import { OctagonAlert } from 'lucide-react';

export const PageHeader = ({
  category = "REVIEW DESK · SYNTHETIC DATA DEMO",
  title,
  subtitle = "A structured review workspace for evidence, context and accountable officer judgement.",
  badgeText = "Human decision required"
}) => {
  return (
    <div className="mb-6 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
      <div>
        <div className="text-[11px] font-mono tracking-widest text-[#1F8268] uppercase font-bold mb-1">
          {category}
        </div>
        <h1 className="font-heading text-[28px] md:text-[34px] font-extrabold text-[#19154E] tracking-tight leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-[13.5px] text-[#5B5E76] mt-1.5 font-normal">
            {subtitle}
          </p>
        )}
      </div>

      {badgeText && (
        <div className="self-start md:self-auto flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#FEECF0] border border-[#FCD3DC] text-[#E0365D] text-[11px] font-semibold shadow-2xs select-none">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E0365D] pulse-beacon" />
          <OctagonAlert className="w-3.5 h-3.5 text-[#E0365D]" />
          <span>{badgeText}</span>
        </div>
      )}
    </div>
  );
};
