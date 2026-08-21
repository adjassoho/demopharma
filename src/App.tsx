import React from 'react';
import { PharmacyProvider, usePharmacy } from './context/PharmacyContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { PWAInstallBanner } from './components/PWAInstallBanner';
import { Toast } from './components/Toast';

// Modals
import { NewClientModal } from './components/modals/NewClientModal';
import { NewSupplierModal } from './components/modals/NewSupplierModal';
import { NewProductModal } from './components/modals/NewProductModal';
import { PrintReceiptModal } from './components/modals/PrintReceiptModal';
import { UbipharmImportModal } from './components/modals/UbipharmImportModal';

// Views
import { DashboardView } from './views/DashboardView';
import { ProductsView } from './views/ProductsView';
import { SalesPOSView } from './views/SalesPOSView';
import { CaisseFinalizationView } from './views/CaisseFinalizationView';
import { StockView } from './views/StockView';
import { ClientsView } from './views/ClientsView';
import { SuppliersView } from './views/SuppliersView';
import { ReportsView } from './views/ReportsView';
import { SettingsView } from './views/SettingsView';
import { ClosureView } from './views/ClosureView';
import { PrescriptionsView } from './views/PrescriptionsView';

const AppContent: React.FC = () => {
  const { activeView } = usePharmacy();

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'products':
        return <ProductsView />;
      case 'sales':
        return <SalesPOSView />;
      case 'caisse':
        return <CaisseFinalizationView />;
      case 'ordonnances':
        return <PrescriptionsView />;
      case 'clients':
        return <ClientsView />;
      case 'suppliers':
        return <SuppliersView />;
      case 'stock':
        return <StockView />;
      case 'reports':
        return <ReportsView />;
      case 'settings':
        return <SettingsView />;
      case 'closure':
        return <ClosureView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f4f6fa] text-slate-800">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <PWAInstallBanner />
        
        <main className="flex-1 pb-12">
          {renderActiveView()}
        </main>
      </div>

      {/* Global Modals */}
      <NewClientModal />
      <NewSupplierModal />
      <NewProductModal />
      <PrintReceiptModal />
      <UbipharmImportModal />

      {/* Global Toast */}
      <Toast />
    </div>
  );
};

export function App() {
  return (
    <PharmacyProvider>
      <AppContent />
    </PharmacyProvider>
  );
}

export default App;
