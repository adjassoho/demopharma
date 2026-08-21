import React, { useState, useEffect } from 'react';
import { usePharmacy } from '../context/PharmacyContext';

export const Header: React.FC = () => {
  const { 
    searchQuery, 
    setSearchQuery, 
    isOffline, 
    installPWA, 
    deferredPrompt, 
    setActiveModal, 
    showToast,
    activeView
  } = usePharmacy();

  const [currentTime, setCurrentTime] = useState(new Date());
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = currentTime.toLocaleDateString('fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });

  const formattedTime = currentTime.toLocaleTimeString('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  const handleSimulateScan = () => {
    setIsScanning(true);
    showToast('Scanner de code-barres actif (Laser 2D)...');
    setTimeout(() => {
      setIsScanning(false);
      setSearchQuery('3400934149624'); // CIP Doliprane
      showToast('Code-barres scanné: 3400934149624 (Doliprane 1000mg)');
    }, 1200);
  };

  const getViewTitle = () => {
    switch (activeView) {
      case 'dashboard': return 'Tableau de bord Général';
      case 'products': return 'Catalogue des Produits & Fiches Article';
      case 'sales': return 'Nouvelle Vente - Point de Vente (POS)';
      case 'caisse': return 'Finalisation & Encaissement Caisse';
      case 'ordonnances': return 'Gestion des Ordonnances Médicales';
      case 'clients': return 'Gestion des Clients & Comptes Tiers';
      case 'suppliers': return 'Fournisseurs & Commandes Grossistes';
      case 'stock': return 'Gestion du Stock & Recommandations';
      case 'reports': return 'Rapports & Statistiques Financières';
      case 'settings': return 'Paramètres & Configuration Système';
      case 'closure': return 'Clôture Journalière & Maintenance PWA';
      default: return 'PharmaPlus';
    }
  };

  return (
    <header className="px-6 py-4 flex items-center justify-between gap-4 bg-[#f4f6fa]/90 backdrop-blur-md sticky top-0 z-20 border-b border-slate-200/50">
      {/* Title & Search Bar */}
      <div className="flex items-center gap-6 flex-1 max-w-2xl">
        <div>
          <h2 className="font-bold text-slate-800 text-lg leading-tight">{getViewTitle()}</h2>
          <p className="text-xs text-slate-500 font-medium hidden md:block">PharmaPlus • Version 2.4 PWA Offline</p>
        </div>

        {/* Global Search Input */}
        <div className="relative flex-1 hidden sm:block">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher médicament, code CIP, lot, client..."
            className="w-full neo-inset px-4 py-2 pl-10 pr-10 text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 border border-transparent transition-all"
          />
          <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[18px]">
            search
          </span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          )}
        </div>
      </div>

      {/* Action Controls & Clock */}
      <div className="flex items-center gap-3">
        {/* Scanner Button */}
        <button
          onClick={handleSimulateScan}
          className={`neo-btn-raised px-3.5 py-2 flex items-center gap-2 text-xs font-semibold text-slate-700 transition-all ${
            isScanning ? 'bg-emerald-500 text-white animate-pulse' : ''
          }`}
          title="Scanner un code-barres / CIP"
        >
          <span className="material-symbols-outlined text-[18px]">barcode_reader</span>
          <span className="hidden lg:inline">{isScanning ? 'Scan en cours...' : 'Scanner CIP'}</span>
        </button>

        {/* PWA Install / Offline Indicator */}
        {isOffline ? (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold shadow-sm border border-amber-200">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
            <span className="material-symbols-outlined text-[16px]">wifi_off</span>
            <span>Hors-Ligne PWA</span>
          </div>
        ) : deferredPrompt ? (
          <button
            onClick={installPWA}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold shadow-md shadow-blue-500/20 hover:brightness-110 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            <span>Installer App</span>
          </button>
        ) : (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold border border-emerald-200 hidden md:flex">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>En ligne (Cache PWA Prêt)</span>
          </div>
        )}

        {/* Date / Time Badge */}
        <div className="neo-inset px-3.5 py-1.5 flex items-center gap-2 text-xs font-semibold text-slate-700">
          <span className="material-symbols-outlined text-slate-400 text-[16px]">schedule</span>
          <span className="capitalize">{formattedDate}</span>
          <span className="font-data-mono text-blue-600 font-bold">{formattedTime}</span>
        </div>

        {/* Print Quick Receipt Modal Trigger */}
        <button
          onClick={() => setActiveModal('printReceipt')}
          className="neo-btn-raised w-9 h-9 rounded-full flex items-center justify-center text-slate-600 hover:text-blue-600 transition-colors"
          title="Impression rapide ticket"
        >
          <span className="material-symbols-outlined text-[20px]">print</span>
        </button>
      </div>
    </header>
  );
};
