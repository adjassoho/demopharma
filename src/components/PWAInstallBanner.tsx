import React from 'react';
import { usePharmacy } from '../context/PharmacyContext';

export const PWAInstallBanner: React.FC = () => {
  const { isOffline, installPWA, deferredPrompt } = usePharmacy();

  if (!isOffline && !deferredPrompt) return null;

  return (
    <div className="mx-6 mt-4 p-4 rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-blue-500/30">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-400/30 flex items-center justify-center text-blue-400 shrink-0">
          <span className="material-symbols-outlined text-2xl">
            {isOffline ? 'wifi_off' : 'install_mobile'}
          </span>
        </div>
        <div>
          <h4 className="font-bold text-sm text-white">
            {isOffline ? 'Mode Hors-Ligne PharmaPlus Actif' : 'Installer l\'Application PharmaPlus PWA'}
          </h4>
          <p className="text-xs text-blue-200/80">
            {isOffline 
              ? 'Toutes vos ventes, consultations de stock et encaissements restent 100% opérationnels sans internet.'
              : 'Accédez instantanément depuis votre écran d\'accueil avec prise en charge du scanner et impression hors-ligne.'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
        {deferredPrompt && (
          <button
            onClick={installPWA}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/40 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            <span>Installer maintenant</span>
          </button>
        )}
      </div>
    </div>
  );
};
