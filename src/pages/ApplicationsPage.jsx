import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/PageHeader';
import { Search, Filter, ChevronDown, Check } from 'lucide-react';

export const ApplicationsPage = () => {
  const { applications, activeAppId, setActiveAppId, showToast } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const categories = ['All', 'Engineering', 'Computer Applications', 'Management', 'Applied Sciences'];

  const filteredApps = applications.filter(app => {
    const matchesSearch =
      app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.state.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = categoryFilter === 'All' || app.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const handleSelectApp = (app) => {
    setActiveAppId(app.id);
    showToast(`Active review set to ${app.name} (${app.id})`, 'info');
  };

  return (
    <div>
      <PageHeader
        category="REVIEW DESK · SYNTHETIC DATA DEMO"
        title="Applications"
        subtitle="A structured review workspace for evidence, context and accountable officer judgement."
        badgeText="Human decision required"
      />

      <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
        <div className="mb-5">
          <h2 className="font-heading font-bold text-xl text-[#19154E]">Application register</h2>
          <p className="text-[12px] text-[#5B5E76] mt-0.5">
            50 synthetic records · choose a row to set the active review
          </p>
        </div>

        {/* Controls Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-5">
          <div className="flex items-center space-x-3 w-full sm:w-auto">
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#5B5E76] absolute left-3 top-3" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search name, ID or city"
                className="w-full pl-9 pr-3 py-2 text-[13px] rounded-lg border border-[rgba(25,21,78,0.12)] bg-[#FAFBFF] focus:outline-none focus:border-[#1F8268] focus:bg-white text-[#19154E] placeholder-[#8E92AA]"
              />
            </div>

            {/* Category Dropdown */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg border border-[rgba(25,21,78,0.12)] bg-[#FAFBFF] text-[12px] font-semibold text-[#19154E] hover:bg-white transition-all shadow-2xs"
              >
                <span>{categoryFilter === 'All' ? 'All applications' : categoryFilter}</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#5B5E76]" />
              </button>
              {dropdownOpen && (
                <div className="absolute left-0 mt-1 w-48 bg-white border border-[rgba(25,21,78,0.1)] rounded-xl shadow-elevation-2 py-1.5 z-20 text-[12px]">
                  {categories.map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setCategoryFilter(c);
                        setDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-[#F6F4FF] flex items-center justify-between text-[#19154E] font-medium"
                    >
                      <span>{c === 'All' ? 'All applications' : c}</span>
                      {categoryFilter === c && <Check className="w-3.5 h-3.5 text-[#1F8268]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Results Badge */}
          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#EAF8F4] border border-[#C6EFE4] text-[11px] font-mono text-[#1F8268] font-bold self-end sm:self-auto">
            <Filter className="w-3.5 h-3.5 text-[#1F8268]" />
            <span>{filteredApps.length} results</span>
          </div>
        </div>

        {/* Register Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[rgba(25,21,78,0.08)] bg-[#F8F9FD]">
                <th className="py-3 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold">
                  INSTITUTION
                </th>
                <th className="py-3 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold">
                  CATEGORY
                </th>
                <th className="py-3 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold">
                  STATE
                </th>
                <th className="py-3 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold">
                  REVIEW SCORE*
                </th>
                <th className="py-3 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold">
                  POTENTIAL INDICATOR
                </th>
                <th className="py-3 px-4 text-[10px] font-mono uppercase tracking-wider text-[#5B5E76] font-bold">
                  SUBMITTED
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(25,21,78,0.06)]">
              {filteredApps.map((app) => {
                const isSelected = app.id === activeAppId;
                const isUnderReview = app.reviewState === 'Under review';
                return (
                  <tr
                    key={app.id}
                    onClick={() => handleSelectApp(app)}
                    className={`transition-colors cursor-pointer group ${
                      isSelected ? 'bg-[#F6F4FF] border-l-[3.5px] border-l-[#1F8268]' : 'hover:bg-[#F8F9FD]'
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-[13px] font-semibold text-[#19154E] group-hover:text-[#1F8268]">
                          {app.name}
                        </span>
                        {isSelected && (
                          <span className="text-[10px] font-mono px-2 py-0.2 bg-[#EAF8F4] text-[#1F8268] font-bold rounded">
                            active
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] font-mono text-[#5B5E76] mt-0.5">
                        {app.id} · {app.city}, {app.state}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-[12px] text-[#8800FF] font-semibold">
                      {app.category}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium ${
                          isUnderReview
                            ? 'bg-[#FFFAEB] text-[#A87000] border border-[#FFE6A3]'
                            : 'bg-[#F1F2F6] text-[#5B5E76] border border-[#E2E4EB]'
                        }`}
                      >
                        {app.reviewState}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-baseline space-x-1.5">
                        <span className="font-heading font-bold text-[13px] text-[#19154E]">
                          {app.reviewScore}
                        </span>
                        <span className="text-[10px] text-[#5B5E76] lowercase">
                          {app.scoreLabel}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-[12px] text-[#5B5E76]">
                      {app.potentialIndicator}
                    </td>
                    <td className="py-3.5 px-4 text-[12px] font-mono text-[#5B5E76]">
                      {app.submitted}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
