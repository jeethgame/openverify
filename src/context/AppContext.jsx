import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_APPLICATIONS,
  INITIAL_EXTRACTIONS,
  INITIAL_CLAIMS_HISTORY,
  INITIAL_CHECKLIST_STATUS,
  INITIAL_INFRA_PHOTOS,
  INITIAL_INFRA_CHECKLIST
} from '../data/mockData';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  // Navigation
  const [currentRoute, setCurrentRoute] = useState(() => {
    return window.location.pathname || '/';
  });

  // User role view toggle: 'officer' | 'institution'
  const [userRole, setUserRole] = useState('officer');

  // Applications
  const [applications, setApplications] = useState(() => {
    try {
      const saved = localStorage.getItem('tg_applications');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0 && !parsed[0].name.includes('Nila')) {
          return parsed;
        }
      }
    } catch (_) {}
    return INITIAL_APPLICATIONS;
  });

  const [activeAppId, setActiveAppId] = useState('TG-2401');

  // Active Application object
  const activeApp = applications.find(a => a.id === activeAppId) || applications[0];

  // OCR values
  const [ocrValues, setOcrValues] = useState(() => {
    try {
      const saved = localStorage.getItem('tg_ocr_values');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed.institutionName?.includes('Nila')) return parsed;
      }
    } catch (_) {}
    return INITIAL_EXTRACTIONS;
  });

  // Claims history latest year values
  const [claimsValues, setClaimsValues] = useState(() => {
    try {
      const saved = localStorage.getItem('tg_claims_values');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.intake !== "480") return parsed;
      }
    } catch (_) {}
    return INITIAL_CLAIMS_HISTORY;
  });

  // Category evidence checklist
  const [categoryChecklist, setCategoryChecklist] = useState(() => {
    const saved = localStorage.getItem('tg_category_checklist');
    return saved ? JSON.parse(saved) : INITIAL_CHECKLIST_STATUS;
  });

  // Infrastructure photos
  const [infraPhotos, setInfraPhotos] = useState(() => {
    const saved = localStorage.getItem('tg_infra_photos');
    return saved ? JSON.parse(saved) : INITIAL_INFRA_PHOTOS;
  });

  const [infraChecklist, setInfraChecklist] = useState(() => {
    const saved = localStorage.getItem('tg_infra_checklist');
    return saved ? JSON.parse(saved) : INITIAL_INFRA_CHECKLIST;
  });

  const [infraObservation, setInfraObservation] = useState(() => {
    return localStorage.getItem('tg_infra_observation') || '';
  });

  // Findings officer assessment notes
  const [findingNotes, setFindingNotes] = useState(() => {
    const saved = localStorage.getItem('tg_finding_notes');
    return saved ? JSON.parse(saved) : {
      lead1: '',
      lead2: '',
      lead3: '',
      lead4: ''
    };
  });

  // Institution response
  const [institutionResponseText, setInstitutionResponseText] = useState(() => {
    return localStorage.getItem('tg_institution_response') || '';
  });

  const [institutionAttachedFile, setInstitutionAttachedFile] = useState(() => {
    return localStorage.getItem('tg_institution_file') || null;
  });

  // Local Audit Logs
  const [auditLogs, setAuditLogs] = useState(() => {
    const saved = localStorage.getItem('tg_audit_logs');
    return saved ? JSON.parse(saved) : [];
  });

  // Toast Notification
  const [toast, setToast] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('tg_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('tg_ocr_values', JSON.stringify(ocrValues));
  }, [ocrValues]);

  useEffect(() => {
    localStorage.setItem('tg_claims_values', JSON.stringify(claimsValues));
  }, [claimsValues]);

  useEffect(() => {
    localStorage.setItem('tg_category_checklist', JSON.stringify(categoryChecklist));
  }, [categoryChecklist]);

  useEffect(() => {
    localStorage.setItem('tg_infra_photos', JSON.stringify(infraPhotos));
  }, [infraPhotos]);

  useEffect(() => {
    localStorage.setItem('tg_infra_checklist', JSON.stringify(infraChecklist));
  }, [infraChecklist]);

  useEffect(() => {
    localStorage.setItem('tg_infra_observation', infraObservation);
  }, [infraObservation]);

  useEffect(() => {
    localStorage.setItem('tg_finding_notes', JSON.stringify(findingNotes));
  }, [findingNotes]);

  useEffect(() => {
    localStorage.setItem('tg_institution_response', institutionResponseText);
  }, [institutionResponseText]);

  useEffect(() => {
    if (institutionAttachedFile) {
      localStorage.setItem('tg_institution_file', institutionAttachedFile);
    } else {
      localStorage.removeItem('tg_institution_file');
    }
  }, [institutionAttachedFile]);

  useEffect(() => {
    localStorage.setItem('tg_audit_logs', JSON.stringify(auditLogs));
  }, [auditLogs]);

  // Navigate helper
  const navigate = (route) => {
    setCurrentRoute(route);
    window.history.pushState({}, '', route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Add an audit event
  const addAuditEvent = (action, details) => {
    const newEntry = {
      id: 'EVT-' + Date.now().toString().slice(-6),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      action,
      details,
      officer: 'Authorized Officer (AO)',
      appId: activeAppId,
      institution: activeApp.name
    };
    setAuditLogs(prev => [newEntry, ...prev]);
  };

  // Record an officer decision
  const recordDecision = (type, rationale) => {
    if (!rationale.trim()) {
      showToast('Please enter a decision rationale.', 'error');
      return false;
    }

    const decisionText = type === 'accept' 
      ? 'Approved / Accepted' 
      : type === 'request' 
      ? 'Evidence requested' 
      : 'Rejected';

    const stateMap = {
      accept: 'Accepted',
      request: 'More evidence requested',
      reject: 'Rejected'
    };

    setApplications(prev => prev.map(app => {
      if (app.id === activeAppId) {
        return {
          ...app,
          hasDecided: true,
          finalDecision: decisionText,
          reviewState: stateMap[type],
          decisionRationale: rationale
        };
      }
      return app;
    }));

    addAuditEvent(`Officer decision: ${decisionText}`, rationale);
    showToast(`Decision recorded for ${activeApp.name}: ${decisionText}`, 'success');
    return true;
  };

  return (
    <AppContext.Provider
      value={{
        currentRoute,
        navigate,
        userRole,
        setUserRole,
        applications,
        setApplications,
        activeAppId,
        setActiveAppId,
        activeApp,
        ocrValues,
        setOcrValues,
        claimsValues,
        setClaimsValues,
        categoryChecklist,
        setCategoryChecklist,
        infraPhotos,
        setInfraPhotos,
        infraChecklist,
        setInfraChecklist,
        infraObservation,
        setInfraObservation,
        findingNotes,
        setFindingNotes,
        institutionResponseText,
        setInstitutionResponseText,
        institutionAttachedFile,
        setInstitutionAttachedFile,
        auditLogs,
        addAuditEvent,
        recordDecision,
        toast,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
