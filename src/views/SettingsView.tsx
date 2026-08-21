import React from 'react';
import { usePharmacy } from '../context/PharmacyContext';

export const SettingsView: React.FC = () => {
  const { settings, updateSettings, showToast, isOffline, installPWA, deferredPrompt } = usePharmacy();

  const handleClearCache = () => {
    if ('caches' in window) {
      caches.keys().then((names) => {
        names.forEach((name) => caches.delete(name));
      });
    }
    showToast('Cache PWA réinitialisé avec succès');
  };

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      <div className="neo-raised p-6 space-y-6">
        <div>
          <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
            <span className="material-symbols-outlined text-blue-600">settings</span>
            <span>Configuration Officine & Paramètres PWA</span>
          </h3>
          <p className="text-xs text-slate-500 font-medium">Personnalisez les entêtes de tickets, les polices et le fonctionnement hors-ligne</p>
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pharmacy Info */}
          <div className="neo-inset p-5 space-y-4">
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Informations Officine & Entête Ticket</h4>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Nom de la Pharmacie</label>
              <input
                type="text"
                value={settings.pharmacyName}
                onChange={(e) => updateSettings({ pharmacyName: e.target.value })}
                className="w-full neo-inset px-3.5 py-2 text-xs font-bold text-slate-800 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">N° Agrément Ministère Santé</label>
              <input
                type="text"
                value={settings.agreementNumber}
                onChange={(e) => updateSettings({ agreementNumber: e.target.value })}
                className="w-full neo-inset px-3.5 py-2 text-xs font-data-mono text-slate-800 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Adresse Officine</label>
              <textarea
                rows={2}
                value={settings.address}
                onChange={(e) => updateSettings({ address: e.target.value })}
                className="w-full neo-inset p-3 text-xs text-slate-800 focus:outline-none resize-none"
              />
            </div>
          </div>

          {/* Ticket Printing & Font Size Slider */}
          <div className="neo-inset p-5 space-y-4">
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Format d'Impression & Ticket Thermique</h4>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Format Imprimante</label>
              <select
                value={settings.printFormat}
                onChange={(e) => updateSettings({ printFormat: e.target.value as any })}
                className="w-full neo-inset px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none"
              >
                <option value="Thermique 80mm">Thermique 80mm (Recommandé POS)</option>
                <option value="Thermique 58mm">Thermique Compacte 58mm</option>
                <option value="A4 Laser">Format A4 / Facture Laser</option>
              </select>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-slate-700">Taille de la police du ticket</label>
                <span className="text-xs font-data-mono font-bold text-blue-600">{settings.ticketFontSize}px</span>
              </div>
              <input
                type="range"
                min="9"
                max="16"
                value={settings.ticketFontSize}
                onChange={(e) => updateSettings({ ticketFontSize: parseInt(e.target.value, 10) })}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div className="pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.requirePasswordForDiscount}
                  onChange={(e) => updateSettings({ requirePasswordForDiscount: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-xs font-semibold text-slate-700">Exiger mot de passe pour appliquer remise %</span>
              </label>
            </div>
          </div>
        </div>

        {/* PWA Maintenance & Service Worker Status */}
        <div className="neo-inset p-5 space-y-4 bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-blue-400 text-3xl">system_update_alt</span>
              <div>
                <h4 className="font-extrabold text-sm text-white">Statut du Service Worker & Cache PWA</h4>
                <p className="text-xs text-slate-300">
                  {isOffline ? 'Mode Hors-Ligne actif. Données synchronisées localement.' : 'Connecté au serveur. Cache à jour.'}
                </p>
              </div>
            </div>

            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
              isOffline ? 'bg-amber-500 text-white' : 'bg-emerald-500 text-white'
            }`}>
              {isOffline ? 'HORS-LIGNE' : 'SERVICE WORKER ACTIF'}
            </span>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-700">
            <button
              onClick={handleClearCache}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all"
            >
              Vider le Cache Local
            </button>

            {deferredPrompt && (
              <button
                onClick={installPWA}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/40"
              >
                Re-Installer l'Application PWA
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
