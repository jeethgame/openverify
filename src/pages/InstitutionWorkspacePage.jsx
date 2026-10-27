import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/PageHeader';
import { Upload } from 'lucide-react';

export const InstitutionWorkspacePage = () => {
  const {
    activeApp,
    institutionResponseText,
    setInstitutionResponseText,
    institutionAttachedFile,
    setInstitutionAttachedFile,
    addAuditEvent,
    showToast
  } = useApp();

  const [responseText, setResponseText] = useState(institutionResponseText);

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      const fileName = e.target.files[0].name;
      setInstitutionAttachedFile(fileName);
      showToast(`Selected supporting file: ${fileName}`, 'info');
    }
  };

  const handleSaveResponse = (e) => {
    e.preventDefault();
    setInstitutionResponseText(responseText);
    addAuditEvent('Institution response submitted', responseText.slice(0, 50) || 'Response recorded');
    showToast('Response saved in local browser state.', 'success');
  };

  return (
    <div>
      <PageHeader
        category="INSTITUTION WORKSPACE · SYNTHETIC DATA DEMO"
        title="Application status"
        subtitle="A structured review workspace for evidence, context and accountable officer judgement."
        badgeText="Human decision required"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Institution Card & Explanation response */}
        <div className="lg:col-span-2 space-y-6">
          {/* Card 1: Status Overview Card */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h2 className="font-heading font-extrabold text-2xl text-[#19154E] mb-1">{activeApp.name}</h2>
            <p className="text-[12px] font-mono text-[#5B5E76] mb-6">
              {activeApp.id} · {activeApp.city}, {activeApp.state} · {activeApp.category}
            </p>

            {/* 3 Metric Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-[#F8F9FD] rounded-xl p-4 border border-[rgba(25,21,78,0.08)]">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#1F8268] font-bold mb-1">
                  APPLICATION STATE
                </div>
                <div className="text-[14px] font-heading font-bold text-[#19154E]">
                  {activeApp.reviewState}
                </div>
              </div>

              <div className="bg-[#F8F9FD] rounded-xl p-4 border border-[rgba(25,21,78,0.08)]">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#1F8268] font-bold mb-1">
                  EVIDENCE COMPLETENESS
                </div>
                <div className="font-mono text-[14px] font-bold text-[#19154E]">
                  {activeApp.reviewScore}%
                </div>
              </div>

              <div className="bg-[#F8F9FD] rounded-xl p-4 border border-[rgba(25,21,78,0.08)]">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#1F8268] font-bold mb-1">
                  FINAL DECISION
                </div>
                <div className="text-[14px] font-heading font-bold text-[#19154E]">
                  {activeApp.hasDecided ? activeApp.finalDecision : 'Not recorded'}
                </div>
              </div>
            </div>

            <p className="text-[12px] text-[#5B5E76] leading-relaxed font-sans">
              This workspace presents the institution-side view of a synthetic application. A potential indicator is a request for careful context, not a finding of wrongdoing.
            </p>
          </div>

          {/* Card 2: Explanation and evidence response */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E]">Explanation and evidence response</h3>
            <p className="text-[12px] text-[#5B5E76] mt-0.5 mb-4 font-sans">
              Provide context or identify supporting evidence for officer review
            </p>

            {/* Amber notice */}
            <div className="bg-[#FFFAEB] border-l-4 border-[#FDD963] p-3.5 rounded-r-lg text-[11px] leading-relaxed text-[#7D6B19] mb-4 font-sans">
              No files are transmitted. Selected evidence stays local to this browser prototype.
            </div>

            <form onSubmit={handleSaveResponse}>
              <div className="mb-4">
                <textarea
                  rows={4}
                  value={responseText}
                  onChange={(e) => setResponseText(e.target.value)}
                  placeholder="Explain a claim, describe a faculty arrangement, or respond to a document question."
                  className="w-full sm:w-2/3 p-3 text-[13px] rounded-lg border border-[rgba(25,21,78,0.15)] bg-[#F8F9FD] focus:outline-none focus:border-[#1F8268] focus:bg-white text-[#19154E] transition-colors font-sans"
                />
              </div>

              {institutionAttachedFile && (
                <div className="mb-4 text-[12px] font-mono text-[#1F8268] bg-[#EAF8F4] border border-[#7DEDAA]/40 px-3 py-1.5 rounded-lg inline-block font-semibold">
                  Attached file: {institutionAttachedFile}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <label className="flex items-center space-x-1.5 px-3.5 py-2 rounded-lg border border-[rgba(25,21,78,0.15)] bg-[#F8F9FD] hover:bg-white text-[12px] font-heading font-semibold text-[#19154E] cursor-pointer transition-colors shadow-2xs">
                  <Upload className="w-3.5 h-3.5 text-[#1F8268]" />
                  <span>Select supporting file</span>
                  <input
                    type="file"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </label>

                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#1F8268] text-white text-[12px] font-heading font-semibold hover:bg-[#176B55] transition-all shadow-sm"
                >
                  Save response
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right 1 Col: Review explanation & Contact / status */}
        <div className="space-y-6">
          {/* Card 1: Review explanation */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E] mb-5">Review explanation</h3>

            <div className="space-y-5">
              <div className="flex items-start space-x-3">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-[#1F8268] bg-[#EAF8F4] mt-1 flex-shrink-0" />
                <div>
                  <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold">
                    EVIDENCE COMPLETENESS
                  </div>
                  <div className="text-[12px] text-[#5B5E76] mt-1 leading-relaxed font-sans">
                    Shows whether document categories have been marked present; it does not establish authenticity or eligibility.
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3 pt-3 border-t border-[rgba(25,21,78,0.06)]">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-[#1F8268] bg-[#EAF8F4] mt-1 flex-shrink-0" />
                <div>
                  <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold">
                    POTENTIAL INDICATOR
                  </div>
                  <div className="text-[12px] text-[#5B5E76] mt-1 leading-relaxed font-sans">
                    Faculty affiliation overlap. This is a synthetic lead requiring context and officer review.
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3 pt-3 border-t border-[rgba(25,21,78,0.06)]">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-[#1F8268] bg-[#EAF8F4] mt-1 flex-shrink-0" />
                <div>
                  <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold">
                    VERIFICATION CHECKS
                  </div>
                  <div className="text-[12px] text-[#5B5E76] mt-1 leading-relaxed font-sans">
                    Issuer, QR and signature checks are simulations or Source Unavailable.
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3 pt-3 border-t border-[rgba(25,21,78,0.06)]">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-[#1F8268] bg-[#EAF8F4] mt-1 flex-shrink-0" />
                <div>
                  <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold">
                    FINAL DECISION
                  </div>
                  <div className="text-[12px] text-[#5B5E76] mt-1 leading-relaxed font-sans">
                    {activeApp.hasDecided ? activeApp.finalDecision : 'No final decision recorded.'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Contact / status */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E] mb-4">Contact / status</h3>

            <div className="divide-y divide-[rgba(25,21,78,0.06)]">
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#5B5E76]">Current application ID</span>
                <span className="font-mono font-bold text-[#19154E]">{activeApp.id}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#5B5E76]">Officer action required</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#FFFAEB] text-[#7D6B19] border border-[#FDD963]/60 font-semibold">
                  Human review
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
