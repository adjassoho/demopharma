import React, { useState } from 'react';
import { usePharmacy } from '../context/PharmacyContext';

export const SalesPOSView: React.FC = () => {
  const { 
    products, 
    cart, 
    addToCart, 
    updateCartQuantity, 
    removeFromCart, 
    clearCart, 
    cartNetTotal, 
    setActiveModal, 
    setModalData,
    showToast,
    setActiveView
  } = usePharmacy();

  const [localSearch, setLocalSearch] = useState('');
  const [selectedPayment, setSelectedPayment] = useState<'Espèces' | 'Mobile Money' | 'Carte' | 'Compte Tiers'>('Espèces');
  const [selectedClient, setSelectedClient] = useState('Client Comptoir (Ordinaire)');
  const [activeNumpadValue, setActiveNumpadValue] = useState('');
  const [activeCartProductId, setActiveCartProductId] = useState<string | null>(cart[0]?.product.id || null);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(localSearch.toLowerCase()) ||
    p.codeCIP.includes(localSearch) ||
    p.category.toLowerCase().includes(localSearch.toLowerCase())
  );

  const handleNumpadKey = (key: string) => {
    if (key === 'C') {
      setActiveNumpadValue('');
    } else if (key === '⌫') {
      setActiveNumpadValue((prev) => prev.slice(0, -1));
    } else {
      setActiveNumpadValue((prev) => prev + key);
    }
  };

  const handleApplyNumpadQty = () => {
    if (!activeCartProductId || !activeNumpadValue) return;
    const newQty = parseInt(activeNumpadValue, 10);
    if (!isNaN(newQty)) {
      updateCartQuantity(activeCartProductId, newQty);
      showToast(`Quantité mise à jour: ${newQty}`);
      setActiveNumpadValue('');
    }
  };

  const handleValidateSale = () => {
    if (cart.length === 0) {
      showToast('Votre panier est vide');
      return;
    }

    const ticket = {
      ticketNumber: `#TCK-${Math.floor(1000 + Math.random() * 9000)}`,
      registerName: 'Caisse A',
      clientName: selectedClient,
      items: cart,
      totalAmount: cartNetTotal,
      date: new Date().toLocaleString('fr-FR'),
      status: 'completed',
      paymentMethod: selectedPayment
    };

    setModalData(ticket);
    setActiveModal('printReceipt');
    clearCart();
  };

  const handleHoldTicket = () => {
    if (cart.length === 0) return;
    showToast('Ticket mis en attente pour la Caisse A');
    clearCart();
    setActiveView('caisse');
  };

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: CATALOGUE & PRODUCT SEARCH (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="neo-raised p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-600">medication</span>
                <span>Catalogue & Recherche Rapide</span>
              </h3>
              <span className="text-xs font-semibold text-slate-500">{filteredProducts.length} articles</span>
            </div>

            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Scanner CIP ou taper nom du médicament..."
                className="w-full neo-inset px-4 py-2.5 pl-10 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              />
              <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[18px]">
                search
              </span>
            </div>

            {/* Products Quick Grid */}
            <div className="max-h-[580px] overflow-y-auto space-y-2 pr-1">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => addToCart(product)}
                  className="blister-pill p-3 flex items-center justify-between gap-3 hover:border-blue-400 cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <img src={product.imageUrl} alt={product.name} className="w-10 h-10 object-contain group-hover:scale-105 transition-transform" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 leading-tight">{product.name}</h4>
                      <p className="text-[11px] text-slate-500">
                        CIP: {product.codeCIP} • Stock: <span className="font-bold text-slate-700">{product.stockMagasin} Btes</span>
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-data-mono font-extrabold text-xs text-blue-600 block">
                      {(product.priceTTC > 100 ? product.priceTTC : Math.round(product.priceTTC * 655.957)).toLocaleString()} F
                    </span>
                    <button className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full mt-1">
                      + Ajouter
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: TICKET PANIER & TACTILE NUMPAD (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="neo-raised p-5 space-y-5 bg-[#f4f6fa]/90">
            {/* Ticket Header & Client Select */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
              <div>
                <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-600">shopping_cart</span>
                  <span>Panier de Vente Actif</span>
                </h3>
                <p className="text-xs text-slate-500 font-medium">Ticket #TCK-{Math.floor(1000 + Math.random() * 9000)} • Caisse A</p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-600">Client:</span>
                <select
                  value={selectedClient}
                  onChange={(e) => setSelectedClient(e.target.value)}
                  className="neo-inset px-3 py-1.5 text-xs font-semibold text-slate-800 focus:outline-none"
                >
                  <option value="Client Comptoir (Ordinaire)">Client Comptoir</option>
                  <option value="Marie Koné (CLT-2023-089)">Marie Koné</option>
                  <option value="Jean Dupont (CLT-2023-042)">Jean Dupont</option>
                  <option value="Clinique des Anges (Mutuelle)">Clinique des Anges</option>
                </select>
              </div>
            </div>

            {/* Cart Table */}
            <div className="neo-inset p-3 max-h-[260px] overflow-y-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-bold">
                    <th className="pb-2">Article / Médicament</th>
                    <th className="pb-2 text-center">Qté</th>
                    <th className="pb-2 text-right">P.U TTC</th>
                    <th className="pb-2 text-right">Total FCFA</th>
                    <th className="pb-2 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/60">
                  {cart.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-slate-400 font-medium">
                        Panier vide. Cliquez sur un produit dans le catalogue pour l'ajouter.
                      </td>
                    </tr>
                  ) : (
                    cart.map((item) => {
                      const isSelected = activeCartProductId === item.product.id;
                      return (
                        <tr
                          key={item.product.id}
                          onClick={() => setActiveCartProductId(item.product.id)}
                          className={`cursor-pointer transition-colors ${
                            isSelected ? 'bg-blue-50/80 font-semibold' : 'hover:bg-slate-100/50'
                          }`}
                        >
                          <td className="py-2.5">
                            <span className="font-bold text-slate-800 block">{item.product.name}</span>
                            <span className="text-[10px] text-slate-500">{item.product.dosage}</span>
                          </td>

                          {/* Quantity Controls */}
                          <td className="py-2.5 text-center">
                            <div className="inline-flex items-center gap-1.5 neo-inset px-2 py-0.5">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  updateCartQuantity(item.product.id, item.quantityDemand - 1);
                                }}
                                className="w-5 h-5 rounded hover:bg-slate-200 flex items-center justify-center font-bold text-slate-600"
                              >
                                -
                              </button>
                              <span className="font-data-mono font-bold text-slate-800 w-6 text-center">
                                {item.quantityDemand}
                              </span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  updateCartQuantity(item.product.id, item.quantityDemand + 1);
                                }}
                                className="w-5 h-5 rounded hover:bg-slate-200 flex items-center justify-center font-bold text-slate-600"
                              >
                                +
                              </button>
                            </div>
                          </td>

                          <td className="py-2.5 text-right font-data-mono">{item.priceUnit.toLocaleString()} F</td>
                          <td className="py-2.5 text-right font-data-mono font-extrabold text-blue-600">
                            {item.total.toLocaleString()} F
                          </td>
                          <td className="py-2.5 text-center">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                removeFromCart(item.product.id);
                              }}
                              className="text-slate-400 hover:text-red-500 transition-colors"
                            >
                              <span className="material-symbols-outlined text-[18px]">delete</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* NUMPAD & TOTAL DISPLAY */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-2">
              {/* Tactile Numpad (7 Cols) */}
              <div className="md:col-span-7 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">Pointeuse Tactile Quantité</span>
                  <span className="text-[11px] font-data-mono font-bold text-blue-600 bg-blue-100 px-2 py-0.5 rounded">
                    Saisie: {activeNumpadValue || '0'}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map((key) => (
                    <button
                      key={key}
                      onClick={() => handleNumpadKey(key)}
                      className="neo-btn-raised py-3 font-data-mono font-bold text-sm text-slate-800 hover:bg-blue-600 hover:text-white transition-all active:scale-95"
                    >
                      {key}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleApplyNumpadQty}
                  className="w-full neo-btn-raised py-2 text-xs font-bold text-blue-600 hover:bg-blue-600 hover:text-white"
                >
                  Appliquer Quantité à la ligne sélectionnée
                </button>
              </div>

              {/* Net Total & Payment Selector (5 Cols) */}
              <div className="md:col-span-5 space-y-3 flex flex-col justify-between">
                <div className="neo-inset p-4 text-right space-y-1 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">NET À PAYER TTC</span>
                  <h2 className="text-2xl font-extrabold text-blue-700 font-data-mono">
                    {cartNetTotal.toLocaleString()} FCFA
                  </h2>
                  <p className="text-[11px] text-slate-500 font-medium">Articles dans le panier: {cart.length}</p>
                </div>

                {/* Payment method */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Mode de Règlement</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['Espèces', 'Mobile Money', 'Carte', 'Compte Tiers'] as const).map((method) => (
                      <button
                        key={method}
                        onClick={() => setSelectedPayment(method)}
                        className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                          selectedPayment === method
                            ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Final Action Buttons */}
                <div className="space-y-2 pt-2">
                  <button
                    onClick={handleValidateSale}
                    disabled={cart.length === 0}
                    className="w-full neo-btn-raised py-3 bg-emerald-600 text-white font-extrabold text-xs tracking-wider uppercase hover:bg-emerald-700 shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">check_circle</span>
                    <span>Valider & Imprimer Ticket</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={handleHoldTicket}
                      className="neo-btn-raised py-2 text-xs font-bold text-amber-700 hover:bg-amber-100"
                    >
                      Mettre en attente
                    </button>
                    <button
                      onClick={clearCart}
                      className="neo-btn-raised py-2 text-xs font-bold text-slate-500 hover:bg-red-50 hover:text-red-600"
                    >
                      Vider Panier
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
