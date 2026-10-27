import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/PageHeader';
import { UploadCloud, FileText, ChevronDown } from 'lucide-react';

export const NewSubmissionPage = () => {
  const { categoryChecklist, setCategoryChecklist, addAuditEvent, showToast } = useApp();

  const [formValues, setFormValues] = useState({
    institutionName: '',
    category: 'Engineering',
    stateUt: '',
    academicYear: '2025-26'
  });

  const [selectedFile, setSelectedFile] = useState(null);

  const checklistItems = [
    { key: 'identity', title: 'Institution identity and governing body' },
    { key: 'land', title: 'Land / lease and campus plan' },
    { key: 'faculty', title: 'Faculty roster and qualifications' },
    { key: 'labs', title: 'Laboratories and equipment' },
    { key: 'library', title: 'Library and learning resources' },
    { key: 'financial', title: 'Financial capacity statement' },
    { key: 'undertaking', title: 'Signed regulatory undertaking' }
  ];

  const statusOptions = ['Present', 'Incomplete', 'Missing'];

  const handleStatusChange = (key, value) => {
    setCategoryChecklist(prev => ({ ...prev, [key]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0].name);
      showToast(`Selected file: ${e.target.files[0].name}`, 'info');
    }
  };

  const handleSaveDraft = (e) => {
    e.preventDefault();
    if (!formValues.institutionName.trim()) {
      showToast('Please enter an institution name.', 'error');
      return;
    }
    addAuditEvent('Application draft created', `${formValues.institutionName} (${formValues.category})`);
    showToast('Application draft saved locally.', 'success');
  };

  const presentCount = Object.values(categoryChecklist).filter(s => s === 'Present').length;
  const completionPercentage = Math.round((presentCount / checklistItems.length) * 100);

  return (
    <div>
      <PageHeader
        category="SUBMISSION · SYNTHETIC DATA DEMO"
        title="Application upload"
        subtitle="A structured review workspace for evidence, context and accountable officer judgement."
        badgeText="Human decision required"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h2 className="font-heading font-bold text-xl text-[#19154E]">Start a synthetic application</h2>
            <p className="text-[12px] text-[#5B5E76] mt-0.5 mb-5">
              Select local files to stage them in this browser prototype. Files are not uploaded or transmitted.
            </p>

            {/* Drag & Drop Staging Area */}
            <div className="border border-dashed border-[#8800FF]/30 rounded-xl p-8 text-center bg-[#F8F9FD] mb-6 flex flex-col items-center justify-center relative hover:bg-[#F6F4FF] transition-all">
              <input
                type="file"
                id="file-upload"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="w-12 h-12 rounded-full bg-[#EAF8F4] border border-[#7DEDAA] flex items-center justify-center mb-3">
                <UploadCloud className="w-6 h-6 text-[#1F8268]" />
              </div>
              <h3 className="font-heading font-bold text-lg text-[#19154E]">Choose documents for review</h3>
              <p className="text-[12px] text-[#5B5E76] mt-1 mb-4">
                PDF, JPG or PNG · local selection only · no network transfer
              </p>
              <label
                htmlFor="file-upload"
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-[#1F8268] text-white text-[12px] font-semibold hover:bg-[#176B55] transition-colors cursor-pointer shadow-sm"
              >
                <FileText className="w-4 h-4" />
                <span>Choose files</span>
              </label>

              {selectedFile && (
                <div className="mt-3 text-[12px] font-mono text-[#1F8268] bg-[#EAF8F4] px-3 py-1.5 rounded-md font-semibold">
                  Staged: {selectedFile}
                </div>
              )}
            </div>

            {/* Form Fields (2x2 grid) */}
            <form onSubmit={handleSaveDraft}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#5B5E76] font-bold mb-1">
                    Institution name
                  </label>
                  <input
                    type="text"
                    value={formValues.institutionName}
                    onChange={(e) => setFormValues({ ...formValues, institutionName: e.target.value })}
                    placeholder="Enter fictional institution name"
                    className="w-full px-3 py-2 text-[13px] rounded-lg border border-[rgba(25,21,78,0.12)] bg-[#FAFBFF] focus:outline-none focus:border-[#1F8268] focus:bg-white text-[#19154E]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#5B5E76] font-bold mb-1">
                    Application category
                  </label>
                  <div className="relative">
                    <select
                      value={formValues.category}
                      onChange={(e) => setFormValues({ ...formValues, category: e.target.value })}
                      className="w-full appearance-none px-3 py-2 text-[13px] rounded-lg border border-[rgba(25,21,78,0.12)] bg-[#FAFBFF] focus:outline-none focus:border-[#1F8268] focus:bg-white text-[#19154E] pr-8"
                    >
                      <option value="Engineering">Engineering</option>
                      <option value="Computer Applications">Computer Applications</option>
                      <option value="Management">Management</option>
                      <option value="Applied Sciences">Applied Sciences</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#5B5E76] absolute right-3 top-2.5 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#5B5E76] font-bold mb-1">
                    State / UT
                  </label>
                  <input
                    type="text"
                    value={formValues.stateUt}
                    onChange={(e) => setFormValues({ ...formValues, stateUt: e.target.value })}
                    placeholder="State or Union Territory"
                    className="w-full px-3 py-2 text-[13px] rounded-lg border border-[rgba(25,21,78,0.12)] bg-[#FAFBFF] focus:outline-none focus:border-[#1F8268] focus:bg-white text-[#19154E]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#5B5E76] font-bold mb-1">
                    Academic year
                  </label>
                  <input
                    type="text"
                    value={formValues.academicYear}
                    onChange={(e) => setFormValues({ ...formValues, academicYear: e.target.value })}
                    className="w-full px-3 py-2 text-[13px] font-mono rounded-lg border border-[rgba(25,21,78,0.12)] bg-[#FAFBFF] focus:outline-none focus:border-[#1F8268] focus:bg-white text-[#19154E]"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#1F8268] text-white text-[13px] font-semibold hover:bg-[#176B55] transition-colors shadow-sm"
                >
                  Save draft →
                </button>
              </div>
            </form>
          </div>

          {/* Prototype Boundaries Box */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E] mb-2">Prototype boundaries</h3>
            <div className="bg-[#FFFAEB] border-l-[3.5px] border-[#FDD963] p-3.5 rounded-r-lg text-[12px] leading-relaxed text-[#7A5200]">
              No documents leave this device. Selection, extracted values and authority responses are simulated examples—not application intake or a live verification service.
            </div>
          </div>
        </div>

        {/* Right 1 Col: Category Evidence Checklist */}
        <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1 flex flex-col justify-between">
          <div>
            <h3 className="font-heading font-bold text-lg text-[#19154E]">Category evidence checklist</h3>
            <p className="text-[12px] text-[#5B5E76] mb-5">
              Engineering · set a status for each required item
            </p>

            <div className="divide-y divide-[rgba(25,21,78,0.06)]">
              {checklistItems.map((item) => {
                const currentStatus = categoryChecklist[item.key] || 'Missing';
                return (
                  <div key={item.key} className="py-3.5 flex items-center justify-between gap-2">
                    <div className="pr-2">
                      <div className="text-[12.5px] font-semibold text-[#19154E]">
                        {item.title}
                      </div>
                      <div className="text-[10.5px] text-[#5B5E76] mt-0.5">
                        Required evidence category · official source not queried
                      </div>
                    </div>

                    <div className="relative flex-shrink-0">
                      <select
                        value={currentStatus}
                        onChange={(e) => handleStatusChange(item.key, e.target.value)}
                        className={`text-[11px] font-mono font-medium px-2.5 py-1.5 rounded-lg border appearance-none pr-6 cursor-pointer focus:outline-none ${
                          currentStatus === 'Present'
                            ? 'bg-[#EAF8F4] text-[#1F8268] border-[#C6EFE4]'
                            : currentStatus === 'Incomplete'
                            ? 'bg-[#FFFAEB] text-[#A87000] border-[#FFE6A3]'
                            : 'bg-[#F1F2F6] text-[#5B5E76] border-[#E2E4EB]'
                        }`}
                      >
                        {statusOptions.map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                      <ChevronDown className="w-3 h-3 text-[#5B5E76] absolute right-1.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Checklist completion footer */}
          <div className="pt-6 border-t border-[rgba(25,21,78,0.08)] mt-6">
            <div className="text-[10px] font-mono tracking-wider uppercase text-[#5B5E76] font-bold mb-2">
              CHECKLIST COMPLETION
            </div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[12px] text-[#5B5E76]">{presentCount} of {checklistItems.length} items present</span>
              <span className="text-[12px] font-mono font-bold text-[#19154E]">{completionPercentage}%</span>
            </div>
            <div className="w-full bg-[#F1F2F6] h-2.5 rounded-full overflow-hidden">
              <div
                style={{ width: `${completionPercentage}%` }}
                className="bg-[#1F8268] h-full rounded-full transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
