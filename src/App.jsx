import React from 'react';
import { useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { Toast } from './components/Toast';

import { OverviewPage } from './pages/OverviewPage';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { NewSubmissionPage } from './pages/NewSubmissionPage';
import { DocumentExtractionPage } from './pages/DocumentExtractionPage';
import { AuthenticationPage } from './pages/AuthenticationPage';
import { CategoryRulesPage } from './pages/CategoryRulesPage';
import { InfrastructurePage } from './pages/InfrastructurePage';
import { TrustGraphPage } from './pages/TrustGraphPage';
import { ClaimsHistoryPage } from './pages/ClaimsHistoryPage';
import { FindingsPage } from './pages/FindingsPage';
import { DecisionsPage } from './pages/DecisionsPage';
import { AuditTrailPage } from './pages/AuditTrailPage';
import { InstitutionWorkspacePage } from './pages/InstitutionWorkspacePage';
import { PassportPage } from './pages/PassportPage';

export const App = () => {
  const { currentRoute } = useApp();

  const renderCurrentPage = () => {
    const route = currentRoute
      ? (currentRoute.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/')
      : '/';

    switch (route) {
      case '/':
      case '/overview':
        return <OverviewPage />;
      case '/applications':
        return <ApplicationsPage />;
      case '/new-submission':
        return <NewSubmissionPage />;
      case '/document-extraction':
        return <DocumentExtractionPage />;
      case '/authentication':
        return <AuthenticationPage />;
      case '/rules':
        return <CategoryRulesPage />;
      case '/infrastructure':
        return <InfrastructurePage />;
      case '/trustgraph':
        return <TrustGraphPage />;
      case '/claims-history':
        return <ClaimsHistoryPage />;
      case '/findings':
        return <FindingsPage />;
      case '/decisions':
        return <DecisionsPage />;
      case '/audit':
        return <AuditTrailPage />;
      case '/institution':
        return <InstitutionWorkspacePage />;
      case '/passport':
        return <PassportPage />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8F9FD] text-[#19154E] font-sans antialiased selection:bg-[#1F8268]/20">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        <main className="flex-1 p-6 md:p-8 max-w-[1400px] w-full mx-auto">
          {renderCurrentPage()}
        </main>
      </div>

      {/* Notification Toast */}
      <Toast />
    </div>
  );
};

export default App;
