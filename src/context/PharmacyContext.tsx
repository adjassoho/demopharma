import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  ViewType, 
  Product, 
  CartItem, 
  PendingTicket, 
  StockSuggestion, 
  StockReceptionEntry, 
  ExpiryAlertItem, 
  ClientAccount, 
  SupplierItem, 
  StockMovement, 
  Prescription, 
  PharmacySettings 
} from '../types';
import { 
  INITIAL_PRODUCTS, 
  INITIAL_TICKETS, 
  INITIAL_STOCK_SUGGESTIONS, 
  INITIAL_EXPIRY_ALERTS, 
  INITIAL_CLIENTS, 
  INITIAL_SUPPLIERS, 
  INITIAL_STOCK_MOVEMENTS, 
  INITIAL_PRESCRIPTIONS, 
  INITIAL_SETTINGS 
} from '../data/mockData';

interface PharmacyContextType {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Data state
  products: Product[];
  tickets: PendingTicket[];
  activeTicketId: string | null;
  setActiveTicketId: (id: string | null) => void;
  stockSuggestions: StockSuggestion[];
  expiryAlerts: ExpiryAlertItem[];
  clients: ClientAccount[];
  suppliers: SupplierItem[];
  stockMovements: StockMovement[];
  prescriptions: Prescription[];
  settings: PharmacySettings;
  updateSettings: (newSettings: Partial<PharmacySettings>) => void;

  // Active POS Cart state
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantityDemand: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartNetTotal: number;

  // Operations
  validateSuggestion: (suggestionId: string) => void;
  addStockReception: (entry: Omit<StockReceptionEntry, 'id' | 'dateReceived'>) => void;
  completeTicketCashOut: (ticketId: string, amountReceived: number, ifuNumber?: string) => { changeDue: number };
  addClient: (client: Omit<ClientAccount, 'id' | 'code'>) => void;
  addSupplier: (supplier: Omit<SupplierItem, 'id'>) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProductStock: (productId: string, magasinDelta: number, reserveDelta: number, reason: string) => void;
  
  // Modals & Notifications
  activeModal: 'newClient' | 'newSupplier' | 'newProduct' | 'printReceipt' | 'ubipharm' | null;
  setActiveModal: (modal: 'newClient' | 'newSupplier' | 'newProduct' | 'printReceipt' | 'ubipharm' | null) => void;
  modalData: any;
  setModalData: (data: any) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;

  // PWA Offline Status
  isOffline: boolean;
  deferredPrompt: any;
  installPWA: () => void;
}

const PharmacyContext = createContext<PharmacyContextType | undefined>(undefined);

