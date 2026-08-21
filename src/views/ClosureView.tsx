import React, { useState } from 'react';
import { usePharmacy } from '../context/PharmacyContext';

export const ClosureView: React.FC = () => {
  const { showToast, setActiveView } = usePharmacy();
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  const handleStartClosure = () => {
    setIsProcessing(true);
    setProgress(10);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          setIsDone(true);
          showToast('Clôture journalière réussie ! Les données ont été sécurisées.');
          return 100;
        }
        return prev + 20;
      });
    }, 400);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <div className="neo-raised p-8 text-center space-y-6 bg-white border border-slate-200">
        {/* Power Button Icon */}
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-red-600 to-rose-500 flex items-center justify-center text-white shadow-xl shadow-red-500/30">
          <span className="material-symbols-outlined text-4xl font-bold">power_settings_new</span>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-slate-900">Clôture Journalière & Maintenance PWA</h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Cette procédure génère le Z de caisse final, archive les transactions de la journée et compresse la base de données PWA.
          </p>
        </div>

        {/* Warning Callout */}
        <div className="neo-inset p-4 bg-amber-50 border border-amber-200 text-left flex items-start gap-3">
          <span className="material-symbols-outlined text-amber-600 shrink-0">warning</span>
          <p className="text-xs text-amber-800 font-medium">
            <strong>Attention :</strong> Assurez-vous que tous les tickets en attente dans les Caisses A et B ont été réglés ou annulés avant de lancer la clôture.
          </p>
        </div>

        {/* Progress bar during processing */}
        {isProcessing && (
          <div className="space-y-2 text-left">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Traitement de la Clôture & Sauvegarde PWA...</span>
              <span className="font-data-mono">{progress}%</span>
            </div>
            <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden">
              <div 
                className="bg-red-600 h-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Success message */}
        {isDone && (
          <div className="p-4 rounded-2xl bg-emerald-100 text-emerald-800 font-bold text-xs">
            ✓ Clôture enregistrée avec succès à {new Date().toLocaleTimeString('fr-FR')}. Vous pouvez quitter l'application en toute sécurité.
          </div>
        )}

        {/* Action button */}
        <div className="pt-4 flex justify-center gap-4">
          <button
            onClick={() => setActiveView('dashboard')}
            className="px-5 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-800"
          >
            Retour au Tableau de Bord
          </button>

          <button
            onClick={handleStartClosure}
            disabled={isProcessing}
            className="neo-btn-raised px-6 py-3 bg-red-600 text-white font-extrabold text-xs tracking-wider uppercase hover:bg-red-700 shadow-xl shadow-red-600/30 flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">lock</span>
            <span>{isProcessing ? 'Clôture en cours...' : 'Exécuter Clôture Journalière'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
