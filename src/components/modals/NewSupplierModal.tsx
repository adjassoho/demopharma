import React, { useState } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';

export const NewSupplierModal: React.FC = () => {
  const { activeModal, setActiveModal, addSupplier } = usePharmacy();

  const [name, setName] = useState('');
  const [type, setType] = useState('Grossiste Répartiteur');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [deliveryHours, setDeliveryHours] = useState('24');

  if (activeModal !== 'newSupplier') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addSupplier({
      name,
      type,
      contactPerson: contactPerson || 'Service Commercial',
      phone,
      email,
      iconName: type.includes('Grossiste') ? 'medication_liquid' : 'science',
      averageDeliveryHours: parseInt(deliveryHours, 10) || 24,
      currentBalance: 0
    });

    setName('');
    setContactPerson('');
    setPhone('');
    setEmail('');
    setActiveModal(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="neo-raised w-full max-w-md bg-[#f4f6fa] p-6 shadow-2xl relative border border-white">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-blue-600">inventory_2</span>
            <h3 className="font-bold text-slate-800 text-base">Nouveau Fournisseur</h3>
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
              Raison Sociale / Laboratoire
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: UBIPHARM Benin / LABOREX"
              className="w-full neo-inset px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Type de Fournisseur
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full neo-inset px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            >
              <option value="Grossiste Répartiteur">Grossiste Répartiteur</option>
              <option value="Lab. Pharmaceutique">Lab. Pharmaceutique</option>
              <option value="Lab. Génériques">Lab. Génériques</option>
              <option value="Matériel Médical">Matériel Médical</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Contact
              </label>
              <input
                type="text"
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                placeholder="Ex: Dr. Martin"
                className="w-full neo-inset px-3.5 py-2 text-xs text-slate-800 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Délai Livraison (h)
              </label>
              <input
                type="number"
                value={deliveryHours}
                onChange={(e) => setDeliveryHours(e.target.value)}
                placeholder="24"
                className="w-full neo-inset px-3.5 py-2 text-xs text-slate-800 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Téléphone
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Ex: 01 45 67 89 00"
              className="w-full neo-inset px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none"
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
              Créer Fournisseur
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
