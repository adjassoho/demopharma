import React, { useState } from 'react';
import { usePharmacy } from '../context/PharmacyContext';

export const StockView: React.FC = () => {
  const { 
    stockSuggestions, 
    validateSuggestion, 
    expiryAlerts, 
    addStockReception, 
    setActiveModal, 
    products,
    showToast 
  } = usePharmacy();

  const [cipCode, setCipCode] = useState('');
  const [quantity, setQuantity] = useState('50');
  const [lotNumber, setLotNumber] = useState('LOT-2023-X1');
  const [expiryDate, setExpiryDate] = useState('2026-11');

  const handleReceptionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cipCode) {
      showToast('Veuillez spécifier le code CIP');
      return;
    }

    addStockReception({
      cipCode,
      quantityReceived: parseInt(quantity, 10) || 50,
      lotNumber,
      expiryDate
    });

    setCipCode('');
  };

  const handleExportCSV = () => {
    showToast('Exportation du fichier Inventaire_Stock.csv en cours...');
  };

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Top Action Bar */}
      <div className="neo-raised p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
            <span className="material-symbols-outlined text-blue-600">analytics</span>
            <span>Moteur de Suggestion & Réapprovisionnement Stock</span>
          </h3>
          <p className="text-xs text-slate-500 font-medium">Calcul automatique basé sur la vitesse de rotation des médicaments</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="neo-btn-raised px-4 py-2 text-xs font-bold text-slate-700 flex items-center gap-1.5 hover:bg-slate-200"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>Exporter CSV</span>
          </button>

          <button
            onClick={() => setActiveModal('ubipharm')}
            className="neo-btn-raised px-4 py-2 bg-blue-600 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-blue-700 shadow-md shadow-blue-500/20 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">cloud_upload</span>
            <span>Importer BL Ubipharm</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* SUGGESTIONS OF REORDERING (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="neo-raised p-6 space-y-4">
            <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-amber-500">auto_mode</span>
              <span>Suggestions de Commande Automatique</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stockSuggestions.map((sug) => (
                <div key={sug.id} className="blister-pill p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-extrabold text-sm font-data-mono">
                        {sug.codeInitials}
                      </div>
                      <div>
                        <h5 className="font-bold text-xs text-slate-800">{sug.productName}</h5>
                        <p className="text-[11px] text-slate-500">
                          Stock Actuel: <span className="font-bold text-red-600">{sug.currentStock} Btes</span> (Seuil: {sug.thresholdUnits})
                        </p>
                      </div>
                    </div>

                    {sug.validated && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        Validée
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                    <span className="text-xs font-semibold text-slate-700">
                      Suggestion: <span className="font-data-mono font-bold text-blue-600">+{sug.suggestedUnits} Unités</span>
                    </span>

                    <button
                      onClick={() => validateSuggestion(sug.id)}
                      disabled={sug.validated}
                      className={`neo-btn-raised px-3.5 py-1.5 text-xs font-bold transition-all ${
                        sug.validated 
                          ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                          : 'text-blue-600 hover:bg-blue-600 hover:text-white'
                      }`}
                    >
                      {sug.validated ? 'Commande Validée' : 'Valider Suggestion'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SAISIE DE RÉCEPTION DE STOCK FORM */}
          <div className="neo-raised p-6 space-y-4">
            <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-emerald-600">add_task</span>
              <span>Saisie Réception de Stock (Lot & Péremption)</span>
            </h4>

            <form onSubmit={handleReceptionSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Code CIP ou Médicament
                </label>
                <select
                  value={cipCode}
                  onChange={(e) => setCipCode(e.target.value)}
                  className="w-full neo-inset px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none"
                >
                  <option value="">-- Sélectionner un médicament --</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.codeCIP}>
                      {p.name} ({p.codeCIP})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Quantité Reçue (Btes)
                </label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full neo-inset px-3.5 py-2.5 text-xs font-data-mono text-slate-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  N° de Lot Fabricant
                </label>
                <input
                  type="text"
                  value={lotNumber}
                  onChange={(e) => setLotNumber(e.target.value)}
                  className="w-full neo-inset px-3.5 py-2.5 text-xs font-data-mono text-slate-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Date de Péremption (Mois / Année)
                </label>
                <input
                  type="month"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  className="w-full neo-inset px-3.5 py-2.5 text-xs font-data-mono text-slate-800 focus:outline-none"
                />
              </div>

              <div className="md:col-span-2 pt-2 flex justify-end">
                <button
                  type="submit"
                  className="neo-btn-raised px-6 py-2.5 bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 shadow-md shadow-emerald-600/20 flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">check</span>
                  <span>Enregistrer l'Entrée en Stock</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* EXPIRY ALERTS SIDEBAR (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="neo-raised p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-red-500">event_busy</span>
                <span>Péremptions Proches</span>
              </h4>
              <span className="text-xs font-bold text-red-600 bg-red-100 px-2.5 py-0.5 rounded-full">
                {expiryAlerts.length} Lots
              </span>
            </div>

            <div className="space-y-3">
              {expiryAlerts.map((alert) => (
                <div key={alert.id} className="neo-inset p-4 space-y-2 border-l-4 border-red-500">
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-xs text-slate-800">{alert.productName}</h5>
                    <span className="text-[10px] font-extrabold text-red-600 bg-red-100 px-2 py-0.5 rounded-full">
                      {alert.statusText}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-data-mono">
                    Lot: <span className="font-bold">{alert.lotNumber}</span> • Quantité: <span className="font-bold">{alert.quantity} Btes</span>
                  </p>
                  <button className="text-[11px] font-bold text-red-600 hover:underline">
                    Placer en Déstockage Promotionnel
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
