import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, ChevronDown, Check } from 'lucide-react';

export const Topbar = () => {
  const { currentRoute, navigate, userRole, setUserRole } = useApp();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const getBreadcrumb = () => {
    const cleanRoute = currentRoute
      ? (currentRoute.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/')
      : '/';

    switch (cleanRoute) {
      case '/':
      case '/overview':
        return 'AICTE / Review desk / Overview';
      case '/applications':
        return 'AICTE / Review desk / Applications';
      case '/new-submission':
        return 'AICTE / Submission / Application upload';
      case '/document-extraction':
        return 'AICTE / Evidence review / Document extraction';
      case '/authentication':
        return 'AICTE / Evidence review / Authentication & anomaly review';
      case '/rules':
        return 'AICTE / Policy / Category compliance rules';
      case '/infrastructure':
        return 'AICTE / Evidence review / Infrastructure evidence';
      case '/trustgraph':
        return 'AICTE / Evidence network / TrustGraph relationships';
      case '/claims-history':
        return 'AICTE / Evidence review / Claims history';
      case '/findings':
        return 'AICTE / Evidence review / Evidence-linked findings';
      case '/decisions':
        return 'AICTE / Officer action / Decision workspace';
      case '/audit':
        return 'AICTE / Governance / Audit trail';
      case '/institution':
        return 'AICTE / Institution workspace / Application status';
      case '/passport':
        return 'AICTE / Trust Passport / Institution facts at a glance';
      default:
        return 'AICTE / Review desk / Overview';
    }
  };

  const handleSelectRole = (role) => {
    setUserRole(role);
    setDropdownOpen(false);
    if (role === 'institution' && currentRoute !== '/institution' && currentRoute !== '/passport') {
      navigate('/institution');
    } else if (role === 'officer' && (currentRoute === '/institution' || currentRoute === '/passport')) {
      navigate('/');
    }
  };

  return (
    <header className="h-14 border-b border-[rgba(25,21,78,0.08)] bg-white px-8 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
      {/* Breadcrumb */}
      <div className="font-mono text-[11px] uppercase tracking-wider text-[#5B5E76] select-none font-semibold">
        {getBreadcrumb()}
      </div>

      {/* Right User View Toggle & Avatar */}
      <div className="flex items-center space-x-3 relative">
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-lg border border-[rgba(25,21,78,0.12)] bg-[#FAFBFF] text-[#19154E] text-[12px] font-semibold hover:bg-[#F6F4FF] hover:border-[#8800FF]/30 transition-all shadow-2xs"
          >
            <User className="w-3.5 h-3.5 text-[#5B5E76]" />
            <span>{userRole === 'officer' ? 'Officer view' : 'Institution view'}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#5B5E76]" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-1 w-48 bg-white border border-[rgba(25,21,78,0.1)] rounded-xl shadow-elevation-2 py-1.5 z-50 text-[13px]">
              <div className="px-3 py-1.5 text-[10px] uppercase font-mono tracking-wider text-[#5B5E76] border-b border-gray-100 font-bold">
                Switch Perspective
              </div>
              <button
                onClick={() => handleSelectRole('officer')}
                className="w-full text-left px-3 py-2 flex items-center justify-between hover:bg-[#F6F4FF] text-[#19154E] font-medium"
              >
                <span>Officer view</span>
                {userRole === 'officer' && <Check className="w-3.5 h-3.5 text-[#1F8268]" />}
              </button>
              <button
                onClick={() => handleSelectRole('institution')}
                className="w-full text-left px-3 py-2 flex items-center justify-between hover:bg-[#F6F4FF] text-[#19154E] font-medium"
              >
                <span>Institution view</span>
                {userRole === 'institution' && <Check className="w-3.5 h-3.5 text-[#1F8268]" />}
              </button>
            </div>
          )}
        </div>

        {/* Avatar pill */}
        <div className="w-8 h-8 rounded-full bg-[#EAF8F4] border border-[#7DEDAA] text-[#1F8268] font-heading text-[12px] font-extrabold flex items-center justify-center select-none shadow-2xs">
          {userRole === 'officer' ? 'AO' : 'IV'}
        </div>
      </div>
    </header>
  );
};
