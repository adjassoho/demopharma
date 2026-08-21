import React from 'react';
import { usePharmacy } from '../../context/PharmacyContext';

export const PrintReceiptModal: React.FC = () => {
  const { activeModal, setActiveModal, modalData, settings, showToast } = usePharmacy();

  if (activeModal !== 'printReceipt') return null;

  const ticket = modalData || {
    ticketNumber: '#TCK-0089',
    registerName: 'Caisse A',
    clientName: 'Client Comptoir',
    date: new Date().toLocaleString('fr-FR'),
    items: [
      { name: 'Paracétamol 500mg', qty: 2, price: 1500, total: 3000 },
      { name: 'Amoxicilline 1g', qty: 1, price: 4200, total: 4200 }
    ],
    totalAmount: 7200,
    ifuNumber: '1202394857601'
  };

  const handlePrint = () => {
    window.print();
    showToast('Impression envoyée vers l\'imprimante thermique 80mm');
    setActiveModal(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="neo-raised w-full max-w-sm bg-white p-6 shadow-2xl relative border border-slate-200 text-slate-800 font-data-mono">
        {/* Printable Ticket Simulation */}
        <div id="printable-ticket" className="space-y-4 text-xs text-center border-b border-dashed border-slate-300 pb-4">
          <div className="space-y-1">
            <h2 className="font-bold text-base text-slate-900 tracking-wider uppercase">{settings.pharmacyName}</h2>
            <p className="text-[11px] text-slate-600">{settings.address}</p>
            <p className="text-[10px] text-slate-500">Agrément: {settings.agreementNumber}</p>
          </div>

          <div className="border-y border-dashed border-slate-300 py-2 text-left text-[11px] space-y-1">
            <div className="flex justify-between">
              <span>N° Ticket:</span>
              <span className="font-bold">{ticket.ticketNumber}</span>
            </div>
            <div className="flex justify-between">
              <span>Caisse:</span>
              <span>{ticket.registerName}</span>
            </div>
            <div className="flex justify-between">
              <span>Client:</span>
              <span className="font-semibold">{ticket.clientName}</span>
            </div>
            <div className="flex justify-between">
              <span>Date:</span>
              <span>{ticket.date}</span>
            </div>
            {ticket.ifuNumber && (
              <div className="flex justify-between text-blue-600 font-bold">
                <span>IFU Normalisé:</span>
                <span>{ticket.ifuNumber}</span>
              </div>
            )}
          </div>

          {/* Items table */}
          <table className="w-full text-left text-[11px]">
            <thead>
              <tr className="border-b border-slate-300 font-bold">
                <th className="py-1">Désignation</th>
                <th className="py-1 text-center">Qté</th>
                <th className="py-1 text-right">P.U</th>
                <th className="py-1 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ticket.items.map((item: any, idx: number) => (
                <tr key={idx}>
                  <td className="py-1.5 font-sans truncate max-w-[120px]">{item.product?.name || item.name}</td>
                  <td className="py-1.5 text-center">{item.quantityServed || item.qty}</td>
                  <td className="py-1.5 text-right">{(item.priceUnit || item.price).toLocaleString()}</td>
                  <td className="py-1.5 text-right font-bold">{(item.total).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="border-t border-slate-300 pt-2 text-right space-y-1">
            <div className="flex justify-between text-sm font-bold text-slate-900">
              <span>NET À PAYER TTC:</span>
              <span className="text-blue-600">{ticket.totalAmount?.toLocaleString()} FCFA</span>
            </div>
            <p className="text-[10px] text-slate-500 text-center pt-2">
              *** MERCI DE VOTRE CONFIANCE & BONNE GUÉRISON ***
            </p>
          </div>
        </div>

        {/* Modal Buttons */}
        <div className="pt-4 flex items-center justify-between gap-3">
          <button
            onClick={() => setActiveModal(null)}
            className="px-3 py-1.5 text-xs font-sans font-semibold text-slate-600 hover:text-slate-800"
          >
            Fermer
          </button>
          <button
            onClick={handlePrint}
            className="neo-btn-raised px-4 py-2 bg-blue-600 text-white font-sans font-bold text-xs flex items-center gap-1.5 hover:bg-blue-700 shadow-md shadow-blue-500/20"
          >
            <span className="material-symbols-outlined text-[16px]">print</span>
            <span>Imprimer Ticket</span>
          </button>
        </div>
      </div>
    </div>
  );
};
