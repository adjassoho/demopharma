import React, { useState } from 'react';
import { usePharmacy } from '../context/PharmacyContext';

export const CaisseFinalizationView: React.FC = () => {
  const { 
    tickets, 
    activeTicketId, 
    setActiveTicketId, 
    completeTicketCashOut, 
    setActiveModal, 
    setModalData,
    showToast 
  } = usePharmacy();

  const [amountReceived, setAmountReceived] = useState<string>('20000');
  const [ifuNumber, setIfuNumber] = useState<string>('1202394857601');

  const pendingTickets = tickets.filter((t) => t.status === 'pending');
  const activeTicket = tickets.find((t) => t.id === activeTicketId) || pendingTickets[0];

  const totalAmount = activeTicket?.totalAmount || 0;
  const numReceived = parseFloat(amountReceived) || 0;
  const changeDue = Math.max(0, numReceived - totalAmount);

  const handleQuickBill = (amount: number) => {
    setAmountReceived(amount.toString());
  };

  const handleProcessCashOut = () => {
    if (!activeTicket) return;

    if (numReceived < totalAmount) {
      showToast('Le montant reçu est inférieur au net à payer');
      return;
    }

    completeTicketCashOut(activeTicket.id, numReceived, ifuNumber);
    setModalData({
      ...activeTicket,
      amountReceived: numReceived,
      changeDue,
      ifuNumber
    });
    setActiveModal('printReceipt');
  };

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: PENDING TICKETS LIST (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="neo-raised p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
                <span className="material-symbols-outlined text-amber-500">receipt_long</span>
                <span>Tickets en Attente Caisse</span>
              </h3>
              <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                {pendingTickets.length} En cours
              </span>
            </div>

            <div className="space-y-3 max-h-[620px] overflow-y-auto pr-1">
              {pendingTickets.length === 0 ? (
                <div className="p-8 text-center text-slate-400 font-medium neo-inset">
                  Aucun ticket en attente d'encaissement.
                </div>
              ) : (
                pendingTickets.map((tck) => {
                  const isActive = activeTicket?.id === tck.id;
                  return (
                    <div
                      key={tck.id}
                      onClick={() => setActiveTicketId(tck.id)}
                      className={`blister-pill p-4 flex flex-col gap-2 cursor-pointer transition-all ${
                        isActive ? 'border-2 border-blue-500 bg-blue-50/50 shadow-md' : 'hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-data-mono font-extrabold text-xs text-blue-700">{tck.ticketNumber}</span>
                        <span className="text-[10px] font-bold text-slate-500 bg-slate-200/80 px-2 py-0.5 rounded">
                          {tck.registerName}
                        </span>
                      </div>

                      <h4 className="text-xs font-bold text-slate-800 truncate">{tck.clientName}</h4>

                      <div className="flex items-center justify-between pt-1 border-t border-slate-200/60">
                        <span className="text-[11px] text-slate-500">{tck.itemsCount} article(s)</span>
                        <span className="font-data-mono font-extrabold text-sm text-slate-900">
                          {tck.totalAmount.toLocaleString()} FCFA
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: CASH OUT CALCULATOR & MONNAIE (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="neo-raised p-6 space-y-6">
            {activeTicket ? (
              <>
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
                      <span className="material-symbols-outlined text-blue-600">payments</span>
                      <span>Encaissement Ticket {activeTicket.ticketNumber}</span>
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">{activeTicket.clientName} • {activeTicket.date}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-slate-500 uppercase block">NET À ENCAISSER</span>
                    <span className="text-2xl font-extrabold text-blue-600 font-data-mono">
                      {totalAmount.toLocaleString()} FCFA
                    </span>
                  </div>
                </div>

                {/* Ticket items detail breakdown */}
                <div className="neo-inset p-4 space-y-2">
                  <h4 className="text-xs font-bold text-slate-700 uppercase">Détail des Articles</h4>
                  <div className="space-y-1.5">
                    {activeTicket.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-xs font-medium text-slate-700">
                        <span>{item.quantityServed}x {item.product.name}</span>
                        <span className="font-data-mono font-bold">{item.total.toLocaleString()} FCFA</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CALCULATOR & MONNAIE DISPLAY */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left: Input Montant Reçu & Quick Bills */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Montant Reçu du Client (FCFA)
                      </label>
                      <input
                        type="number"
                        value={amountReceived}
                        onChange={(e) => setAmountReceived(e.target.value)}
                        className="w-full neo-inset p-3 text-xl font-extrabold text-slate-900 font-data-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    {/* Quick Bill Buttons */}
                    <div>
                      <span className="text-[11px] font-bold text-slate-500 uppercase block mb-1.5">
                        Billettes Rapides (FCFA)
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {[5000, 10000, 20000, 50000].map((bill) => (
                          <button
                            key={bill}
                            onClick={() => handleQuickBill(bill)}
                            className="neo-btn-raised py-2 text-xs font-data-mono font-bold text-slate-800 hover:bg-blue-600 hover:text-white transition-all"
                          >
                            + {bill.toLocaleString()} F
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* IFU Tax Normalization Field */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        N° IFU Facture Normalisée (DGI)
                      </label>
                      <input
                        type="text"
                        value={ifuNumber}
                        onChange={(e) => setIfuNumber(e.target.value)}
                        placeholder="Ex: 1202394857601"
                        className="w-full neo-inset px-3.5 py-2 text-xs font-data-mono text-slate-800 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Right: Monnaie à Rendre Box & Action */}
                  <div className="flex flex-col justify-between space-y-4">
                    <div className="neo-inset p-6 bg-emerald-50 border border-emerald-200 text-center space-y-2">
                      <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
                        MONNAIE À RENDRE AU CLIENT
                      </span>
                      <h2 className="text-3xl font-extrabold text-emerald-600 font-data-mono">
                        {changeDue.toLocaleString()} FCFA
                      </h2>
                      {numReceived < totalAmount && (
                        <p className="text-xs font-bold text-red-600 animate-pulse">
                          Insuffisant ! Il manque {(totalAmount - numReceived).toLocaleString()} FCFA
                        </p>
                      )}
                    </div>

                    <button
                      onClick={handleProcessCashOut}
                      disabled={numReceived < totalAmount}
                      className="w-full neo-btn-raised py-4 bg-emerald-600 text-white font-extrabold text-sm tracking-wider uppercase hover:bg-emerald-700 shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-2xl">receipt</span>
                      <span>Valider Encaissement & Imprimer Facture</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="p-12 text-center text-slate-400 font-medium">
                Sélectionnez un ticket dans la liste de gauche pour procéder à l'encaissement.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
