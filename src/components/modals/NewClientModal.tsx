import React, { useState } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';

export const NewClientModal: React.FC = () => {
  const { activeModal, setActiveModal, addClient } = usePharmacy();

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [isOrganization, setIsOrganization] = useState(false);
  const [initialBalance, setInitialBalance] = useState('0');

  if (activeModal !== 'newClient') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addClient({
      name,
      contact: contact || 'Non spécifié',
      lastPurchaseDate: 'Aujourd\'hui',
      balance: parseFloat(initialBalance) || 0,
      status: 'À jour',
      isOrganization
    });

    setName('');
    setContact('');
    setIsOrganization(false);
    setInitialBalance('0');
    setActiveModal(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="neo-raised w-full max-w-md bg-[#f4f6fa] p-6 shadow-2xl relative border border-white">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-blue-600">person_add</span>
            <h3 className="font-bold text-slate-800 text-base">Nouveau Client / Compte Tiers</h3>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="text-slate-400 hover:text-slate-600 text-lg"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Nom du Client / Raison Sociale
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Mme Lawson Nicole ou Clinique Notre Dame"
              className="w-full neo-inset px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Contact / Téléphone
            </label>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Ex: 01 23 45 67 89"
              className="w-full neo-inset px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            />
          </div>

          <div className="flex items-center gap-3 py-1">
            <input
              type="checkbox"
              id="isOrg"
              checked={isOrganization}
              onChange={(e) => setIsOrganization(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
            />
            <label htmlFor="isOrg" className="text-xs font-medium text-slate-700 select-none">
              Organisation / Clinique / Mutuelle (Compte Entreprise)
            </label>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Solde Initial / Solde Débiteur (FCFA)
            </label>
            <input
              type="number"
              value={initialBalance}
              onChange={(e) => setInitialBalance(e.target.value)}
              placeholder="0"
              className="w-full neo-inset px-3.5 py-2.5 text-xs text-slate-800 font-data-mono focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            />
          </div>

          <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="neo-btn-raised px-5 py-2 bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 shadow-md shadow-blue-500/20"
            >
              Enregistrer Client
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
