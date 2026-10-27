import React from 'react';
import { useApp } from '../context/AppContext';

export const Toast = () => {
  const { toast } = useApp();
  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in shadow-elevation-2 rounded-xl bg-[#19154E] border border-[#2D2875] text-white px-4 py-3 text-[13px] flex items-center space-x-2.5">
      <div className="w-2.5 h-2.5 rounded-full bg-[#7DEDAA] animate-pulse" />
      <span className="font-medium">{toast.message}</span>
    </div>
  );
};
