import React from 'react';
import { usePharmacy } from '../context/PharmacyContext';

export const SuppliersView: React.FC = () => {
  const { suppliers, setActiveModal, showToast } = usePharmacy();

  const handleCreateOrder = (supplierName: string) => {
    showToast(`Bon de commande généré pour le fournisseur ${supplierName}`);
  };

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      <div className="neo-raised p-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-800 text-base">Fournisseurs Grossistes & Laboratoires</h3>
            <p className="text-xs text-slate-500">Gestion des commandes récurrentes et suivi des encours fournisseurs</p>
          </div>

          <button
            onClick={() => setActiveModal('newSupplier')}
            className="neo-btn-raised px-4 py-2 bg-blue-600 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-blue-700 shadow-md shadow-blue-500/20 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">add_business</span>
            <span>Nouveau Fournisseur</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {suppliers.map((sup) => (
            <div key={sup.id} className="blister-pill p-5 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white">
                    <span className="material-symbols-outlined">{sup.iconName}</span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-600 bg-slate-200 px-2 py-0.5 rounded">
                    {sup.type}
                  </span>
                </div>

                <div>
                  <h4 className="font-extrabold text-slate-800 text-sm">{sup.name}</h4>
                  <p className="text-xs text-slate-500 font-medium">Contact: {sup.contactPerson}</p>
                </div>

                <div className="neo-inset p-3 space-y-1 text-xs font-medium text-slate-700">
                  <div className="flex justify-between">
                    <span>Délai de Livraison:</span>
                    <span className="font-bold text-blue-600">{sup.averageDeliveryHours}h</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Téléphone:</span>
                    <span className="font-data-mono">{sup.phone || 'Non renseigné'}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Solde Compte</span>
                  <span className="font-data-mono font-bold text-xs text-slate-800">
                    {sup.currentBalance.toLocaleString()} €
                  </span>
                </div>

                <button
                  onClick={() => handleCreateOrder(sup.name)}
                  className="neo-btn-raised px-3 py-1.5 text-xs font-bold text-blue-600 hover:bg-blue-600 hover:text-white"
                >
                  Passer Commande
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
