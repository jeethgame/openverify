import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/PageHeader';
import { Search, ArrowRight, CheckCircle2 } from 'lucide-react';

export const OverviewPage = () => {
  const { applications, setActiveAppId, navigate } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const decidedCount = applications.filter(a => a.hasDecided).length;
  const formattedDecided = decidedCount < 10 ? `0${decidedCount}` : `${decidedCount}`;

  const filteredQueue = applications
    .filter(a => {
      const match = a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    a.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    a.city.toLowerCase().includes(searchTerm.toLowerCase());
      return match;
    })
    .slice(0, 5);

  const handleRowClick = (appId) => {
    setActiveAppId(appId);
    navigate('/applications');
  };

  return (
    <div>
      <PageHeader
        category="REVIEW DESK · SYNTHETIC DATA DEMO"
        title="Officer overview"
        subtitle="A structured review workspace for evidence, context and accountable officer judgement."
        badgeText="Human decision required"
      />

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Card 1 */}
        <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-5 relative overflow-hidden shadow-elevation-1 card-interactive">
          <div className="text-[10px] font-mono tracking-wider uppercase text-[#5B5E76] font-bold">
            SYNTHETIC APPLICATIONS IN WORKSPACE
          </div>
          <div className="font-heading font-extrabold text-4xl text-[#19154E] mt-2 mb-1">
            50
          </div>
          <div className="text-[12px] text-[#5B5E76]">
            50 fictional records
          </div>
          <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full border border-[#8800FF]/15 pointer-events-none" />
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-5 relative overflow-hidden shadow-elevation-1 card-interactive">
          <div className="text-[10px] font-mono tracking-wider uppercase text-[#5B5E76] font-bold">
            AWAITING OFFICER REVIEW
          </div>
          <div className="font-heading font-extrabold text-4xl text-[#19154E] mt-2 mb-1">
            20
          </div>
          <div className="text-[12px] text-[#5B5E76]">
            Seeded review queue
          </div>
          <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full border border-[#1F8268]/20 pointer-events-none" />
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-5 relative overflow-hidden shadow-elevation-1 card-interactive">
          <div className="text-[10px] font-mono tracking-wider uppercase text-[#5B5E76] font-bold">
            POTENTIAL INDICATORS
          </div>
          <div className="font-heading font-extrabold text-4xl text-[#19154E] mt-2 mb-1">
            10
          </div>
          <div className="text-[12px] text-[#5B5E76]">
            Human review required
          </div>
          <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full border border-[#F56687]/20 pointer-events-none" />
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-5 relative overflow-hidden shadow-elevation-1 card-interactive">
          <div className="text-[10px] font-mono tracking-wider uppercase text-[#5B5E76] font-bold">
            DECISIONS RECORDED
          </div>
          <div className="font-heading font-extrabold text-4xl text-[#19154E] mt-2 mb-1">
            {formattedDecided}
          </div>
          <div className="text-[12px] text-[#5B5E76]">
            Local browser state
          </div>
          <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full border border-[#3DA1FF]/20 pointer-events-none" />
        </div>
      </div>

      {/* Main Grid: Review Queue & Right Sidebars */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Review queue */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-heading font-bold text-xl text-[#19154E]">Review queue</h2>
              <p className="text-[12px] text-[#5B5E76] mt-0.5">
                Recent applications, ordered by submission date
              </p>
            </div>
            <button
              onClick={() => navigate('/applications')}
              className="flex items-center space-x-1 text-[12px] text-[#19154E] font-semibold hover:text-[#1F8268] border border-[rgba(25,21,78,0.12)] px-3 py-1.5 rounded-lg bg-[#FAFBFF] hover:bg-white transition-all shadow-2xs"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Search box */}
          <div className="relative mb-5">
            <Search className="w-4 h-4 text-[#5B5E76] absolute left-3 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Find an institution"
              className="w-full pl-9 pr-3 py-2 text-[13px] rounded-lg border border-[rgba(25,21,78,0.12)] bg-[#FAFBFF] focus:outline-none focus:border-[#1F8268] focus:bg-white transition-all text-[#19154E] placeholder-[#8E92AA]"
            />
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[rgba(25,21,78,0.08)] bg-[#F8F9FD]">
                  <th className="py-3 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold">
                    INSTITUTION
                  </th>
                  <th className="py-3 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold">
                    REVIEW STATE
                  </th>
                  <th className="py-3 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold">
                    POTENTIAL INDICATOR
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(25,21,78,0.06)]">
                {filteredQueue.map((item) => {
                  const isUnderReview = item.reviewState === 'Under review';
                  return (
                    <tr
                      key={item.id}
                      onClick={() => handleRowClick(item.id)}
                      className="hover:bg-[#F6F4FF]/50 transition-colors cursor-pointer group"
                    >
                      <td className="py-3.5 px-4">
                        <div className="text-[13px] font-semibold text-[#19154E] group-hover:text-[#1F8268]">
                          {item.name}
                        </div>
                        <div className="text-[11px] font-mono text-[#5B5E76] mt-0.5">
                          {item.id} · {item.city}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium ${
                            isUnderReview
                              ? 'bg-[#FFFAEB] text-[#A87000] border border-[#FFE6A3]'
                              : 'bg-[#F1F2F6] text-[#5B5E76] border border-[#E2E4EB]'
                          }`}
                        >
                          {item.reviewState}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[12px] text-[#5B5E76]">
                        {item.potentialIndicator}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 1 Col: Rhythm & Principles */}
        <div className="space-y-6">
          {/* Card 1: Review rhythm */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E]">Review rhythm</h3>
            <p className="text-[12px] text-[#5B5E76] mb-5">
              Submission flow · last 6 weeks
            </p>

            {/* Custom Bar Chart with AICTE Emerald Green */}
            <div className="flex items-end justify-between h-28 px-2 border-b border-[rgba(25,21,78,0.08)] pb-2">
              {[
                { label: 'W1', height: '42%' },
                { label: 'W2', height: '56%' },
                { label: 'W3', height: '48%' },
                { label: 'W4', height: '78%' },
                { label: 'W5', height: '70%' },
                { label: 'W6', height: '90%' }
              ].map((bar, idx) => (
                <div key={idx} className="flex flex-col items-center flex-1 mx-1.5 h-full justify-end">
                  <div
                    style={{ height: bar.height }}
                    className="w-full bg-[#1F8268] rounded-t hover:bg-[#7DEDAA] transition-colors"
                  />
                  <span className="text-[10px] font-mono text-[#5B5E76] mt-2 font-medium">
                    {bar.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-3 text-[12px]">
              <span className="text-[#5B5E76]">Median time in review</span>
              <span className="font-heading font-bold text-[#19154E] text-[13px]">4.2 days</span>
            </div>
          </div>

          {/* Card 2: Review principles */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E]">Review principles</h3>
            <p className="text-[12px] text-[#5B5E76] mb-4">
              Signals support, never replace, officer judgement
            </p>

            {/* Amber notice banner */}
            <div className="bg-[#FFFAEB] border-l-[3.5px] border-[#FDD963] p-3.5 rounded-r-lg text-[12px] leading-relaxed text-[#7A5200] mb-4">
              Every relationship and anomaly is a potential indicator requiring human review, never proof of fraud.
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[rgba(25,21,78,0.08)] text-[13px] text-[#19154E]">
              <span className="font-semibold">Source status is explicit</span>
              <CheckCircle2 className="w-4 h-4 text-[#1F8268]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
