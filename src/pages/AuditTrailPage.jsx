import React from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/PageHeader';
import { FileClock, Trash2 } from 'lucide-react';

export const AuditTrailPage = () => {
  const { auditLogs, setAuditLogs, showToast } = useApp();

  const handleClearAudit = () => {
    setAuditLogs([]);
    localStorage.removeItem('tg_audit_logs');
    showToast('Local audit trail cleared.', 'info');
  };

  return (
    <div>
      <PageHeader
        category="GOVERNANCE · SYNTHETIC DATA DEMO"
        title="Audit trail"
        subtitle="A structured review workspace for evidence, context and accountable officer judgement."
        badgeText="Human decision required"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Local audit events */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-heading font-bold text-xl text-[#19154E]">Local audit events</h2>
              <p className="text-[12px] text-[#5B5E76] mt-0.5 font-sans">
                Actions performed in this browser · not a secure or authoritative government record
              </p>
            </div>
            {auditLogs.length > 0 && (
              <button
                onClick={handleClearAudit}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-[11px] font-heading font-semibold text-[#E0365D] border border-[#F56687]/40 bg-[#FEECF0] hover:bg-[#FCD3DC] transition-colors shadow-2xs"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear log</span>
              </button>
            )}
          </div>

          {auditLogs.length === 0 ? (
            /* Empty state matching Image 28 */
            <div className="py-16 text-center flex flex-col items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-[#EAF8F4] border border-[#7DEDAA]/40 flex items-center justify-center mb-3">
                <FileClock className="w-6 h-6 text-[#1F8268]" />
              </div>
              <h3 className="font-heading font-bold text-xl text-[#19154E] mb-1">
                No actions recorded yet
              </h3>
              <p className="text-[12px] text-[#5B5E76] font-sans">
                Review or edit an application to create a local audit event.
              </p>
            </div>
          ) : (
            /* Populated Audit Log Table */
            <div className="divide-y divide-[rgba(25,21,78,0.06)]">
              {auditLogs.map((log) => (
                <div key={log.id} className="py-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-[13px] font-heading font-semibold text-[#19154E]">{log.action}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#F8F9FD] text-[#5B5E76] border border-[rgba(25,21,78,0.08)]">
                        {log.appId}
                      </span>
                    </div>
                    <div className="text-[12px] text-[#5B5E76] mt-0.5 font-sans">{log.details}</div>
                    <div className="text-[10px] font-mono text-[#5B5E76]/80 mt-1">
                      By {log.officer} · {log.institution}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-[11px] font-mono text-[#19154E] font-medium">{log.timestamp}</div>
                    <div className="text-[10px] font-mono text-[#5B5E76]">{log.date}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right 1 Col: Audit scope & Logged activity */}
        <div className="space-y-6">
          {/* Card 1: Audit scope */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E] mb-3">Audit scope</h3>

            <div className="bg-[#FFFAEB] border-l-4 border-[#FDD963] p-3.5 rounded-r-lg text-[11px] leading-relaxed text-[#7D6B19] font-sans">
              This audit trail is stored in browser localStorage and can be cleared by the user. It is not tamper-resistant, not signed and not suitable as an official record.
            </div>
          </div>

          {/* Card 2: Logged activity */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E] mb-4">Logged activity</h3>

            <div className="divide-y divide-[rgba(25,21,78,0.06)]">
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#5B5E76]">Officer decision</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#EAF8F4] text-[#1F8268] border border-[#7DEDAA]/50 font-semibold">
                  Logged with rationale
                </span>
              </div>

              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#5B5E76]">Evidence review edits</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#E6F9FA] text-[#0A7375] border border-[#4ECCCF]/50 font-semibold">
                  Logged locally
                </span>
              </div>

              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#5B5E76]">External verification</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#F8F9FD] text-[#5B5E76] border border-[rgba(25,21,78,0.1)]">
                  Not performed
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
