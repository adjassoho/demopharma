import React, { useState } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';

export const UbipharmImportModal: React.FC = () => {
  const { activeModal, setActiveModal, showToast } = usePharmacy();
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  if (activeModal !== 'ubipharm') return null;

  const handleSimulateImport = () => {
    setIsUploading(true);
    setProgress(10);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          showToast('Import Fichier Ubipharm réussi ! 42 articles mis à jour.');
          setActiveModal(null);
          return 100;
        }
        return prev + 25;
      });
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="neo-raised w-full max-w-md bg-[#f4f6fa] p-6 shadow-2xl relative border border-white">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-blue-600">cloud_upload</span>
            <h3 className="font-bold text-slate-800 text-base">Importation Fichier Ubipharm / Laborex</h3>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="text-slate-400 hover:text-slate-600"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <p className="text-xs text-slate-600">
            Sélectionnez votre fichier de bon de livraison électronique (.CSV, .TXT ou .EDI) fourni par votre grossiste répartiteur.
          </p>

          <div 
            onClick={handleSimulateImport}
            className="border-2 border-dashed border-blue-300 rounded-2xl p-6 text-center bg-blue-50/50 hover:bg-blue-100/50 transition-all cursor-pointer group"
          >
            <span className="material-symbols-outlined text-4xl text-blue-500 group-hover:scale-110 transition-transform">
              upload_file
            </span>
            <p className="text-xs font-bold text-slate-800 mt-2">Glissez votre fichier de BL ici</p>
            <p className="text-[11px] text-slate-500">ou cliquez pour parcourir les dossiers</p>
          </div>

          {isUploading && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Lecture et intégration du stock...</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-600 h-full transition-all duration-300" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}

          <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-200">
            <button
              onClick={() => setActiveModal(null)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
            >
              Fermer
            </button>
            <button
              onClick={handleSimulateImport}
              disabled={isUploading}
              className="neo-btn-raised px-5 py-2 bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 shadow-md shadow-blue-500/20"
            >
              {isUploading ? 'Analyse...' : 'Lancer Import Test'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