export const PharmacyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  // Persisted state initializers
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('pharmaplus_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [tickets, setTickets] = useState<PendingTicket[]>(() => {
    const saved = localStorage.getItem('pharmaplus_tickets');
    return saved ? JSON.parse(saved) : INITIAL_TICKETS;
  });

  const [activeTicketId, setActiveTicketId] = useState<string | null>('tck1');

  const [stockSuggestions, setStockSuggestions] = useState<StockSuggestion[]>(() => {
    const saved = localStorage.getItem('pharmaplus_suggestions');
    return saved ? JSON.parse(saved) : INITIAL_STOCK_SUGGESTIONS;
  });

  const [expiryAlerts] = useState<ExpiryAlertItem[]>(INITIAL_EXPIRY_ALERTS);

  const [clients, setClients] = useState<ClientAccount[]>(() => {
    const saved = localStorage.getItem('pharmaplus_clients');
    return saved ? JSON.parse(saved) : INITIAL_CLIENTS;
  });

  const [suppliers, setSuppliers] = useState<SupplierItem[]>(() => {
    const saved = localStorage.getItem('pharmaplus_suppliers');
    return saved ? JSON.parse(saved) : INITIAL_SUPPLIERS;
  });

  const [stockMovements, setStockMovements] = useState<StockMovement[]>(INITIAL_STOCK_MOVEMENTS);
  const [prescriptions] = useState<Prescription[]>(INITIAL_PRESCRIPTIONS);

  const [settings, setSettings] = useState<PharmacySettings>(() => {
    const saved = localStorage.getItem('pharmaplus_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  // Active POS cart
  const [cart, setCart] = useState<CartItem[]>([
    {
      product: INITIAL_PRODUCTS[1], // Paracétamol 500mg
      quantityDemand: 2,
      quantityServed: 2,
      priceUnit: 1500,
      discountPercentage: 0,
      total: 3000
    },
    {
      product: INITIAL_PRODUCTS[2], // Amoxicilline 1g
      quantityDemand: 1,
      quantityServed: 1,
      priceUnit: 4200,
      discountPercentage: 0,
      total: 4200
    }
  ]);

  // Modals & Toasts
  const [activeModal, setActiveModal] = useState<'newClient' | 'newSupplier' | 'newProduct' | 'printReceipt' | 'ubipharm' | null>(null);
  const [modalData, setModalData] = useState<any>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // PWA Offline logic
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const handleBeforeInstall = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('pharmaplus_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('pharmaplus_tickets', JSON.stringify(tickets));
  }, [tickets]);

  useEffect(() => {
    localStorage.setItem('pharmaplus_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('pharmaplus_suppliers', JSON.stringify(suppliers));
  }, [suppliers]);

  useEffect(() => {
    localStorage.setItem('pharmaplus_suggestions', JSON.stringify(stockSuggestions));
  }, [stockSuggestions]);

  useEffect(() => {
    localStorage.setItem('pharmaplus_settings', JSON.stringify(settings));
  }, [settings]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const installPWA = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult: any) => {
        if (choiceResult.outcome === 'accepted') {
          showToast('Application PharmaPlus installée sur votre appareil !');
        }
        setDeferredPrompt(null);
      });
    } else {
      showToast('PWA déjà active ou installable via le menu de votre navigateur.');
    }
  };

  // Cart operations
  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                quantityDemand: item.quantityDemand + quantity,
                quantityServed: item.quantityServed + quantity,
                total: (item.quantityDemand + quantity) * item.priceUnit
              }
            : item
        );
      }
      const price = product.priceTTC > 100 ? product.priceTTC : Math.round(product.priceTTC * 655.957);
      return [
        ...prev,
        {
          product,
          quantityDemand: quantity,
          quantityServed: quantity,
          priceUnit: price,
          discountPercentage: 0,
          total: quantity * price
        }
      ];
    });
    showToast(`Produit "${product.name}" ajouté au panier`);
  };

  const updateCartQuantity = (productId: string, quantityDemand: number) => {
    if (quantityDemand <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? {
              ...item,
              quantityDemand,
              quantityServed: quantityDemand,
              total: quantityDemand * item.priceUnit
            }
          : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  const cartNetTotal = cart.reduce((acc, item) => acc + item.total, 0);

  // Business logic methods
  const validateSuggestion = (suggestionId: string) => {
    setStockSuggestions((prev) =>
      prev.map((s) => (s.id === suggestionId ? { ...s, validated: true } : s))
    );
    showToast('Suggestion de réapprovisionnement validée avec succès !');
  };

  const addStockReception = (entry: Omit<StockReceptionEntry, 'id' | 'dateReceived'>) => {
    // Find product matching CIP or name
    const matched = products.find((p) => p.codeCIP === entry.cipCode || p.barcode === entry.cipCode);
    if (matched) {
      updateProductStock(matched.id, entry.quantityReceived, 0, `Réception Lot: ${entry.lotNumber}`);
    }
    showToast(`Saisie Réception enregistrée (Lot: ${entry.lotNumber}, Qte: ${entry.quantityReceived})`);
  };

  const completeTicketCashOut = (ticketId: string, amountReceived: number, ifuNumber?: string) => {
    const ticket = tickets.find((t) => t.id === ticketId);
    if (!ticket) return { changeDue: 0 };

    const total = ticket.totalAmount;
    const changeDue = Math.max(0, amountReceived - total);

    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? { ...t, status: 'completed', ifuNumber: ifuNumber || t.ifuNumber }
          : t
      )
    );

    showToast(`Ticket ${ticket.ticketNumber} encaissement validé ! Monnaie à rendre: ${changeDue.toLocaleString()} FCFA`);
    return { changeDue };
  };

  const addClient = (clientData: Omit<ClientAccount, 'id' | 'code'>) => {
    const newClient: ClientAccount = {
      ...clientData,
      id: 'c_' + Date.now(),
      code: `CLT-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`
    };
    setClients((prev) => [newClient, ...prev]);
    showToast(`Client ${newClient.name} ajouté avec succès !`);
  };

  const addSupplier = (supplierData: Omit<SupplierItem, 'id'>) => {
    const newSupplier: SupplierItem = {
      ...supplierData,
      id: 'sup_' + Date.now()
    };
    setSuppliers((prev) => [newSupplier, ...prev]);
    showToast(`Fournisseur ${newSupplier.name} créé !`);
  };

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProd: Product = {
      ...productData,
      id: 'p_' + Date.now()
    };
    setProducts((prev) => [newProd, ...prev]);
    showToast(`Produit "${newProd.name}" ajouté à l'inventaire !`);
  };

  const updateProductStock = (productId: string, magasinDelta: number, reserveDelta: number, reason: string) => {
    let newStockAfter = 0;
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const newMagasin = Math.max(0, p.stockMagasin + magasinDelta);
          const newReserve = Math.max(0, p.stockReserve + reserveDelta);
          newStockAfter = newMagasin + newReserve;
          return {
            ...p,
            stockMagasin: newMagasin,
            stockReserve: newReserve,
            status: newMagasin + newReserve === 0 ? 'Rupture' : 'Actif'
          };
        }
        return p;
      })
    );

    setStockMovements((prev) => [
      {
        id: 'sm_' + Date.now(),
        date: new Date().toLocaleString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
        type: magasinDelta > 0 || reserveDelta > 0 ? 'Réception' : magasinDelta < 0 ? 'Vente' : 'Correction',
        quantity: magasinDelta !== 0 ? magasinDelta : reserveDelta,
        reason,
        stockAfter: newStockAfter
      },
      ...prev
    ]);
  };

  const updateSettings = (newSettings: Partial<PharmacySettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
    showToast('Paramètres mis à jour !');
  };

  return (
    <PharmacyContext.Provider
      value={{
        activeView,
        setActiveView,
        searchQuery,
        setSearchQuery,
        products,
        tickets,
        activeTicketId,
        setActiveTicketId,
        stockSuggestions,
        expiryAlerts,
        clients,
        suppliers,
        stockMovements,
        prescriptions,
        settings,
        updateSettings,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartNetTotal,
        validateSuggestion,
        addStockReception,
        completeTicketCashOut,
        addClient,
        addSupplier,
        addProduct,
        updateProductStock,
        activeModal,
        setActiveModal,
        modalData,
        setModalData,
        toastMessage,
        showToast,
        isOffline,
        deferredPrompt,
        installPWA
      }}
    >
      {children}
    </PharmacyContext.Provider>
  );
};

export const usePharmacy = () => {
  const context = useContext(PharmacyContext);
  if (!context) {
    throw new Error('usePharmacy must be used within a PharmacyProvider');
  }
  return context;
};
