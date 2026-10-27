import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/PageHeader';

export const ClaimsHistoryPage = () => {
  const { claimsValues, setClaimsValues, addAuditEvent, showToast } = useApp();
  const [localValues, setLocalValues] = useState(claimsValues);

  const handleSave = (e) => {
    e.preventDefault();
    setClaimsValues(localValues);
    addAuditEvent('Claims history updated', `Intake: ${localValues.intake}, Campus: ${localValues.campusArea}`);
    showToast('Claim edits saved in local browser state.', 'success');
  };

  return (
    <div>
      <PageHeader
        category="EVIDENCE REVIEW · SYNTHETIC DATA DEMO"
        title="Claims history"
        subtitle="A structured review workspace for evidence, context and accountable officer judgement."
        badgeText="Human decision required"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Comparison Table & Edit Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Card 1: Year-wise claim comparison */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h2 className="font-heading font-bold text-xl text-[#19154E]">Year-wise claim comparison</h2>
            <p className="text-[12px] text-[#5B5E76] mt-0.5 mb-5 font-sans">
              Prior-year values are fictional seed data. Changes are prompts for clarification, not conclusions.
            </p>

            <div className="overflow-x-auto mb-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[rgba(25,21,78,0.08)] bg-[#F8F9FD]">
                    <th className="py-2.5 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold">
                      CLAIM
                    </th>
                    <th className="py-2.5 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold text-center">
                      2022-23
                    </th>
                    <th className="py-2.5 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold text-center">
                      2023-24
                    </th>
                    <th className="py-2.5 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold text-center">
                      2024-25
                    </th>
                    <th className="py-2.5 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold text-center">
                      2025-26
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(25,21,78,0.06)]">
                  <tr className="hover:bg-[#F8F9FD]/60 transition-colors">
                    <td className="py-3 px-4 text-[13px] font-heading font-semibold text-[#19154E]">Approved intake</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#5B5E76] text-center">1,140</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#5B5E76] text-center">1,260</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#5B5E76] text-center">1,260</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-center">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFFAEB] text-[#7D6B19] border border-[#FDD963]/60 font-semibold font-mono">
                        {claimsValues.intake}
                      </span>
                    </td>
                  </tr>

                  <tr className="hover:bg-[#F8F9FD]/60 transition-colors">
                    <td className="py-3 px-4 text-[13px] font-heading font-semibold text-[#19154E]">Campus area</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#5B5E76] text-center">24.2 acres</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#5B5E76] text-center">24.2 acres</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#5B5E76] text-center">28.5 acres</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#19154E] text-center font-medium">{claimsValues.campusArea}</td>
                  </tr>

                  <tr className="hover:bg-[#F8F9FD]/60 transition-colors">
                    <td className="py-3 px-4 text-[13px] font-heading font-semibold text-[#19154E]">Faculty count</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#5B5E76] text-center">210</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#5B5E76] text-center">225</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#5B5E76] text-center">235</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#19154E] text-center font-medium">{claimsValues.facultyCount}</td>
                  </tr>

                  <tr className="hover:bg-[#F8F9FD]/60 transition-colors">
                    <td className="py-3 px-4 text-[13px] font-heading font-semibold text-[#19154E]">Programmes offered</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#5B5E76] text-center">9</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#5B5E76] text-center">10</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#5B5E76] text-center">10</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#19154E] text-center font-medium">{claimsValues.programmes}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Amber notice */}
            <div className="bg-[#FFFAEB] border-l-4 border-[#FDD963] p-3.5 rounded-r-lg text-[11px] leading-relaxed text-[#7D6B19] font-sans">
              Two unexplained historical changes are seeded across the dataset. "Unexplained" means context is not included in this synthetic sample—not that a claim is false.
            </div>
          </div>

          {/* Card 2: Edit selected claim values */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E] mb-4">Edit selected claim values</h3>

            <form onSubmit={handleSave}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#5B5E76] font-bold mb-1.5">
                    Approved intake · latest year
                  </label>
                  <input
                    type="text"
                    value={localValues.intake}
                    onChange={(e) => setLocalValues({ ...localValues, intake: e.target.value })}
                    className="w-full px-3 py-2 text-[13px] font-mono rounded-lg border border-[rgba(25,21,78,0.15)] bg-[#F8F9FD] focus:outline-none focus:border-[#1F8268] focus:bg-white text-[#19154E] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#5B5E76] font-bold mb-1.5">
                    Campus area · latest year
                  </label>
                  <input
                    type="text"
                    value={localValues.campusArea}
                    onChange={(e) => setLocalValues({ ...localValues, campusArea: e.target.value })}
                    className="w-full px-3 py-2 text-[13px] font-mono rounded-lg border border-[rgba(25,21,78,0.15)] bg-[#F8F9FD] focus:outline-none focus:border-[#1F8268] focus:bg-white text-[#19154E] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#5B5E76] font-bold mb-1.5">
                    Faculty count · latest year
                  </label>
                  <input
                    type="text"
                    value={localValues.facultyCount}
                    onChange={(e) => setLocalValues({ ...localValues, facultyCount: e.target.value })}
                    className="w-full px-3 py-2 text-[13px] font-mono rounded-lg border border-[rgba(25,21,78,0.15)] bg-[#F8F9FD] focus:outline-none focus:border-[#1F8268] focus:bg-white text-[#19154E] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#5B5E76] font-bold mb-1.5">
                    Programmes offered · latest year
                  </label>
                  <input
                    type="text"
                    value={localValues.programmes}
                    onChange={(e) => setLocalValues({ ...localValues, programmes: e.target.value })}
                    className="w-full px-3 py-2 text-[13px] font-mono rounded-lg border border-[rgba(25,21,78,0.15)] bg-[#F8F9FD] focus:outline-none focus:border-[#1F8268] focus:bg-white text-[#19154E] transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#1F8268] text-white text-[13px] font-heading font-semibold hover:bg-[#176B55] transition-all shadow-sm"
              >
                Save claim edits
              </button>
            </form>
          </div>
        </div>

        {/* Right 1 Col: Change review & History context */}
        <div className="space-y-6">
          {/* Card 1: Change review */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E] mb-5">Change review</h3>

            <div className="space-y-5">
              <div className="flex items-start space-x-3">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-[#1F8268] bg-[#EAF8F4] mt-1 flex-shrink-0" />
                <div>
                  <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold">
                    2024-25 → 2025-26 · INTAKE +120
                  </div>
                  <div className="text-[12px] text-[#5B5E76] mt-1 mb-2 leading-relaxed font-sans">
                    Introduction of B.Tech Computer Science & Business Systems (CSBS) and 60 seats in Artificial Intelligence & Machine Learning.
                  </div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#FFFAEB] text-[#7D6B19] border border-[#FDD963]/60 font-semibold">
                    Anna University Syndicate Approval
                  </span>
                </div>
              </div>

              <div className="flex items-start space-x-3 pt-3 border-t border-[rgba(25,21,78,0.06)]">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-[#1F8268] bg-[#EAF8F4] mt-1 flex-shrink-0" />
                <div>
                  <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold">
                    2023-24 → 2024-25 · CAMPUS +4.3 ACRES
                  </div>
                  <div className="text-[12px] text-[#5B5E76] mt-1 mb-2 leading-relaxed font-sans">
                    Acquisition of adjacent Semmancheri survey parcel for Dr. M.G.R Advanced Computing & Innovation Center.
                  </div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#FFFAEB] text-[#7D6B19] border border-[#FDD963]/60 font-semibold">
                    Revenue Patta Corroborated
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: History context */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E] mb-3">History context</h3>
            <p className="text-[12px] text-[#5B5E76] leading-relaxed mb-4 font-sans">
              A change may be explained by revised approvals, new facilities, updated reporting or data corrections. Ask for evidence and context before assessing.
            </p>
            <div className="text-[10px] font-mono text-[#5B5E76] uppercase font-bold">
              HISTORICAL CHANGES IN SYNTHETIC SEED: EXACTLY 2
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
