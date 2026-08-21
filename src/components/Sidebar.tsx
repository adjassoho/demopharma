import React from 'react';
import { usePharmacy } from '../context/PharmacyContext';
import { ViewType } from '../types';

interface NavItem {
  id: ViewType;
  label: string;
  icon: string;
  badge?: string;
  badgeColor?: string;
}

export const Sidebar: React.FC = () => {
  const { activeView, setActiveView, tickets, expiryAlerts, stockSuggestions } = usePharmacy();

  const pendingTicketsCount = tickets.filter((t) => t.status === 'pending').length;
  const urgentAlertsCount = expiryAlerts.filter((a) => a.isUrgent).length;
  const unvalidatedSuggestionsCount = stockSuggestions.filter((s) => !s.validated).length;

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Tableau de bord', icon: 'space_dashboard' },
    { id: 'products', label: 'Produits & Fiche', icon: 'medication' },
    { id: 'sales', label: 'Nouvelle Vente', icon: 'point_of_sale' },
    { 
      id: 'caisse', 
      label: 'Finalisation Caisse', 
      icon: 'payments',
      badge: pendingTicketsCount > 0 ? `${pendingTicketsCount}` : undefined,
      badgeColor: 'bg-amber-500 text-white'
    },
    { id: 'ordonnances', label: 'Ordonnances', icon: 'description', badge: 'Rx' },
    { id: 'clients', label: 'Clients en compte', icon: 'group' },
    { id: 'suppliers', label: 'Fournisseurs', icon: 'inventory_2' },
    { 
      id: 'stock', 
      label: 'Stock & Suggestion', 
      icon: 'analytics',
      badge: unvalidatedSuggestionsCount > 0 ? `${unvalidatedSuggestionsCount}` : undefined,
      badgeColor: 'bg-blue-600 text-white'
    },
    { id: 'reports', label: 'Rapports', icon: 'bar_chart' },
    { id: 'settings', label: 'Paramètres', icon: 'settings' },
    { id: 'closure', label: 'Clôture System', icon: 'power_settings_new', badgeColor: 'bg-red-500 text-white' }
  ];

  return (
    <aside className="w-64 min-h-screen neo-sidebar flex flex-col justify-between p-4 sticky top-0 z-30 select-none shrink-0">
      <div className="space-y-6">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <span className="material-symbols-outlined text-2xl font-bold">medical_services</span>
          </div>
          <div>
            <h1 className="font-bold text-slate-800 text-lg leading-tight tracking-tight">Pharma<span className="text-blue-600">Plus</span></h1>
            <p className="text-[11px] font-medium text-slate-500 tracking-wider uppercase">Gestion PWA & POS</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'sidebar-active text-blue-600 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`material-symbols-outlined text-[20px] transition-transform duration-200 group-hover:scale-110 ${
                      isActive ? 'filled text-blue-600' : 'text-slate-400'
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${item.badgeColor || 'bg-blue-100 text-blue-700'}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Profile Card */}
      <div className="pt-4 border-t border-slate-200/60 mt-4">
        <div className="neo-raised p-3 flex items-center gap-3 bg-[#f4f6fa]/80 backdrop-blur-sm">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsV_IDDgqhMjb8F_cnJfCrCbfxpcQ1IBNXqo8tgDFL9KmoaFeZaTEC7SlLDctEXUODMKN5kgbcao7SDnfi0pf6hygQ2QVgI3sCpA9hjHtee1JjMfnKpDvqBDg5oApGFKUoKYRqE--X6sXQKHu8ygRBUdDiS0Qw2biL97MzKmo2x65KOD6Eo4Wy-hHnrry8yf7jy9Dkpnoj5yU_2VS3z6H51hJyHX1MSV3CpvWV_oAj8nxyYxJWF5aqeTlgZVH56cjPkO0V0tFn4Bo"
            alt="Silvère ADJASSOHO"
            className="w-10 h-10 rounded-xl object-cover ring-2 ring-blue-500/30 shadow-sm"
          />
          <div className="overflow-hidden">
            <h4 className="text-xs font-bold text-slate-800 truncate">Silvère ADJASSOHO</h4>
            <p className="text-[11px] text-slate-500 truncate">Pharmacie Titulaire</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
