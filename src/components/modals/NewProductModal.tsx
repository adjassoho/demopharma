import React, { useState } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';

export const NewProductModal: React.FC = () => {
  const { activeModal, setActiveModal, addProduct } = usePharmacy();

  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('500mg');
  const [form, setForm] = useState('Comprimés');
  const [category, setCategory] = useState('Antalgiques');
  const [codeCIP, setCodeCIP] = useState('');
  const [priceTTC, setPriceTTC] = useState('1500');
  const [stockMagasin, setStockMagasin] = useState('50');
  const [stockReserve, setStockReserve] = useState('150');
  const [alertThreshold, setAlertThreshold] = useState('20');

  if (activeModal !== 'newProduct') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const price = parseFloat(priceTTC) || 1500;
    const cip = codeCIP || `34009${Math.floor(10000000 + Math.random() * 90000000)}`;

    addProduct({
      name,
      dosage,
      form,
      category,
      codeCIP: cip,
      barcode: cip,
      priceHT: Math.round((price / 1.021) * 100) / 100,
      priceTTC: price,
      vatRate: 2.1,
      stockMagasin: parseInt(stockMagasin, 10) || 50,
      stockReserve: parseInt(stockReserve, 10) || 150,
      alertThreshold: parseInt(alertThreshold, 10) || 20,
      status: 'Actif',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBINqvu0uL6VQsOUOHHjH5xTTtmkxpW45IfHifJLT_hhKn7wb11Nwh7MtBpoixvpd6l4AGMh5tJyUmQ6bpO8zBIEnM0-FueWyBiuBxSe7vGX8Dai3OyntY1YVJsFfnpIc-1os6Y12AhOESxGm7R5G0gFGqTlTSqAR_PBfdjtJcB32GTAmlUvTCJLMrVBNiHdkn9M8THhOH5xqw7LTp8CFuvaxJxd44x3-7rsThU7OsFrP6sEYCIt68BJ18cUpILzQweIHgFKsY8vOU',
      locationMagasin: 'Rayon A1, Étagère 1',
      locationReserve: 'Zone A, Bac 1'
    });

    setName('');
    setCodeCIP('');
    setActiveModal(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="neo-raised w-full max-w-lg bg-[#f4f6fa] p-6 shadow-2xl relative border border-white max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-blue-600">add_box</span>
            <h3 className="font-bold text-slate-800 text-base">Nouveau Produit Pharmaceutique</h3>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="text-slate-400 hover:text-slate-600 text-lg"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nom Commercial du Médicament *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Paracétamol Biogaran"
                className="w-full neo-inset px-3.5 py-2 text-xs text-slate-800 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Dosage
              </label>
              <input
                type="text"
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                placeholder="Ex: 1000mg, 500mg/5ml"
                className="w-full neo-inset px-3.5 py-2 text-xs text-slate-800 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Forme Galénique
              </label>
              <select
                value={form}
                onChange={(e) => setForm(e.target.value)}
                className="w-full neo-inset px-3 py-2 text-xs text-slate-800 focus:outline-none"
              >
                <option value="Comprimés">Comprimés</option>
                <option value="Gélules">Gélules</option>
                <option value="Effervescent">Effervescent</option>
                <option value="Sirop / Buvable">Sirop / Buvable</option>
                <option value="Injectable">Injectable</option>
                <option value="Pommade / Crème">Pommade / Crème</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Famille / Catégorie
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full neo-inset px-3 py-2 text-xs text-slate-800 focus:outline-none"
              >
                <option value="Antalgiques">Antalgiques</option>
                <option value="Antibiotiques">Antibiotiques</option>
                <option value="Vitamines">Vitamines</option>
                <option value="Anti-inflammatoires">Anti-inflammatoires</option>
                <option value="Gastrologie">Gastrologie</option>
                <option value="Cardiologie">Cardiologie</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Code CIP / Barcode 13 chiffres
              </label>
              <input
                type="text"
                value={codeCIP}
                onChange={(e) => setCodeCIP(e.target.value)}
                placeholder="Ex: 3400934149624"
                className="w-full neo-inset px-3.5 py-2 text-xs font-data-mono text-slate-800 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Prix Vente TTC (FCFA)
              </label>
              <input
                type="number"
                required
                value={priceTTC}
                onChange={(e) => setPriceTTC(e.target.value)}
                placeholder="1500"
                className="w-full neo-inset px-3.5 py-2 text-xs font-data-mono font-bold text-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Stock Magasin (Rayon)
              </label>
              <input
                type="number"
                value={stockMagasin}
                onChange={(e) => setStockMagasin(e.target.value)}
                placeholder="50"
                className="w-full neo-inset px-3.5 py-2 text-xs font-data-mono text-slate-800 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Stock Réserve (Entrepôt)
              </label>
              <input
                type="number"
                value={stockReserve}
                onChange={(e) => setStockReserve(e.target.value)}
                placeholder="150"
                className="w-full neo-inset px-3.5 py-2 text-xs font-data-mono text-slate-800 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Seuil d'Alerte Réassort
              </label>
              <input
                type="number"
                value={alertThreshold}
                onChange={(e) => setAlertThreshold(e.target.value)}
                placeholder="20"
                className="w-full neo-inset px-3.5 py-2 text-xs font-data-mono text-slate-800 focus:outline-none"
              />
            </div>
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
              Ajouter au Stock
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
