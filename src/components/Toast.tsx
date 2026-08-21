import React from 'react';
import { usePharmacy } from '../context/PharmacyContext';

export const Toast: React.FC = () => {
  const { toastMessage } = usePharmacy();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-slate-700/50 backdrop-blur-md animate-bounce">
      <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shrink-0">
        <span className="material-symbols-outlined text-[18px]">info</span>
      </div>
      <p className="text-xs font-semibold text-slate-100">{toastMessage}</p>
    </div>
  );
};
