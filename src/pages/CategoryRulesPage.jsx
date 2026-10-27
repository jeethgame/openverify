import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/PageHeader';
import { Check } from 'lucide-react';

export const CategoryRulesPage = () => {
  const { addAuditEvent, showToast } = useApp();

  const [categories, setCategories] = useState([
    {
      id: 1,
      num: 'CATEGORY 01',
      weight: 'WEIGHT 20%',
      title: 'Legal & institutional identity',
      status: 'Criteria configured',
      statusType: 'configured',
      criteria: 'Trust / society registration, governing body',
    },
    {
      id: 2,
      num: 'CATEGORY 02',
      weight: 'WEIGHT 18%',
      title: 'Land & facilities',
      status: 'Criteria configured',
      statusType: 'configured',
      criteria: 'Ownership or lease evidence, campus plan',
    },
    {
      id: 3,
      num: 'CATEGORY 03',
      weight: 'WEIGHT 22%',
      title: 'Faculty',
      status: 'Review needed',
      statusType: 'review',
      criteria: 'Faculty roster, qualifications, appointment',
    },
    {
      id: 4,
      num: 'CATEGORY 04',
      weight: 'WEIGHT 18%',
      title: 'Infrastructure',
      status: 'Criteria configured',
      statusType: 'configured',
      criteria: 'Laboratory, library and classroom evidence',
    },
    {
      id: 5,
      num: 'CATEGORY 05',
      weight: 'WEIGHT 12%',
      title: 'Financial capacity',
      status: 'Criteria configured',
      statusType: 'configured',
      criteria: 'Audited statement, funding commitment',
    },
    {
      id: 6,
      num: 'CATEGORY 06',
      weight: 'WEIGHT 10%',
      title: 'Regulatory undertaking',
      status: 'Criteria configured',
      statusType: 'configured',
      criteria: 'Signed undertaking and disclosure',
    }
  ]);

  const handleCriteriaChange = (id, newCriteria) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, criteria: newCriteria } : c));
  };

  const handleSaveRules = () => {
    addAuditEvent('Category compliance rules updated', 'Configured 6 category weights and pass/fail criteria');
    showToast('Rule edits saved in local browser state.', 'success');
  };

  return (
    <div>
      <PageHeader
        category="POLICY · SYNTHETIC DATA DEMO"
        title="Category compliance rules"
        subtitle="A structured review workspace for evidence, context and accountable officer judgement."
        badgeText="Human decision required"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: 6 Category Rule Cards */}
        <div className="lg:col-span-2 space-y-6">
          {categories.map((cat) => (
            <div key={cat.id} className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono tracking-wider text-[#1F8268] uppercase font-bold">
                  {cat.num} · {cat.weight}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono ${
                    cat.statusType === 'review'
                      ? 'bg-[#FFFAEB] text-[#A87000] border border-[#FFE6A3]'
                      : 'bg-[#F1F2F6] text-[#5B5E76] border border-[#E2E4EB]'
                  }`}
                >
                  {cat.status}
                </span>
              </div>

              <h2 className="font-heading font-bold text-xl text-[#19154E] mb-4">{cat.title}</h2>

              <div className="mb-4">
                <label className="block text-[11px] font-mono text-[#5B5E76] uppercase font-bold mb-1.5">
                  Required evidence and pass criteria
                </label>
                <textarea
                  rows={2}
                  value={cat.criteria}
                  onChange={(e) => handleCriteriaChange(cat.id, e.target.value)}
                  className="w-full sm:w-2/3 p-2.5 text-[12px] font-mono rounded-lg border border-[rgba(25,21,78,0.12)] bg-[#FAFBFF] focus:outline-none focus:border-[#1F8268] focus:bg-white text-[#19154E]"
                />
              </div>

              {/* Explanations boxes */}
              <div className="bg-[#F8F9FD] rounded-xl p-4 space-y-3 border border-[rgba(25,21,78,0.06)]">
                <div>
                  <div className="text-[11px] font-mono text-[#19154E] uppercase font-bold mb-1">
                    Pass explanation
                  </div>
                  <p className="text-[12px] leading-relaxed text-[#5B5E76]">
                    Pass only when the submitted evidence is present, legible and materially consistent with the stated claim. Record the source and your rationale.
                  </p>
                </div>

                <div className="pt-2 border-t border-[rgba(25,21,78,0.06)]">
                  <div className="text-[11px] font-mono text-[#19154E] uppercase font-bold mb-1">
                    Fail / request-evidence explanation
                  </div>
                  <p className="text-[12px] leading-relaxed text-[#5B5E76]">
                    Fail only for a documented unmet requirement after contextual review. Where evidence is incomplete or unclear, request clarification rather than infer intent.
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Save Rule Edits Button */}
          <div className="pt-2">
            <button
              onClick={handleSaveRules}
              className="flex items-center space-x-1.5 px-5 py-2.5 rounded-lg bg-[#1F8268] text-white text-[13px] font-semibold hover:bg-[#176B55] transition-colors shadow-sm"
            >
              <span>Save rule edits</span>
              <Check className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right 1 Col: Rule Governance & Engineering Rule Results */}
        <div className="space-y-6">
          {/* Card 1: Rule governance */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E]">Rule governance</h3>
            <p className="text-[12px] text-[#5B5E76] mb-4">
              Officer-configured checklist; this demo does not decide eligibility
            </p>

            <div className="font-heading font-extrabold text-4xl text-[#19154E] mb-1">6</div>
            <div className="text-[12px] text-[#5B5E76] mb-4">
              Evidence categories · 100% aggregate weight
            </div>

            <div className="bg-[#FFFAEB] border-l-[3.5px] border-[#FDD963] p-3.5 rounded-r-lg text-[11px] leading-relaxed text-[#7A5200]">
              Checklist results organize evidence review; they do not automatically decide eligibility or recommend a final action.
            </div>
          </div>

          {/* Card 2: Engineering rule results */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E]">Engineering rule results</h3>
            <p className="text-[12px] text-[#5B5E76] mb-4">
              Status mapped to the configured evidence requirement
            </p>

            <div className="divide-y divide-[rgba(25,21,78,0.06)] space-y-3">
              <div className="pt-2 flex items-start justify-between gap-2">
                <div>
                  <div className="text-[13px] font-semibold text-[#19154E]">Legal & institutional identity</div>
                  <div className="text-[11px] text-[#5B5E76] mt-0.5 leading-snug">
                    Trigger: Present — Institution identity and governing body. Rule: Trust / society registration, governing body
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-[#EAF8F4] text-[#1F8268] border border-[#C6EFE4] font-bold flex-shrink-0">
                  Pass
                </span>
              </div>

              <div className="pt-3 flex items-start justify-between gap-2">
                <div>
                  <div className="text-[13px] font-semibold text-[#19154E]">Land & facilities</div>
                  <div className="text-[11px] text-[#5B5E76] mt-0.5 leading-snug">
                    Trigger: Present — Land / lease and campus plan. Rule: Ownership or lease evidence, campus plan
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-[#EAF8F4] text-[#1F8268] border border-[#C6EFE4] font-bold flex-shrink-0">
                  Pass
                </span>
              </div>

              <div className="pt-3 flex items-start justify-between gap-2">
                <div>
                  <div className="text-[13px] font-semibold text-[#19154E]">Faculty</div>
                  <div className="text-[11px] text-[#5B5E76] mt-0.5 leading-snug">
                    Trigger: Present — Faculty roster and qualifications. Rule: Faculty roster, qualifications, appointment evidence
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-[#EAF8F4] text-[#1F8268] border border-[#C6EFE4] font-bold flex-shrink-0">
                  Pass
                </span>
              </div>

              <div className="pt-3 flex items-start justify-between gap-2">
                <div>
                  <div className="text-[13px] font-semibold text-[#19154E]">Infrastructure</div>
                  <div className="text-[11px] text-[#5B5E76] mt-0.5 leading-snug">
                    Trigger: Incomplete — Laboratories and equipment. Rule: Laboratory, library and classroom evidence
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-[#FFFAEB] text-[#A87000] border border-[#FFE6A3] font-bold flex-shrink-0">
                  Manual review
                </span>
              </div>

              <div className="pt-3 flex items-start justify-between gap-2">
                <div>
                  <div className="text-[13px] font-semibold text-[#19154E]">Financial capacity</div>
                  <div className="text-[11px] text-[#5B5E76] mt-0.5 leading-snug">
                    Trigger: Missing — Financial capacity statement. Rule: Audited statement, funding commitment
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-[#FEECF0] text-[#E0365D] border border-[#FCD3DC] font-bold flex-shrink-0">
                  Fail
                </span>
              </div>

              <div className="pt-3 flex items-start justify-between gap-2">
                <div>
                  <div className="text-[13px] font-semibold text-[#19154E]">Regulatory undertaking</div>
                  <div className="text-[11px] text-[#5B5E76] mt-0.5 leading-snug">
                    Trigger: Missing — Signed regulatory undertaking. Rule: Signed undertaking and disclosure
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-[#FEECF0] text-[#E0365D] border border-[#FCD3DC] font-bold flex-shrink-0">
                  Fail
                </span>
              </div>
            </div>

            <div className="bg-[#FFFAEB] border-l-[3.5px] border-[#FDD963] p-3.5 rounded-r-lg text-[11px] leading-relaxed text-[#7A5200] mt-5">
              A failed checklist item is a documented evidence gap, not a finding of fraud. Officer review and contextual clarification remain necessary.
            </div>
          </div>

          {/* Card 3: Assessment guide */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E] mb-4">Assessment guide</h3>
            <div className="divide-y divide-[rgba(25,21,78,0.06)]">
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#19154E] font-medium">Evidence is legible and complete</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#E6F9FA] text-[#1B9396] border border-[#BEEFF1] font-bold">
                  Assess
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#19154E] font-medium">Claim is traceable to a source</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#E6F9FA] text-[#1B9396] border border-[#BEEFF1] font-bold">
                  Assess
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#19154E] font-medium">Contradiction is explained fairly</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#E6F9FA] text-[#1B9396] border border-[#BEEFF1] font-bold">
                  Assess
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#19154E] font-medium">Final action by authorized officer</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#FFFAEB] text-[#A87000] border border-[#FFE6A3] font-bold">
                  Required
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
