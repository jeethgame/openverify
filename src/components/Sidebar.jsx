import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Home,
  FileSpreadsheet,
  FilePlus,
  FileSearch,
  Fingerprint,
  CheckSquare,
  Landmark,
  Share2,
  History,
  AlertCircle,
  ClipboardCheck,
  FileClock,
  Building2,
  ShieldCheck
} from 'lucide-react';

export const Sidebar = () => {
  const { currentRoute, navigate } = useApp();

  const navGroups = [
    {
      title: 'REVIEW DESK',
      items: [
        { label: 'Overview', route: '/', icon: Home },
        { label: 'Applications', route: '/applications', icon: FileSpreadsheet },
        { label: 'New submission', route: '/new-submission', icon: FilePlus },
        { label: 'Document extraction', route: '/document-extraction', icon: FileSearch },
        { label: 'Authentication', route: '/authentication', icon: Fingerprint },
        { label: 'Category rules', route: '/rules', icon: CheckSquare },
        { label: 'Infrastructure', route: '/infrastructure', icon: Landmark },
      ]
    },
    {
      title: 'EVIDENCE',
      items: [
        { label: 'TrustGraph', route: '/trustgraph', icon: Share2 },
        { label: 'Claims history', route: '/claims-history', icon: History },
        { label: 'Findings', route: '/findings', icon: AlertCircle },
        { label: 'Decisions', route: '/decisions', icon: ClipboardCheck },
        { label: 'Audit trail', route: '/audit', icon: FileClock },
      ]
    },
    {
      title: 'PUBLIC VIEW',
      items: [
        { label: 'Institution workspace', route: '/institution', icon: Building2 },
        { label: 'Student Trust Passport', route: '/passport', icon: ShieldCheck },
      ]
    }
  ];

  const isCurrent = (route) => {
    const cleanCurrent = currentRoute ? (currentRoute.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/') : '/';
    if (route === '/' && (cleanCurrent === '/' || cleanCurrent === '/overview')) return true;
    return cleanCurrent === route;
  };

  return (
    <aside className="w-64 bg-[#19154E] text-[#A8ABBE] flex flex-col flex-shrink-0 min-h-screen border-r border-[#120F3A] select-none">
      {/* Brand & Logo */}
      <div className="p-5 pb-3">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-10 h-10 rounded-full border-[2.5px] border-[#1F8268] flex items-center justify-center flex-shrink-0 bg-[#120F3A]">
            <span className="font-heading text-[#7DEDAA] text-2xl font-extrabold leading-none select-none">O</span>
          </div>
          <div>
            <div className="text-white font-heading text-[19px] tracking-tight font-extrabold leading-tight">OpenVerify</div>
            <div className="text-[10px] tracking-widest text-[#7DEDAA] uppercase font-mono mt-0.5 font-semibold">
              AICTE · EVIDENCE WORKSPACE
            </div>
          </div>
        </div>

        {/* Demo Tag Badge */}
        <div className="mt-4 inline-flex items-center px-3 py-1 rounded-md border border-[#1F8268] bg-[#1F8268]/15 text-[#7DEDAA] text-[10px] font-mono tracking-wider uppercase font-semibold">
          SYNTHETIC DATA DEMO
        </div>
      </div>

      {/* Nav items */}
      <div className="flex-1 px-3 py-2 space-y-6 overflow-y-auto">
        {navGroups.map((group, gIdx) => (
          <div key={gIdx} className="space-y-1">
            <div className="px-3 text-[10px] font-mono tracking-widest text-[#7E82A0] uppercase font-bold">
              {group.title}
            </div>
            <div className="space-y-0.5 pt-1">
              {group.items.map((item, iIdx) => {
                const active = isCurrent(item.route);
                const Icon = item.icon;
                return (
                  <button
                    key={iIdx}
                    onClick={() => navigate(item.route)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 text-[13px] rounded-lg transition-all relative group text-left ${
                      active
                        ? 'bg-[#2D2875] text-white font-semibold shadow-elevation-1'
                        : 'text-[#A8ABBE] hover:text-white hover:bg-[#231F60]'
                    }`}
                  >
                    {active && (
                      <span className="absolute left-0 top-1.5 bottom-1.5 w-[3.5px] bg-[#1F8268] rounded-r" />
                    )}
                    <Icon className={`w-4 h-4 flex-shrink-0 ${active ? 'text-[#7DEDAA]' : 'text-[#8588A3] group-hover:text-[#7DEDAA]'}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Footer Note */}
      <div className="p-4 border-t border-[#120F3A] text-[11px] leading-relaxed text-[#757997]">
        Human review remains decisive. Indicators are prompts, not findings of misconduct.
      </div>
    </aside>
  );
};
