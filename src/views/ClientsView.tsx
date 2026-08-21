import React, { useState } from 'react';
import { usePharmacy } from '../context/PharmacyContext';

export const ClientsView: React.FC = () => {
  const { clients, setActiveModal, showToast } = usePharmacy();
  const [filterQuery, setFilterQuery] = useState('');

  const filteredClients = clients.filter(
    (c) =>
      c.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(filterQuery.toLowerCase()) ||
      c.contact.includes(filterQuery)
  );

  const totalOutstanding = clients.reduce((acc, c) => acc + c.balance, 0);

  const handleSendReminder = (clientName: string, phone: string) => {
    showToast(`Relance SMS/WhatsApp envoyée à ${clientName} (${phone})`);
  };

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Bento Stats Header */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="neo-raised p-5 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase text-slate-500 block">Total En-cours Clients</span>
            <h3 className="text-2xl font-extrabold text-blue-600 font-data-mono">
              {totalOutstanding.toLocaleString()} FCFA
            </h3>
          </div>
          <span className="material-symbols-outlined text-3xl text-blue-500">account_balance_wallet</span>
        </div>

        <div className="neo-raised p-5 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase text-slate-500 block">Clients & Comptes Actifs</span>
            <h3 className="text-2xl font-extrabold text-slate-800 font-data-mono">{clients.length} Comptes</h3>
          </div>
          <span className="material-symbols-outlined text-3xl text-indigo-500">group</span>
        </div>

        <div className="neo-raised p-5 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase text-slate-500 block">Échéances en Retard</span>
            <h3 className="text-2xl font-extrabold text-red-600 font-data-mono">
              {clients.filter((c) => c.status === 'Retard').length} Client(s)
            </h3>
          </div>
          <span className="material-symbols-outlined text-3xl text-red-500">warning</span>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="neo-raised p-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-800 text-base">Comptes Clients & Mutuelles Tiers-Payant</h3>
            <p className="text-xs text-slate-500 font-medium">Suivi des découverts accordés et relevés de compte</p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder="Filtrer client, code, téléphone..."
                className="w-full neo-inset px-3.5 py-2 pl-9 text-xs font-medium text-slate-800 focus:outline-none"
              />
              <span className="material-symbols-outlined absolute left-2.5 top-2.5 text-slate-400 text-[16px]">
                search
              </span>
            </div>

            <button
              onClick={() => setActiveModal('newClient')}
              className="neo-btn-raised px-4 py-2 bg-blue-600 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-blue-700 shadow-md shadow-blue-500/20 cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]">person_add</span>
              <span>Nouveau Client</span>
            </button>
          </div>
        </div>

        {/* Client Table */}
        <div className="neo-inset p-2 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-bold">
                <th className="p-3">Code Client</th>
                <th className="p-3">Nom & Prénom / Mutuelle</th>
                <th className="p-3">Contact</th>
                <th className="p-3">Dernier Achat</th>
                <th className="p-3 text-right">Solde En-cours</th>
                <th className="p-3 text-center">Statut</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60">
              {filteredClients.map((client) => (
                <tr key={client.id} className="hover:bg-slate-100/50 transition-colors">
                  <td className="p-3 font-data-mono font-bold text-blue-600">{client.code}</td>
                  <td className="p-3">
                    <span className="font-bold text-slate-800 block">{client.name}</span>
                    {client.isOrganization && (
                      <span className="text-[10px] text-indigo-600 bg-indigo-50 font-bold px-1.5 py-0.5 rounded">
                        Compte Entreprise
                      </span>
                    )}
                  </td>
                  <td className="p-3 text-slate-600 font-data-mono">{client.contact}</td>
                  <td className="p-3 text-slate-500">{client.lastPurchaseDate}</td>
                  <td className="p-3 text-right font-data-mono font-extrabold text-slate-900">
                    {client.balance.toLocaleString()} FCFA
                  </td>
                  <td className="p-3 text-center">
                    <span
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                        client.status === 'Retard'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {client.status}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleSendReminder(client.name, client.contact)}
                        className="neo-btn-raised px-2.5 py-1 text-[10px] font-bold text-blue-600 hover:bg-blue-600 hover:text-white"
                        title="Envoyer un rappel par SMS"
                      >
                        Relancer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
