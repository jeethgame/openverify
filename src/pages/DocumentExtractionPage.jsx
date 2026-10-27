import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/PageHeader';
import { FileText, Check } from 'lucide-react';

export const DocumentExtractionPage = () => {
  const { activeApp, ocrValues, setOcrValues, addAuditEvent, showToast } = useApp();
  const [localValues, setLocalValues] = useState(ocrValues);

  const fields = [
    { key: 'institutionName', label: 'Institution name', confidence: '96%' },
    { key: 'regNumber', label: 'Registration number', confidence: '88%' },
    { key: 'campusArea', label: 'Campus area', confidence: '91%' },
    { key: 'programmeIntake', label: 'Programme intake', confidence: '83%' },
    { key: 'chair', label: 'Governing body chair', confidence: '74%' },
    { key: 'declarationDate', label: 'Declaration date', confidence: '97%' }
  ];

  const handleSave = () => {
    setOcrValues(localValues);
    addAuditEvent('OCR values reviewed and saved', 'Updated application extraction records');
    showToast('Reviewed values saved in local browser state.', 'success');
  };

  const handleReviewClick = (fieldLabel) => {
    showToast(`Focused review on: ${fieldLabel}`, 'info');
  };

  return (
    <div>
      <PageHeader
        category="EVIDENCE REVIEW · SYNTHETIC DATA DEMO"
        title="Document extraction"
        subtitle="A structured review workspace for evidence, context and accountable officer judgement."
        badgeText="Human decision required"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Extracted application values */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
          <h2 className="font-heading font-bold text-xl text-[#19154E]">Extracted application values</h2>
          <p className="text-[12px] text-[#5B5E76] mt-0.5 mb-4">
            Simulated OCR · confidence is text extraction confidence, not truth or source validation
          </p>

          {/* Amber callout */}
          <div className="bg-[#FFFAEB] border-l-[3.5px] border-[#FDD963] p-3.5 rounded-r-lg text-[12px] leading-relaxed text-[#7A5200] mb-6">
            SIMULATED OCR — values below are fictional demo data. Review each value against its cited document before relying on it.
          </div>

          {/* Fields Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[rgba(25,21,78,0.08)] bg-[#F8F9FD]">
                  <th className="py-3 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold w-1/4">
                    FIELD
                  </th>
                  <th className="py-3 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold w-2/5">
                    EXTRACTED VALUE
                  </th>
                  <th className="py-3 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold">
                    CONFIDENCE
                  </th>
                  <th className="py-3 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold text-right">
                    REVIEW
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(25,21,78,0.06)]">
                {fields.map((f) => (
                  <tr key={f.key} className="hover:bg-[#F8F9FD] transition-colors">
                    <td className="py-3.5 px-4 text-[13px] font-semibold text-[#19154E]">
                      {f.label}
                    </td>
                    <td className="py-3.5 px-4">
                      <input
                        type="text"
                        value={localValues[f.key] || ''}
                        onChange={(e) => setLocalValues({ ...localValues, [f.key]: e.target.value })}
                        className="w-full px-3 py-1.5 text-[13px] rounded-lg border border-[rgba(25,21,78,0.12)] bg-[#FAFBFF] focus:outline-none focus:border-[#1F8268] focus:bg-white text-[#19154E]"
                      />
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-[#EAF8F4] text-[#1F8268] border border-[#C6EFE4]">
                        {f.confidence}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleReviewClick(f.label)}
                        className="px-3 py-1 text-[11px] rounded-lg border border-[rgba(25,21,78,0.12)] bg-[#FAFBFF] hover:bg-white text-[#19154E] font-medium transition-colors shadow-2xs"
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Save Button Row */}
          <div className="flex items-center space-x-3 mt-6 pt-4 border-t border-[rgba(25,21,78,0.08)]">
            <button
              onClick={handleSave}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-[#1F8268] text-white text-[13px] font-semibold hover:bg-[#176B55] transition-colors shadow-sm"
            >
              <span>Save reviewed values</span>
              <Check className="w-4 h-4" />
            </button>
            <span className="text-[12px] text-[#5B5E76]">
              Edits stored in local browser state.
            </span>
          </div>
        </div>

        {/* Right 1 Col: Source documents & Extraction status */}
        <div className="space-y-6">
          {/* Card 1: Source documents */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E]">Source documents</h3>
            <p className="text-[12px] text-[#5B5E76] mb-4">
              Uploaded file names are staged locally; OCR values below remain simulated sample results
            </p>

            <div className="flex items-center justify-between p-3.5 rounded-xl border border-[rgba(25,21,78,0.08)] bg-[#FAFBFF] mb-4">
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-[#8800FF]" />
                <span className="text-[12px] font-mono text-[#19154E] font-medium">
                  TN_AU_Affiliation_Order_2025_{(activeApp?.name || "St_Josephs").replace(/[^a-zA-Z0-9]/g, '_').slice(0, 15)}.pdf
                </span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FFFAEB] text-[#A87000] border border-[#FFE6A3] font-medium">
                Manual Review Required
              </span>
            </div>

            {/* Document preview mockup */}
            <div className="rounded-xl border border-[rgba(25,21,78,0.08)] bg-[#F8F9FD] p-5 text-center">
              <div className="w-10 h-10 rounded-full border border-[#7DEDAA] bg-white flex items-center justify-center mx-auto mb-2 text-[#1F8268] font-heading font-extrabold text-sm shadow-2xs">
                {(activeApp?.name || "").includes("St. Joseph") ? "SJ" : (activeApp?.name?.charAt(0) || "S")}
              </div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] mb-1 font-bold">
                ANNA UNIVERSITY AFFILIATION RECORD · 2025-26
              </div>
              <h4 className="font-heading font-bold text-base text-[#19154E] mb-3">
                {activeApp?.name || "St. Joseph's College of Engineering"}
              </h4>
              <div className="space-y-1.5 max-w-[200px] mx-auto opacity-30 mb-3">
                <div className="h-2 bg-[#19154E] rounded" />
                <div className="h-2 bg-[#19154E] rounded w-5/6 mx-auto" />
                <div className="h-2 bg-[#19154E] rounded w-4/6 mx-auto" />
              </div>
              <div className="text-[10px] text-[#5B5E76] italic">
                Institution deed · sample page 1/8 · not an uploaded document
              </div>
            </div>
          </div>

          {/* Card 2: Extraction status */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E] mb-4">Extraction status</h3>
            <div className="divide-y divide-[rgba(25,21,78,0.06)]">
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#19154E] font-medium">OCR engine</span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#FFFAEB] text-[#A87000] border border-[#FFE6A3]">
                  Simulated
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#19154E] font-medium">Source issuer validation</span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#F1F2F6] text-[#5B5E76] border border-[#E2E4EB]">
                  Source Unavailable
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#19154E] font-medium">Signature / QR check</span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#FFFAEB] text-[#A87000] border border-[#FFE6A3]">
                  Simulation
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#19154E] font-medium">Human review</span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#E6F9FA] text-[#1B9396] border border-[#BEEFF1]">
                  In progress
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
