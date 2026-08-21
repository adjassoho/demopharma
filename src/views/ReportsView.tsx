import React from 'react';
import { usePharmacy } from '../context/PharmacyContext';

export const ReportsView: React.FC = () => {
  const { showToast } = usePharmacy();

  const handleExportReport = (type: string) => {
    showToast(`Génération du Rapport ${type} au format PDF / Excel...`);
  };

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* KPI Header */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="neo-raised p-5 space-y-2">
          <span className="text-[11px] font-bold uppercase text-slate-500">Chiffre d'Affaires Mois</span>
          <h3 className="text-2xl font-extrabold text-blue-600 font-data-mono">28 450 000 FCFA</h3>
          <span className="text-[11px] font-bold text-emerald-600">+14.2% vs Mois Précédent</span>
        </div>

        <div className="neo-raised p-5 space-y-2">
          <span className="text-[11px] font-bold uppercase text-slate-500">Nombre de Ventes Total</span>
          <h3 className="text-2xl font-extrabold text-slate-800 font-data-mono">3 420 Tickets</h3>
          <span className="text-[11px] font-medium text-slate-500">Panier Moyen: 8 318 FCFA</span>
        </div>

        <div className="neo-raised p-5 space-y-2">
          <span className="text-[11px] font-bold uppercase text-slate-500">Marge Commerciale Brute</span>
          <h3 className="text-2xl font-extrabold text-emerald-600 font-data-mono">31.4%</h3>
          <span className="text-[11px] font-medium text-slate-500">8 933 300 FCFA de Marge</span>
        </div>

        <div className="neo-raised p-5 space-y-2">
          <span className="text-[11px] font-bold uppercase text-slate-500">TVA Collectée (DGI)</span>
          <h3 className="text-2xl font-extrabold text-indigo-600 font-data-mono">597 450 FCFA</h3>
          <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full w-fit">
            IFU Déclaré
          </span>
        </div>
      </div>

      {/* Main Report Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category breakdown */}
        <div className="neo-raised p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 text-base">Ventes par Famille de Médicaments</h3>
            <button
              onClick={() => handleExportReport('Familles')}
              className="neo-btn-raised px-3 py-1.5 text-xs font-bold text-blue-600"
            >
              Export PDF
            </button>
          </div>

          <div className="space-y-3">
            {[
              { category: 'Antalgiques & Anti-pyrétiques', percentage: 38, amount: '10 811 000 F', color: 'bg-blue-600' },
              { category: 'Antibiotiques & Anti-infectieux', percentage: 26, amount: '7 397 000 F', color: 'bg-indigo-600' },
              { category: 'Vitamines & Compléments', percentage: 18, amount: '5 121 000 F', color: 'bg-emerald-600' },
              { category: 'Anti-inflammatoires', percentage: 12, amount: '3 414 000 F', color: 'bg-amber-600' },
              { category: 'Gastrologie & Autre', percentage: 6, amount: '1 707 000 F', color: 'bg-slate-600' }
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>{item.category}</span>
                  <span className="font-data-mono">{item.amount} ({item.percentage}%)</span>
                </div>
                <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                  <div className={`${item.color} h-full rounded-full`} style={{ width: `${item.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Export Actions & Daily Closing Summary */}
        <div className="neo-raised p-6 space-y-4">
          <h3 className="font-bold text-slate-800 text-base">Rapports Financiers & Exports Comptables</h3>
          <p className="text-xs text-slate-500">
            Téléchargez les journaux de caisse, récapitulatifs DGI IFU et états de stock certifiés.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => handleExportReport('Journal Caisse')}
              className="blister-pill p-4 text-left space-y-2 hover:border-blue-400 cursor-pointer"
            >
              <span className="material-symbols-outlined text-blue-600 text-2xl">point_of_sale</span>
              <h4 className="font-bold text-xs text-slate-800">Journal de Caisse Mensuel</h4>
              <p className="text-[11px] text-slate-500">Détail des règlements Espèces, MoMo et Carte</p>
            </button>

            <button
              onClick={() => handleExportReport('TVA & IFU')}
              className="blister-pill p-4 text-left space-y-2 hover:border-emerald-400 cursor-pointer"
            >
              <span className="material-symbols-outlined text-emerald-600 text-2xl">receipt_long</span>
              <h4 className="font-bold text-xs text-slate-800">Déclaration TVA / IFU DGI</h4>
              <p className="text-[11px] text-slate-500">État normalisé des factures acquittées</p>
            </button>

            <button
              onClick={() => handleExportReport('Inventaire Valorisé')}
              className="blister-pill p-4 text-left space-y-2 hover:border-amber-400 cursor-pointer"
            >
              <span className="material-symbols-outlined text-amber-600 text-2xl">inventory</span>
              <h4 className="font-bold text-xs text-slate-800">Inventaire Valorisé PAMP</h4>
              <p className="text-[11px] text-slate-500">Valorisation du stock au Prix Moyen Pondéré</p>
            </button>

            <button
              onClick={() => handleExportReport('Balance Clients')}
              className="blister-pill p-4 text-left space-y-2 hover:border-indigo-400 cursor-pointer"
            >
              <span className="material-symbols-outlined text-indigo-600 text-2xl">account_balance</span>
              <h4 className="font-bold text-xs text-slate-800">Balance Âgée Clients</h4>
              <p className="text-[11px] text-slate-500">État des créances mutuelles et particuliers</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
