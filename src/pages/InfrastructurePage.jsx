import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/PageHeader';
import { Landmark, Upload, ChevronDown } from 'lucide-react';

export const InfrastructurePage = () => {
  const {
    infraPhotos,
    setInfraPhotos,
    infraChecklist,
    setInfraChecklist,
    infraObservation,
    setInfraObservation,
    addAuditEvent,
    showToast
  } = useApp();

  const [localObservation, setLocalObservation] = useState(infraObservation);

  const handleStatusChange = (id, newStatus) => {
    setInfraPhotos(prev => prev.map(p => p.id === id ? { ...p, status: newStatus } : p));
  };

  const handleToggleChecklist = (id) => {
    setInfraChecklist(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSaveObservation = () => {
    setInfraObservation(localObservation);
    addAuditEvent('Infrastructure observation saved', localObservation.slice(0, 50) || 'Updated observation log');
    showToast('Observation saved in local browser state.', 'success');
  };

  const handleSelectPhoto = (title) => {
    showToast(`Simulated photo selection opened for: ${title}`, 'info');
  };

  return (
    <div>
      <PageHeader
        category="EVIDENCE REVIEW · SYNTHETIC DATA DEMO"
        title="Infrastructure evidence"
        subtitle="A structured review workspace for evidence, context and accountable officer judgement."
        badgeText="Human decision required"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Evidence Set & On-site review record */}
        <div className="lg:col-span-2 space-y-6">
          {/* Card 1: Evidence Set */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h2 className="font-heading font-bold text-xl text-[#19154E]">Infrastructure evidence set</h2>
            <p className="text-[12px] text-[#5B5E76] mt-0.5 mb-4 font-sans">
              Sample records and locally selected files · no site visit or remote verification
            </p>

            {/* Amber notice */}
            <div className="bg-[#FFFAEB] border-l-4 border-[#FDD963] p-3.5 rounded-r-lg text-[12px] leading-relaxed text-[#7D6B19] mb-6 font-sans">
              All displayed photographs are synthetic placeholders. Reuse indicators are potential leads only and do not establish common ownership or misrepresentation.
            </div>

            {/* Photos List */}
            <div className="divide-y divide-[rgba(25,21,78,0.06)]">
              {infraPhotos.map((photo) => (
                <div key={photo.id} className="py-4 flex flex-col sm:flex-row sm:items-center gap-4">
                  {/* Simulated Image Placeholder matching screenshot */}
                  <div
                    style={{ backgroundColor: photo.bg }}
                    className="w-28 h-20 rounded-lg flex flex-col items-center justify-center flex-shrink-0 border border-[rgba(25,21,78,0.08)] shadow-2xs"
                  >
                    <Landmark className="w-6 h-6 text-[#1F8268] opacity-85 mb-1" />
                    <span className="text-[9px] font-mono tracking-wider uppercase text-[#19154E]/70 font-bold">
                      SIMULATED IMAGE
                    </span>
                  </div>

                  {/* Photo Info & Controls */}
                  <div className="flex-1">
                    <h3 className="text-[14px] font-heading font-semibold text-[#19154E]">{photo.title}</h3>
                    <p className="text-[11px] text-[#5B5E76] mt-0.5 mb-3">{photo.note}</p>

                    <div className="flex flex-wrap items-center gap-2">
                      <div className="relative">
                        <select
                          value={photo.status}
                          onChange={(e) => handleStatusChange(photo.id, e.target.value)}
                          className="appearance-none px-3 py-1.5 pr-7 text-[11px] font-mono rounded-lg border border-[rgba(25,21,78,0.15)] bg-[#F8F9FD] text-[#19154E] focus:outline-none focus:border-[#1F8268] focus:bg-white transition-colors"
                        >
                          <option value="Not reviewed">Not reviewed</option>
                          <option value="Review in progress">Review in progress</option>
                          <option value="Reviewed with note">Reviewed with note</option>
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-[#5B5E76] absolute right-2 top-2.5 pointer-events-none" />
                      </div>

                      <button
                        onClick={() => handleSelectPhoto(photo.title)}
                        className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-[rgba(25,21,78,0.15)] bg-[#F8F9FD] hover:bg-white text-[11px] font-heading font-semibold text-[#19154E] transition-colors shadow-2xs"
                      >
                        <Upload className="w-3.5 h-3.5 text-[#1F8268]" />
                        <span>Select local photo</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: On-site review record */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E]">On-site review record</h3>
            <p className="text-[12px] text-[#5B5E76] mt-0.5 mb-4">
              Enter observation without treating an image as verification
            </p>

            <textarea
              rows={3}
              value={localObservation}
              onChange={(e) => setLocalObservation(e.target.value)}
              placeholder="Record date, observer, location, method, limitations and follow-up required."
              className="w-full p-3 text-[13px] rounded-lg border border-[rgba(25,21,78,0.15)] bg-[#F8F9FD] focus:outline-none focus:border-[#1F8268] focus:bg-white text-[#19154E] mb-4 transition-colors font-sans"
            />

            <div className="flex items-center space-x-3">
              <button
                onClick={handleSaveObservation}
                className="px-4 py-2 rounded-lg bg-[#1F8268] text-white text-[13px] font-heading font-semibold hover:bg-[#176B55] transition-all shadow-sm"
              >
                Save observation
              </button>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#F8F9FD] text-[#5B5E76] border border-[rgba(25,21,78,0.1)]">
                Site verification: Source Unavailable
              </span>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Checklist & Image Lead Context */}
        <div className="space-y-6">
          {/* Card 1: Infrastructure checklist */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E]">Infrastructure checklist</h3>
            <p className="text-[12px] text-[#5B5E76] mb-4">
              Review documentation and any inspection separately
            </p>

            <div className="space-y-3.5">
              {[
                { id: 'academic', title: 'Academic block exterior' },
                { id: 'computer', title: 'Computer laboratory' },
                { id: 'library', title: 'Library reading room' },
                { id: 'workshop', title: 'Workshop / equipment' },
                { id: 'campus_route', title: 'Accessible campus route' },
                { id: 'fire_safety', title: 'Fire and safety provision' },
              ].map((item) => (
                <label key={item.id} className="flex items-start space-x-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={!!infraChecklist[item.id]}
                    onChange={() => handleToggleChecklist(item.id)}
                    className="mt-0.5 rounded border-[rgba(25,21,78,0.2)] text-[#1F8268] focus:ring-[#1F8268] cursor-pointer"
                  />
                  <div>
                    <div className="text-[13px] font-heading font-semibold text-[#19154E] group-hover:text-[#1F8268] transition-colors">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-[#5B5E76] leading-snug">
                      Evidence present is not the same as physically authenticated
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Card 2: Image lead context */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E] mb-4">Image lead context</h3>

            <div className="space-y-4">
              {[
                { label: 'IMAGE LEAD 01 · SYNTHETIC' },
                { label: 'IMAGE LEAD 02 · SYNTHETIC' },
                { label: 'IMAGE LEAD 03 · SYNTHETIC' },
              ].map((lead, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <div className="w-2.5 h-2.5 rounded-full border-2 border-[#1F8268] bg-[#EAF8F4] mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold">
                      {lead.label}
                    </div>
                    <div className="text-[12px] text-[#5B5E76] mt-0.5">
                      One reused-photo scenario is seeded in the demo data.
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[rgba(25,21,78,0.08)] mt-5 text-[11px] text-[#5B5E76] leading-relaxed">
              Total seeded reused-photo scenarios: exactly three. Similarity requires context, source attribution and human assessment.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
