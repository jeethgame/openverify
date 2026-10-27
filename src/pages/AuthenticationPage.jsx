import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/PageHeader';
import { ChevronDown } from 'lucide-react';

export const AuthenticationPage = () => {
  const { activeApp, addAuditEvent, showToast } = useApp();
  const [docStatus, setDocStatus] = useState('Manual Review Required');

  const handleAcknowledgment = () => {
    addAuditEvent('Authentication review acknowledged', `Reviewed simulated checks for ${activeApp.name} (${activeApp.id})`);
    showToast('Review acknowledgment recorded in local audit log.', 'success');
  };

  return (
    <div>
      <PageHeader
        category="EVIDENCE REVIEW · SYNTHETIC DATA DEMO"
        title="Authentication & anomaly review"
        subtitle="A structured review workspace for evidence, context and accountable officer judgement."
        badgeText="Human decision required"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Authentication checks & Verification status */}
        <div className="lg:col-span-2 space-y-6">
          {/* Card 1: Authentication checks */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h2 className="font-heading font-bold text-xl text-[#19154E]">Authentication checks</h2>
            <p className="text-[12px] text-[#5B5E76] mt-0.5 mb-4">
              Selected record · {activeApp.id} · every connected check is simulated
            </p>

            {/* Amber notice */}
            <div className="bg-[#FFFAEB] border-l-[3.5px] border-[#FDD963] p-3.5 rounded-r-lg text-[12px] leading-relaxed text-[#7A5200] mb-5">
              External checks are not run in this prototype. No issuer has authenticated the documents.
            </div>

            <div className="divide-y divide-[rgba(25,21,78,0.06)]">
              <div className="py-3.5 flex items-center justify-between">
                <div>
                  <div className="text-[13px] font-semibold text-[#19154E]">Institution record</div>
                  <div className="text-[11px] text-[#5B5E76] mt-0.5">Reference format resembles local seed record</div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#FFFAEB] text-[#A87000] border border-[#FFE6A3] font-medium">
                  SIMULATED
                </span>
              </div>

              <div className="py-3.5 flex items-center justify-between">
                <div>
                  <div className="text-[13px] font-semibold text-[#19154E]">Issuing authority</div>
                  <div className="text-[11px] text-[#5B5E76] mt-0.5">No authority endpoint connected</div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#F1F2F6] text-[#5B5E76] border border-[#E2E4EB] font-medium">
                  SOURCE UNAVAILABLE
                </span>
              </div>

              <div className="py-3.5 flex items-center justify-between">
                <div>
                  <div className="text-[13px] font-semibold text-[#19154E]">Document signature</div>
                  <div className="text-[11px] text-[#5B5E76] mt-0.5">No cryptographic validation performed</div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#FFFAEB] text-[#A87000] border border-[#FFE6A3] font-medium">
                  SIMULATION
                </span>
              </div>

              <div className="py-3.5 flex items-center justify-between">
                <div>
                  <div className="text-[13px] font-semibold text-[#19154E]">QR code</div>
                  <div className="text-[11px] text-[#5B5E76] mt-0.5">No live QR resolution performed</div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#FFFAEB] text-[#A87000] border border-[#FFE6A3] font-medium">
                  SIMULATION
                </span>
              </div>

              <div className="py-3.5 flex items-center justify-between">
                <div>
                  <div className="text-[13px] font-semibold text-[#19154E]">Domain and contact</div>
                  <div className="text-[11px] text-[#5B5E76] mt-0.5">Not queried externally</div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#F1F2F6] text-[#5B5E76] border border-[#E2E4EB] font-medium">
                  SOURCE UNAVAILABLE
                </span>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[rgba(25,21,78,0.08)]">
              <button
                onClick={handleAcknowledgment}
                className="px-4 py-2 rounded-lg border border-[rgba(25,21,78,0.12)] bg-[#FAFBFF] hover:bg-white text-[#19154E] text-[12px] font-semibold transition-all shadow-2xs"
              >
                Record review acknowledgment
              </button>
            </div>
          </div>

          {/* Card 2: Document verification status */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E]">Document verification status</h3>
            <p className="text-[12px] text-[#5B5E76] mt-0.5 mb-4">
              One explicit status per staged document; no item is marked verified in the seed
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-[rgba(25,21,78,0.08)] bg-[#F8F9FD] gap-3">
              <div>
                <div className="text-[13px] font-semibold text-[#19154E]">
                  Synthetic sample registration record.pdf
                </div>
                <div className="text-[11px] text-[#5B5E76] mt-0.5">
                  Issuer response: Source Unavailable · external check not performed
                </div>
              </div>

              <div className="relative">
                <select
                  value={docStatus}
                  onChange={(e) => setDocStatus(e.target.value)}
                  className="appearance-none px-3.5 py-1.5 pr-8 rounded-lg border border-[rgba(25,21,78,0.12)] bg-white text-[12px] font-mono text-[#19154E] focus:outline-none focus:border-[#1F8268]"
                >
                  <option value="Manual Review Required">Manual Review Required</option>
                  <option value="Pending Review">Pending Review</option>
                  <option value="Unverified">Unverified</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#5B5E76] absolute right-2.5 top-2.5 pointer-events-none" />
              </div>
            </div>

            <p className="text-[11px] text-[#5B5E76] italic mt-3">
              "Verified" is intentionally unavailable unless a source record is explicitly marked verified.
            </p>
          </div>

          {/* Card 3: No live source checks */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E]">No live source checks</h3>
            <p className="text-[12px] text-[#5B5E76] mt-0.5 mb-4">
              Unavailable sources must remain distinct from authenticated records
            </p>

            <div className="divide-y divide-[rgba(25,21,78,0.06)]">
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#19154E] font-medium">Public authority lookup</span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#F1F2F6] text-[#5B5E76] border border-[#E2E4EB]">
                  Source Unavailable
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#19154E] font-medium">Signature certificate check</span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#FFFAEB] text-[#A87000] border border-[#FFE6A3]">
                  Simulation only
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#19154E] font-medium">External web search</span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#F1F2F6] text-[#5B5E76] border border-[#E2E4EB]">
                  Not performed
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Anomaly review */}
        <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1 flex flex-col justify-between">
          <div>
            <h3 className="font-heading font-bold text-lg text-[#19154E]">Anomaly review</h3>
            <p className="text-[12px] text-[#5B5E76] mb-5">
              Potential indicators require contextual assessment; they are never proof of fraud
            </p>

            <div className="space-y-4 divide-y divide-[rgba(25,21,78,0.06)]">
              <div className="pt-2">
                <div className="flex items-center justify-between mb-1">
                  <div className="text-[13px] font-semibold text-[#19154E]">Faculty affiliation overlap</div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#FFFAEB] text-[#A87000] border border-[#FFE6A3]">
                    Potential indicator
                  </span>
                </div>
                <div className="text-[11px] text-[#5B5E76]">Five synthetic potential overlaps in seeded dataset</div>
              </div>

              <div className="pt-4">
                <div className="flex items-center justify-between mb-1">
                  <div className="text-[13px] font-semibold text-[#19154E]">Reused campus image</div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#FFFAEB] text-[#A87000] border border-[#FFE6A3]">
                    Potential indicator
                  </span>
                </div>
                <div className="text-[11px] text-[#5B5E76]">Three synthetic reused-photo scenarios</div>
              </div>

              <div className="pt-4">
                <div className="flex items-center justify-between mb-1">
                  <div className="text-[13px] font-semibold text-[#19154E]">Historical claim movement</div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#FFFAEB] text-[#A87000] border border-[#FFE6A3]">
                    Potential indicator
                  </span>
                </div>
                <div className="text-[11px] text-[#5B5E76]">Two synthetic unexplained changes in prior-year claims</div>
              </div>

              <div className="pt-4">
                <div className="flex items-center justify-between mb-1">
                  <div className="text-[13px] font-semibold text-[#19154E]">Similar laboratory layout</div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#E6F9FA] text-[#1B9396] border border-[#BEEFF1]">
                    Neutral context
                  </span>
                </div>
                <div className="text-[11px] text-[#5B5E76]">Possible common equipment layout; non-unique design</div>
              </div>

              <div className="pt-4">
                <div className="flex items-center justify-between mb-1">
                  <div className="text-[13px] font-semibold text-[#19154E]">Visiting faculty arrangement</div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#E6F9FA] text-[#1B9396] border border-[#BEEFF1]">
                    Neutral context
                  </span>
                </div>
                <div className="text-[11px] text-[#5B5E76]">Shared part-time teaching arrangement may be legitimate</div>
              </div>
            </div>
          </div>

          {/* Hard negatives callout */}
          <div className="bg-[#FFFAEB] border-l-[3.5px] border-[#FDD963] p-3.5 rounded-r-lg text-[11px] leading-relaxed text-[#7A5200] mt-6">
            Hard negatives are included to encourage fair review: overlapping work may reflect legitimate visiting faculty, while similar lab layouts can result from shared standards or vendors.
          </div>
        </div>
      </div>
    </div>
  );
};
