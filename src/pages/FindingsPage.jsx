import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/PageHeader';
import { FileText } from 'lucide-react';

export const FindingsPage = () => {
  const { findingNotes, setFindingNotes, addAuditEvent, showToast } = useApp();
  const [localNotes, setLocalNotes] = useState(findingNotes);

  const findings = [
    {
      id: 'lead1',
      leadTag: 'FINDING LEAD 01 · FACULTY ROSTER · ROW 12',
      title: 'Faculty affiliation overlap',
      badge: 'Potential indicator · identity not authenticated',
      badgeType: 'amber',
      desc: 'Prof. K. Sundaram (AI/DS) is listed on an active Anna University doctoral research board at SSN College of Engineering.',
      evidenceRef: 'Evidence reference: Faculty roster · row 12 (SSN / AU Co-guide)'
    },
    {
      id: 'lead2',
      leadTag: 'FINDING LEAD 02 · INFRASTRUCTURE PHOTOS · IMAGE 2',
      title: 'Standardized laboratory layout',
      badge: 'Potential indicator · source unavailable',
      badgeType: 'amber',
      desc: 'VLSI testing bench layout matches hardware configuration at SVCE Sriperumbudur due to shared state curriculum vendor Edutech.',
      evidenceRef: 'Evidence reference: Infrastructure photos · image 2 (VLSI Cell)'
    },
    {
      id: 'lead3',
      leadTag: 'FINDING LEAD 03 · PRIOR-YEAR APPLICATION · TABLE 4',
      title: 'Intake claim movement',
      badge: 'Clarification corroborated',
      badgeType: 'amber',
      desc: 'Submitted intake increased by 120 seats following Anna University syndicate approval for B.Tech CSBS and AI/ML streams.',
      evidenceRef: 'Evidence reference: Prior-year application · table 4 (AU Syndicate Order)'
    },
    {
      id: 'lead4',
      leadTag: 'FINDING LEAD 04 · FACULTY APPOINTMENT · ROW 8',
      title: 'Visiting industry faculty note',
      badge: 'Neutral context',
      badgeType: 'teal',
      desc: 'Adjunct professor arrangement with OMR SIPCOT IT corridor partner industry specialists for advanced cloud computing.',
      evidenceRef: 'Evidence reference: Faculty appointment · row 8 (Industry MOU)'
    }
  ];

  const handleSaveNote = (id, title) => {
    setFindingNotes(localNotes);
    addAuditEvent(`Finding note saved: ${title}`, localNotes[id] || 'Note recorded');
    showToast(`Assessment note saved for ${title}`, 'success');
  };

  return (
    <div>
      <PageHeader
        category="EVIDENCE REVIEW · SYNTHETIC DATA DEMO"
        title="Evidence-linked findings"
        subtitle="A structured review workspace for evidence, context and accountable officer judgement."
        badgeText="Human decision required"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: 4 Finding Cards */}
        <div className="lg:col-span-2 space-y-6">
          {findings.map((f) => (
            <div key={f.id} className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-mono tracking-wider text-[#1F8268] uppercase font-bold">
                  {f.leadTag}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold ${
                    f.badgeType === 'amber'
                      ? 'bg-[#FFFAEB] text-[#7D6B19] border border-[#FDD963]/60'
                      : 'bg-[#E6F9FA] text-[#0A7375] border border-[#4ECCCF]/50'
                  }`}
                >
                  {f.badge}
                </span>
              </div>

              <h2 className="font-heading font-bold text-xl text-[#19154E] mb-1">{f.title}</h2>
              <p className="text-[13px] text-[#5B5E76] leading-relaxed mb-2 font-sans">{f.desc}</p>
              <div className="text-[11px] text-[#5B5E76]/80 italic mb-4 font-sans">
                Potential indicator requiring human review, never proof of fraud.
              </div>

              {/* Evidence reference box */}
              <div className="flex items-center justify-between p-3 rounded-lg border border-[rgba(25,21,78,0.08)] bg-[#F8F9FD] mb-4">
                <div className="flex items-center space-x-2">
                  <FileText className="w-3.5 h-3.5 text-[#8800FF]" />
                  <span className="text-[12px] font-mono text-[#19154E] font-medium">{f.evidenceRef}</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white text-[#5B5E76] border border-[rgba(25,21,78,0.1)]">
                  Synthetic source
                </span>
              </div>

              {/* Assessment Textarea */}
              <div className="mb-4">
                <label className="block text-[11px] font-mono text-[#5B5E76] uppercase font-bold mb-1.5">
                  Officer assessment / institution explanation
                </label>
                <textarea
                  rows={2}
                  value={localNotes[f.id] || ''}
                  onChange={(e) => setLocalNotes({ ...localNotes, [f.id]: e.target.value })}
                  placeholder="Add context, evidence reviewed, limitations or next steps."
                  className="w-full p-2.5 text-[12px] rounded-lg border border-[rgba(25,21,78,0.15)] bg-[#F8F9FD] focus:outline-none focus:border-[#1F8268] focus:bg-white text-[#19154E] transition-colors font-sans"
                />
              </div>

              <button
                onClick={() => handleSaveNote(f.id, f.title)}
                className="px-4 py-2 text-[12px] font-heading font-semibold rounded-lg bg-[#1F8268] text-white hover:bg-[#176B55] transition-all shadow-sm"
              >
                Save assessment
              </button>
            </div>
          ))}
        </div>

        {/* Right 1 Col: Evidence chain & Fair-review reminder */}
        <div className="space-y-6">
          {/* Card 1: Evidence chain */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E]">Evidence chain</h3>
            <p className="text-[12px] text-[#5B5E76] mb-5 font-sans">
              A finding should be traceable and contestable
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-[#1F8268] bg-[#EAF8F4] mt-1 flex-shrink-0" />
                <div>
                  <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold">
                    SUBMITTED MATERIAL
                  </div>
                  <div className="text-[12px] text-[#5B5E76] mt-0.5 leading-relaxed font-sans">
                    Seeded application records; not issuer-authenticated.
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-[#1F8268] bg-[#EAF8F4] mt-1 flex-shrink-0" />
                <div>
                  <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold">
                    POTENTIAL SIGNAL
                  </div>
                  <div className="text-[12px] text-[#5B5E76] mt-0.5 leading-relaxed font-sans">
                    Automated comparison is simulated and may include false positives.
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-[#1F8268] bg-[#EAF8F4] mt-1 flex-shrink-0" />
                <div>
                  <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold">
                    INSTITUTION RESPONSE
                  </div>
                  <div className="text-[12px] text-[#5B5E76] mt-0.5 leading-relaxed font-sans">
                    Opportunity to explain, correct or provide additional evidence.
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-[#1F8268] bg-[#EAF8F4] mt-1 flex-shrink-0" />
                <div>
                  <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold">
                    OFFICER FINDING
                  </div>
                  <div className="text-[12px] text-[#5B5E76] mt-0.5 leading-relaxed font-sans">
                    Only an authorized human reviewer can record a final action.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Fair-review reminder */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E] mb-3">Fair-review reminder</h3>

            <div className="bg-[#FFFAEB] border-l-4 border-[#FDD963] p-3.5 rounded-r-lg text-[11px] leading-relaxed text-[#7D6B19] font-sans">
              Every relationship/finding is a potential indicator requiring human review, never proof of fraud. Record uncertainty and alternative explanations.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
