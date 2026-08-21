import React, { useState } from 'react';
import { usePharmacy } from '../context/PharmacyContext';
import { Product } from '../types';

export const ProductsView: React.FC = () => {
  const { products, stockMovements, setActiveModal, updateProductStock } = usePharmacy();
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);
  const [filterQuery, setFilterQuery] = useState('');

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
    p.codeCIP.includes(filterQuery) ||
    p.category.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: PRODUCT LIST (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="neo-raised p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-800 text-base">Catalogue des Médicaments</h3>
                <p className="text-xs text-slate-500">{filteredProducts.length} références répertoriées</p>
              </div>

              <button
                onClick={() => setActiveModal('newProduct')}
                className="neo-btn-raised px-3 py-1.5 bg-blue-600 text-white font-bold text-xs hover:bg-blue-700"
              >
                + Nouveau
              </button>
            </div>

            <div className="relative">
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder="Rechercher par CIP ou nom..."
                className="w-full neo-inset px-3.5 py-2 pl-9 text-xs text-slate-800 focus:outline-none"
              />
              <span className="material-symbols-outlined absolute left-2.5 top-2.5 text-slate-400 text-[16px]">
                search
              </span>
            </div>

            <div className="space-y-2 max-h-[620px] overflow-y-auto pr-1">
              {filteredProducts.map((prod) => {
                const isSelected = selectedProduct.id === prod.id;
                return (
                  <div
                    key={prod.id}
                    onClick={() => setSelectedProduct(prod)}
                    className={`blister-pill p-3 flex items-center justify-between gap-3 cursor-pointer transition-all ${
                      isSelected ? 'border-2 border-blue-500 bg-blue-50/50 shadow-md' : 'hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img src={prod.imageUrl} alt={prod.name} className="w-10 h-10 object-contain" />
                      <div>
                        <h4 className="text-xs font-bold text-slate-800">{prod.name}</h4>
                        <span className="text-[11px] text-slate-500">CIP: {prod.codeCIP}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-data-mono font-bold text-xs text-blue-600 block">
                        {(prod.priceTTC > 100 ? prod.priceTTC : Math.round(prod.priceTTC * 655.957)).toLocaleString()} F
                      </span>
                      <span className="text-[10px] font-semibold text-slate-600">
                        Stock: {prod.stockMagasin + prod.stockReserve} Btes
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: FICHE ARTICLE DETAILED VIEW (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="neo-raised p-6 space-y-6">
            {/* Header Product Info */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div className="flex items-center gap-4">
                <img
                  src={selectedProduct.imageUrl}
                  alt={selectedProduct.name}
                  className="w-16 h-16 object-contain neo-inset p-2 bg-white"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-extrabold text-slate-900">{selectedProduct.name}</h2>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      {selectedProduct.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium">
                    Famille: <span className="font-bold text-slate-700">{selectedProduct.category}</span> • Forme: {selectedProduct.form}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold text-slate-500 uppercase block">Code CIP / Barcode</span>
                <span className="text-base font-extrabold font-data-mono text-blue-600">{selectedProduct.codeCIP}</span>
              </div>
            </div>

            {/* Pricing & Stock Bento Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="neo-inset p-3.5 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-500">Prix Achat HT</span>
                <span className="text-sm font-extrabold font-data-mono text-slate-800 block">
                  {selectedProduct.priceHT} €
                </span>
                <span className="text-[10px] text-slate-400">TVA {selectedProduct.vatRate}%</span>
              </div>

              <div className="neo-inset p-3.5 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-500">Prix Vente TTC</span>
                <span className="text-sm font-extrabold font-data-mono text-blue-600 block">
                  {(selectedProduct.priceTTC > 100 ? selectedProduct.priceTTC : Math.round(selectedProduct.priceTTC * 655.957)).toLocaleString()} FCFA
                </span>
                <span className="text-[10px] text-emerald-600 font-bold">Marge 30.9%</span>
              </div>

              <div className="neo-inset p-3.5 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-500">Stock Magasin</span>
                <span className="text-sm font-extrabold font-data-mono text-slate-800 block">
                  {selectedProduct.stockMagasin} Btes
                </span>
                <span className="text-[10px] text-slate-500">{selectedProduct.locationMagasin}</span>
              </div>

              <div className="neo-inset p-3.5 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-500">Stock Réserve</span>
                <span className="text-sm font-extrabold font-data-mono text-slate-800 block">
                  {selectedProduct.stockReserve} Btes
                </span>
                <span className="text-[10px] text-slate-500">{selectedProduct.locationReserve}</span>
              </div>
            </div>

            {/* Quick Stock Adjustment Actions */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-100/80 border border-slate-200">
              <span className="text-xs font-bold text-slate-700">Ajustement Rapide Réassort Rayon:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateProductStock(selectedProduct.id, 10, -10, 'Transfert Réserve -> Rayon')}
                  className="neo-btn-raised px-3 py-1.5 text-xs font-bold text-blue-600 hover:bg-blue-600 hover:text-white"
                >
                  Transfert Réserve (+10 Rayon)
                </button>
                <button
                  onClick={() => updateProductStock(selectedProduct.id, -1, 0, 'Ajustement Perte / Casse')}
                  className="neo-btn-raised px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-600 hover:text-white"
                >
                  Ajuster Casse (-1)
                </button>
              </div>
            </div>

            {/* Stock Movement History Table */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Historique des Mouvements de Stock</h4>
              <div className="neo-inset p-2">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 font-bold">
                      <th className="p-2">Date & Heure</th>
                      <th className="p-2">Type</th>
                      <th className="p-2 text-right">Mouvement</th>
                      <th className="p-2">Motif / Origine</th>
                      <th className="p-2 text-right">Stock Final</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/60">
                    {stockMovements.map((mov) => (
                      <tr key={mov.id}>
                        <td className="p-2 font-data-mono text-slate-600">{mov.date}</td>
                        <td className="p-2 font-bold text-slate-800">{mov.type}</td>
                        <td className={`p-2 text-right font-data-mono font-bold ${
                          mov.quantity > 0 ? 'text-emerald-600' : 'text-red-600'
                        }`}>
                          {mov.quantity > 0 ? `+${mov.quantity}` : mov.quantity}
                        </td>
                        <td className="p-2 text-slate-600">{mov.reason}</td>
                        <td className="p-2 text-right font-data-mono font-bold text-slate-800">{mov.stockAfter} Btes</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
