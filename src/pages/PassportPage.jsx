import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck } from 'lucide-react';

export const PassportPage = () => {
  const { activeApp } = useApp();

  return (
    <div>
      {/* Top Header */}
      <div className="mb-6 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-[28px] md:text-[32px] text-[#19154E] tracking-tight leading-tight">
            Student Trust Passport
          </h1>
          <p className="text-[13px] text-[#5B5E76] mt-1.5 font-sans">
            A student-facing snapshot of institution facts explicitly marked official in this synthetic record.
          </p>
        </div>

        <div className="self-start md:self-auto flex items-center px-3 py-1 rounded-full bg-[#EAF8F4] border border-[#7DEDAA]/60 text-[#1F8268] text-[11px] font-mono uppercase tracking-wider select-none font-bold">
          Synthetic data demo
        </div>
      </div>

      {/* Subheading section */}
      <div className="mb-6">
        <div className="text-[10px] font-mono tracking-widest text-[#1F8268] uppercase font-bold mb-1">
          AICTE · TRUST PASSPORT
        </div>
        <h2 className="font-heading font-bold text-2xl text-[#19154E] mb-1">
          Institution facts at a glance
        </h2>
        <p className="text-[12px] text-[#5B5E76] font-sans">
          A public student-facing view. Only facts tied to an official, source-confirmed record are presented as confirmed.
        </p>
      </div>

      {/* Profile Banner Card */}
      <div className="bg-[#EAF8F4] rounded-2xl border border-[#7DEDAA]/50 p-6 mb-6 flex items-center space-x-5 shadow-elevation-1">
        <div className="w-14 h-14 rounded-full border-2 border-[#1F8268] bg-white flex items-center justify-center text-[#1F8268] font-heading font-extrabold text-xl flex-shrink-0 shadow-2xs">
          {activeApp.name.includes("St. Joseph") ? "SJ" : activeApp.name.charAt(0)}
        </div>
        <div>
          <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold mb-0.5">
            INSTITUTION PROFILE · FICTIONAL SAMPLE
          </div>
          <h3 className="font-heading font-extrabold text-2xl text-[#19154E]">{activeApp.name}</h3>
          <p className="text-[12px] text-[#5B5E76] mt-0.5 font-sans">
            {activeApp.city}, {activeApp.state} · {activeApp.category}
          </p>
        </div>
      </div>

      {/* 2 Column Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left 3 Cols: Official source records */}
        <div className="lg:col-span-3 bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-8 shadow-elevation-1 flex flex-col items-center justify-center text-center">
          <div className="self-start text-left mb-6 w-full">
            <h3 className="font-heading font-bold text-lg text-[#19154E]">Official source records</h3>
            <p className="text-[12px] text-[#5B5E76] mt-0.5 font-sans">
              Seed data contains no record explicitly marked as officially confirmed
            </p>
          </div>

          <div className="py-8 flex flex-col items-center justify-center max-w-md">
            <div className="w-14 h-14 rounded-full bg-[#EAF8F4] border border-[#7DEDAA]/40 flex items-center justify-center mb-4">
              <ShieldCheck className="w-7 h-7 text-[#1F8268]" />
            </div>

            <h4 className="font-heading font-bold text-xl text-[#19154E] mb-2">
              Source confirmation unavailable
            </h4>

            <p className="text-[12px] text-[#5B5E76] leading-relaxed mb-4 font-sans">
              No facts are marked as officially confirmed in this synthetic seed. We do not display an official confirmation without a specific source record.
            </p>

            <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-[#F8F9FD] text-[#5B5E76] border border-[rgba(25,21,78,0.1)] font-semibold">
              Source Unavailable
            </span>
          </div>
        </div>

        {/* Right 2 Cols: Public facts (unconfirmed) */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1 flex flex-col justify-between">
          <div>
            <h3 className="font-heading font-bold text-lg text-[#19154E] mb-4">Public facts (unconfirmed)</h3>

            <div className="divide-y divide-[rgba(25,21,78,0.06)]">
              <div className="py-3">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#1F8268] font-bold mb-1">
                  INSTITUTION NAME
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-heading font-semibold text-[#19154E]">{activeApp.name}</span>
                  <div className="flex items-center space-x-1.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#F8F9FD] text-[#5B5E76] border border-[rgba(25,21,78,0.08)]">Synthetic</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#F8F9FD] text-[#5B5E76] border border-[rgba(25,21,78,0.08)]">unconfirmed</span>
                  </div>
                </div>
              </div>

              <div className="py-3">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#1F8268] font-bold mb-1">
                  INSTITUTION ID
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[13px] text-[#19154E] font-medium">{activeApp.id}</span>
                  <div className="flex items-center space-x-1.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#F8F9FD] text-[#5B5E76] border border-[rgba(25,21,78,0.08)]">Synthetic</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#F8F9FD] text-[#5B5E76] border border-[rgba(25,21,78,0.08)]">unconfirmed</span>
                  </div>
                </div>
              </div>

              <div className="py-3">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#1F8268] font-bold mb-1">
                  STATE
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-[#19154E] font-medium">{activeApp.state}</span>
                  <div className="flex items-center space-x-1.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#F8F9FD] text-[#5B5E76] border border-[rgba(25,21,78,0.08)]">Synthetic</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#F8F9FD] text-[#5B5E76] border border-[rgba(25,21,78,0.08)]">unconfirmed</span>
                  </div>
                </div>
              </div>

              <div className="py-3">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#1F8268] font-bold mb-1">
                  APPLICATION CATEGORY
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-[#19154E] font-medium">{activeApp.category}</span>
                  <div className="flex items-center space-x-1.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#F8F9FD] text-[#5B5E76] border border-[rgba(25,21,78,0.08)]">Synthetic</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#F8F9FD] text-[#5B5E76] border border-[rgba(25,21,78,0.08)]">unconfirmed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Amber callout box at bottom */}
          <div className="bg-[#FFFAEB] border-l-4 border-[#FDD963] p-3.5 rounded-r-lg text-[11px] leading-relaxed text-[#7D6B19] mt-6 font-sans">
            Application details are synthetic and are not an endorsement, approval or accreditation outcome.
          </div>
        </div>
      </div>
    </div>
  );
};
