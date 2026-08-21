export type ViewType = 
  | 'dashboard' 
  | 'products' 
  | 'sales' 
  | 'caisse' 
  | 'ordonnances' 
  | 'clients' 
  | 'suppliers' 
  | 'stock' 
  | 'reports' 
  | 'settings' 
  | 'closure';

export interface Product {
  id: string;
  codeCIP: string;
  barcode: string;
  name: string;
  dosage: string;
  form: string; // e.g. 'Comprimés', 'Gélules', 'Effervescent'
  category: string; // e.g. 'Antalgiques', 'Antibiotiques', 'Vitamines'
  priceHT: number;
  priceTTC: number;
  vatRate: number; // e.g. 2.1
  stockMagasin: number;
  stockReserve: number;
  alertThreshold: number;
  status: 'Actif' | 'Inactif' | 'Rupture';
  imageUrl: string;
  locationMagasin: string;
  locationReserve: string;
}

export interface CartItem {
  product: Product;
  quantityDemand: number;
  quantityServed: number;
  priceUnit: number;
  discountPercentage: number;
  total: number;
}

export interface PendingTicket {
  id: string;
  ticketNumber: string;
  registerName: 'Caisse A' | 'Caisse B';
  clientName: string;
  itemsCount: number;
  items: CartItem[];
  totalAmount: number;
  date: string;
  status: 'pending' | 'completed';
  ifuNumber?: string;
}

export interface StockSuggestion {
  id: string;
  codeInitials: string;
  productName: string;
  currentStock: number;
  thresholdUnits: number;
  suggestedUnits: number;
  validated: boolean;
}

export interface StockReceptionEntry {
  id: string;
  cipCode: string;
  quantityReceived: number;
  lotNumber: string;
  expiryDate: string; // e.g. '2026-11'
  dateReceived: string;
}

export interface ExpiryAlertItem {
  id: string;
  productName: string;
  lotNumber: string;
  monthsRemaining: number;
  quantity: number;
  statusText: string;
  isUrgent: boolean;
}

export interface ClientAccount {
  id: string;
  code: string;
  name: string;
  contact: string;
  lastPurchaseDate: string;
  balance: number;
  status: 'Retard' | 'À jour';
  isOrganization?: boolean;
}

export interface SupplierItem {
  id: string;
  name: string;
  type: string; // e.g. 'Lab. Pharmaceutique', 'Grossiste Répartiteur'
  contactPerson: string;
  phone?: string;
  email?: string;
  iconName: string;
  averageDeliveryHours: number;
  currentBalance: number;
}

export interface StockMovement {
  id: string;
  date: string;
  type: 'Vente' | 'Réception' | 'Correction';
  quantity: number;
  reason: string;
  stockAfter: number;
}

export interface Prescription {
  id: string;
  prescriptionNumber: string;
  patientName: string;
  doctorName: string;
  date: string;
  itemsCount: number;
  status: 'attente' | 'traitee' | 'annulee';
  totalAmount: number;
}

export interface PharmacySettings {
  pharmacyName: string;
  agreementNumber: string;
  address: string;
  ticketFontSize: number;
  printFormat: 'Thermique 80mm' | 'Thermique 58mm' | 'A4 Laser';
  autoBackupDaily: boolean;
  autoBackupTime: string;
  sessionTimeoutMinutes: number;
  requirePasswordForDiscount: boolean;
}
