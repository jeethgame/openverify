import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/PageHeader';
import { ChevronDown, ArrowRight, X } from 'lucide-react';

export const DecisionsPage = () => {
  const {
    applications,
    activeAppId,
    setActiveAppId,
    activeApp,
    recordDecision,
    institutionResponseText
  } = useApp();

  const [modalType, setModalType] = useState(null); // 'accept' | 'request' | 'reject' | null
  const [rationale, setRationale] = useState('');

  const handleOpenModal = (type) => {
    setModalType(type);
    setRationale('');
  };

  const handleCloseModal = () => {
    setModalType(null);
    setRationale('');
  };

  const handleSubmitDecision = () => {
    const success = recordDecision(modalType, rationale);
    if (success) {
      handleCloseModal();
    }
  };

  const modalTitles = {
    accept: 'Accept application?',
    request: 'Request more evidence?',
    reject: 'Reject application?'
  };

  return (
    <div>
      <PageHeader
        category="OFFICER ACTION · SYNTHETIC DATA DEMO"
        title="Decision workspace"
        subtitle="A structured review workspace for evidence, context and accountable officer judgement."
        badgeText="Human decision required"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Select an application & Evidence considered */}
        <div className="lg:col-span-2 space-y-6">
          {/* Card 1: Select an application */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h2 className="font-heading font-bold text-xl text-[#19154E]">Select an application</h2>
            <p className="text-[12px] text-[#5B5E76] mt-0.5 mb-4 font-sans">
              Decisions are recorded only by this explicit authorized-officer action
            </p>

            {/* Application Dropdown */}
            <div className="relative mb-6">
              <select
                value={activeAppId}
                onChange={(e) => setActiveAppId(e.target.value)}
                className="w-full appearance-none px-3.5 py-2.5 pr-9 text-[13px] rounded-lg border border-[rgba(25,21,78,0.15)] bg-[#F8F9FD] text-[#19154E] focus:outline-none focus:border-[#1F8268] focus:bg-white cursor-pointer font-medium transition-colors font-sans"
              >
                {applications.map((app) => (
                  <option key={app.id} value={app.id}>
                    {app.id} · {app.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-[#5B5E76] absolute right-3 top-3 pointer-events-none" />
            </div>

            {/* Selected Application Box */}
            <div className="pt-4 border-t border-[rgba(25,21,78,0.08)]">
              <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold mb-1">
                SELECTED APPLICATION
              </div>
              <h3 className="font-heading font-extrabold text-2xl text-[#19154E]">{activeApp.name}</h3>
              <p className="text-[12px] font-mono text-[#5B5E76] mt-0.5 mb-3">
                {activeApp.id} · {activeApp.category} · {activeApp.city}, {activeApp.state}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[#FFFAEB] text-[#7D6B19] border border-[#FDD963]/60">
                  {activeApp.hasDecided ? activeApp.finalDecision : 'No final decision'}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#F8F9FD] text-[#5B5E76] border border-[rgba(25,21,78,0.1)]">
                  Evidence completeness {activeApp.reviewScore}%
                </span>
              </div>

              {activeApp.hasDecided && activeApp.decisionRationale && (
                <div className="mt-4 p-3.5 rounded-lg bg-[#EAF8F4] border border-[#7DEDAA]/50 text-[12px]">
                  <span className="font-mono uppercase text-[10px] text-[#1F8268] font-bold block mb-1">
                    Recorded Rationale
                  </span>
                  <p className="text-[#19154E] font-sans leading-relaxed">{activeApp.decisionRationale}</p>
                </div>
              )}
            </div>
          </div>

          {/* Card 2: Evidence considered */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E]">Evidence considered</h3>
            <p className="text-[12px] text-[#5B5E76] mt-0.5 mb-4">
              Review context before taking an action
            </p>

            <div className="divide-y divide-[rgba(25,21,78,0.06)]">
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#5B5E76]">Evidence categories configured</span>
                <span className="font-mono font-bold text-[#19154E]">6</span>
              </div>
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#5B5E76]">Potential indicators (not proof)</span>
                <span className="font-mono font-bold text-[#19154E]">1</span>
              </div>
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#5B5E76]">Institution explanation</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#F8F9FD] text-[#5B5E76] border border-[rgba(25,21,78,0.1)] font-medium">
                  {institutionResponseText ? 'Response recorded' : 'No response yet'}
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#5B5E76]">Issuer verification</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#F8F9FD] text-[#5B5E76] border border-[rgba(25,21,78,0.1)]">
                  Source Unavailable
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Officer decision & Authority boundary */}
        <div className="space-y-6">
          {/* Card 1: Officer decision */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E]">Officer decision</h3>
            <p className="text-[12px] text-[#5B5E76] mb-4">
              No automated recommendation is made
            </p>

            {/* Amber notice */}
            <div className="bg-[#FFFAEB] border-l-4 border-[#FDD963] p-3.5 rounded-r-lg text-[11px] leading-relaxed text-[#7D6B19] mb-5 font-sans">
              A potential indicator is not evidence of fraud. Consider the full record, applicable criteria, source limitations and any institutional response.
            </div>

            {/* 3 Decision Option Buttons matching Screenshot */}
            <div className="space-y-3 mb-6">
              <button
                onClick={() => handleOpenModal('accept')}
                className="w-full text-left p-3.5 rounded-xl border border-[rgba(25,21,78,0.1)] bg-[#F8F9FD] hover:bg-white hover:border-[#1F8268] hover:shadow-elevation-1 transition-all group flex items-center justify-between"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-4 h-4 rounded-full border-2 border-[rgba(25,21,78,0.25)] mt-0.5 flex-shrink-0 group-hover:border-[#1F8268] group-hover:bg-[#EAF8F4] transition-colors" />
                  <div>
                    <div className="text-[13px] font-heading font-bold text-[#19154E]">Accept</div>
                    <div className="text-[11px] text-[#5B5E76] mt-0.5 font-sans">
                      Evidence requirements assessed as met; rationale required.
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#5B5E76] group-hover:text-[#1F8268] flex-shrink-0 ml-2 transition-colors" />
              </button>

              <button
                onClick={() => handleOpenModal('request')}
                className="w-full text-left p-3.5 rounded-xl border border-[rgba(25,21,78,0.1)] bg-[#F8F9FD] hover:bg-white hover:border-[#1F8268] hover:shadow-elevation-1 transition-all group flex items-center justify-between"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-4 h-4 rounded-full border-2 border-[rgba(25,21,78,0.25)] mt-0.5 flex-shrink-0 group-hover:border-[#1F8268] group-hover:bg-[#EAF8F4] transition-colors" />
                  <div>
                    <div className="text-[13px] font-heading font-bold text-[#19154E]">Request more evidence</div>
                    <div className="text-[11px] text-[#5B5E76] mt-0.5 font-sans">
                      Material evidence is incomplete or clarification is needed.
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#5B5E76] group-hover:text-[#1F8268] flex-shrink-0 ml-2 transition-colors" />
              </button>

              <button
                onClick={() => handleOpenModal('reject')}
                className="w-full text-left p-3.5 rounded-xl border border-[rgba(25,21,78,0.1)] bg-[#F8F9FD] hover:bg-white hover:border-[#1F8268] hover:shadow-elevation-1 transition-all group flex items-center justify-between"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-4 h-4 rounded-full border-2 border-[rgba(25,21,78,0.25)] mt-0.5 flex-shrink-0 group-hover:border-[#1F8268] group-hover:bg-[#EAF8F4] transition-colors" />
                  <div>
                    <div className="text-[13px] font-heading font-bold text-[#19154E]">Reject</div>
                    <div className="text-[11px] text-[#5B5E76] mt-0.5 font-sans">
                      A documented unmet requirement remains after fair review.
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#5B5E76] group-hover:text-[#1F8268] flex-shrink-0 ml-2 transition-colors" />
              </button>
            </div>

            <div className="pt-3 border-t border-[rgba(25,21,78,0.06)]">
              <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold mb-1">
                DECISION AUDIT TRAIL
              </div>
              <p className="text-[11px] text-[#5B5E76] leading-relaxed font-sans">
                Every decision requires a written rationale and is recorded in the local audit log. No external submission occurs.
              </p>
            </div>
          </div>

          {/* Card 2: Authority boundary */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold mb-1">
              Authority boundary
            </div>
            <h3 className="font-heading font-bold text-base text-[#19154E] mb-2 leading-snug">
              Indicators inform the review. An authorized officer makes the decision.
            </h3>
            <p className="text-[11px] text-[#5B5E76] leading-relaxed font-sans">
              Demo role switch is a view toggle, not identity verification or real access control.
            </p>
          </div>
        </div>
      </div>

      {/* Decision Modal matching Image 27 */}
      {modalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#19154E]/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[rgba(25,21,78,0.12)] max-w-md w-full p-6 shadow-elevation-2 relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={handleCloseModal}
              className="absolute top-5 right-5 text-[#5B5E76] hover:text-[#19154E] p-1.5 rounded-lg hover:bg-[#F8F9FD] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold mb-1">
              AUTHORIZED OFFICER ACTION
            </div>
            <h3 className="font-heading font-bold text-2xl text-[#19154E] mb-1.5">
              {modalTitles[modalType]}
            </h3>
            <p className="text-[12px] text-[#5B5E76] leading-relaxed mb-4 font-sans">
              This records a simulated officer decision for {activeApp.name}. It is not automated by indicators.
            </p>

            <div className="mb-5">
              <textarea
                rows={4}
                value={rationale}
                onChange={(e) => setRationale(e.target.value)}
                placeholder="Add a concise rationale (required)"
                className="w-full p-3 text-[13px] rounded-lg border border-[rgba(25,21,78,0.15)] bg-[#F8F9FD] focus:outline-none focus:border-[#1F8268] focus:bg-white text-[#19154E] transition-colors font-sans"
              />
            </div>

            <div className="flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={handleCloseModal}
                className="px-4 py-2 text-[12px] font-heading font-semibold rounded-lg border border-[rgba(25,21,78,0.15)] bg-[#F8F9FD] hover:bg-white text-[#19154E] transition-colors shadow-2xs"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmitDecision}
                className="px-4 py-2 text-[12px] font-heading font-semibold rounded-lg bg-[#1F8268] text-white hover:bg-[#176B55] transition-all shadow-sm"
              >
                Record decision
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
