import React from 'react';
import { usePharmacy } from '../context/PharmacyContext';

export const PrescriptionsView: React.FC = () => {
  const { prescriptions, setActiveView, showToast } = usePharmacy();

  const handleProcessRx = (rxNum: string) => {
    showToast(`Ordonnance ${rxNum} chargée dans le POS Caisse`);
    setActiveView('sales');
  };

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      <div className="neo-raised p-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
              <span className="material-symbols-outlined text-indigo-600">description</span>
              <span>Gestion des Ordonnances Médicales (Rx)</span>
            </h3>
            <p className="text-xs text-slate-500 font-medium">Contrôle de la délivrance et suivi des prescriptions médicales</p>
          </div>
        </div>

        <div className="space-y-3">
          {prescriptions.map((rx) => (
            <div key={rx.id} className="blister-pill p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xl shrink-0">
                  Rx
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-extrabold text-slate-800 text-sm font-data-mono">{rx.prescriptionNumber}</h4>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        rx.status === 'attente'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {rx.status === 'attente' ? 'En Attente' : 'Délivrée'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 font-semibold mt-0.5">
                    Patient: {rx.patientName} • Prescripteur: {rx.doctorName}
                  </p>
                  <p className="text-[11px] text-slate-400 font-medium">
                    {rx.date} • {rx.itemsCount} Médicament(s) prescrit(s)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0 border-slate-200">
                <span className="font-data-mono font-extrabold text-sm text-blue-600">
                  {rx.totalAmount.toLocaleString()} FCFA
                </span>

                <button
                  onClick={() => handleProcessRx(rx.prescriptionNumber)}
                  className="neo-btn-raised px-4 py-2 bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 shadow-md shadow-blue-500/20"
                >
                  {rx.status === 'attente' ? 'Délivrer en Caisse' : 'Voir Détails'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
