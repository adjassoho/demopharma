import { 
  Product, 
  PendingTicket, 
  StockSuggestion, 
  ExpiryAlertItem, 
  ClientAccount, 
  SupplierItem, 
  StockMovement, 
  Prescription,
  PharmacySettings 
} from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    codeCIP: '3400934149624',
    barcode: '3400934149624',
    name: 'Doliprane 1000mg',
    dosage: '1000mg',
    form: 'Comprimés',
    category: 'Antalgiques',
    priceHT: 1.45,
    priceTTC: 2.10,
    vatRate: 2.1,
    stockMagasin: 142,
    stockReserve: 500,
    alertThreshold: 100,
    status: 'Actif',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCo02-GvbJz6GTEKkOMTVK8zeAlcNYzdEee-bCKQdTF1QL96Ffu98fhKDCzbnrtMz7QODiWGqiEySVI_8xDM6PbQ833V_efJzKhgxQU65hEmz1tcl94nmgRi-SxA7SB-DUO2zVQle-O935wCV0RIM8PVsSn2rnEqvuYT1eZmRjMxP9Xym7YGDwrHZTpImTGNcE-6Y_ur4P3X83R6K8CnJFUXWMkMxMj0aapV4GjzpEHep0__M4UwwfnGvQ4TuV5zWBt8Au-fgvAFY',
    locationMagasin: 'Rayon A2, Étagère 3',
    locationReserve: 'Zone Froide, Bac 14'
  },
  {
    id: 'p2',
    codeCIP: '3400931234567',
    barcode: '3400931234567',
    name: 'Paracétamol 500mg',
    dosage: '500mg',
    form: 'Comprimés',
    category: 'Antalgiques',
    priceHT: 1.10,
    priceTTC: 1500, // FCFA price or EUR depending on display
    vatRate: 2.1,
    stockMagasin: 85,
    stockReserve: 300,
    alertThreshold: 50,
    status: 'Actif',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBINqvu0uL6VQsOUOHHjH5xTTtmkxpW45IfHifJLT_hhKn7wb11Nwh7MtBpoixvpd6l4AGMh5tJyUmQ6bpO8zBIEnM0-FueWyBiuBxSe7vGX8Dai3OyntY1YVJsFfnpIc-1os6Y12AhOESxGm7R5G0gFGqTlTSqAR_PBfdjtJcB32GTAmlUvTCJLMrVBNiHdkn9M8THhOH5xqw7LTp8CFuvaxJxd44x3-7rsThU7OsFrP6sEYCIt68BJ18cUpILzQweIHgFKsY8vOU',
    locationMagasin: 'Rayon A1, Étagère 2',
    locationReserve: 'Zone A, Bac 2'
  },
  {
    id: 'p3',
    codeCIP: '3400938765432',
    barcode: '3400938765432',
    name: 'Amoxicilline 500mg / 1g',
    dosage: '500mg',
    form: 'Gélules / Sachet',
    category: 'Antibiotiques',
    priceHT: 2.80,
    priceTTC: 4200,
    vatRate: 2.1,
    stockMagasin: 12,
    stockReserve: 40,
    alertThreshold: 20,
    status: 'Actif',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArYP5jxWrGgmPyepyBzQoUbJrqMyeMmaWYYO44vSB-4aAqrgt_Wm_ngrMRJgARb3AHsiQkquO6AOOmEMlPAW6jLxt-FMSB-_e5H8a_H3VYoX77UbhG2GBFp40GyqJdqUMomBySR_PLgXv4EztFhAZnsbcL8BO1fYhN4NefE1XgjuLKPWWvIr8n9lprgVTaW7_f4jxzYYC9323bTtthf5rbDjaYTsITdKye2V6QAJajHPP1S2besCd3cz9vAPwujpMMqd7MR5fgqa4',
    locationMagasin: 'Rayon B3, Étagère 1',
    locationReserve: 'Zone Froide, Bac 5'
  },
  {
    id: 'p4',
    codeCIP: '3400939988776',
    barcode: '3400939988776',
    name: 'Vitamine C 1000mg UPSA',
    dosage: '1000mg',
    form: 'Effervescent',
    category: 'Vitamines',
    priceHT: 1.90,
    priceTTC: 2800,
    vatRate: 2.1,
    stockMagasin: 34,
    stockReserve: 120,
    alertThreshold: 30,
    status: 'Actif',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgPfPkiIjjgtZ303CCQ1pPdxR1SShfTGj5TXB8gO6INxdadyguv8eOX822XW2O6xzc9XivFw9afwMD2XgzEyydGaKFR7JA41BzQGOiuXJRb72cDWi3_JGfsR6LV0J7PGnY858Xfk0-vpxqwOZdriiZlG0Min0guVDf5xv8yOG-FWSuQPa8i-6QNsvRnz_iv9foOyNWRGqfUVLUZR-VmiHTIdNpDqQf0YrpJLKXgOb72nlc3t-J0M0LcjvwYeorJGL8Ho36UzKyQNk',
    locationMagasin: 'Rayon C1, Étagère 4',
    locationReserve: 'Zone B, Bac 11'
  },
  {
    id: 'p5',
    codeCIP: '3400935544332',
    barcode: '3400935544332',
    name: 'Ibuprofène 400mg',
    dosage: '400mg',
    form: 'Comprimés',
    category: 'Anti-inflammatoires',
    priceHT: 1.60,
    priceTTC: 2400,
    vatRate: 2.1,
    stockMagasin: 60,
    stockReserve: 180,
    alertThreshold: 40,
    status: 'Actif',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUyA4qo6J8jlUdzqkz5zDWIgzqLOcUZgvMrEsklxPWCn0YSGqDW2uglVu-ID4OrpA4YYwgpLCWCXO_7ox6nizIBeSuvyLL6BgXwxyCoe9XPf2Y49AyjbRLf9tXiRb5h9LVi4XYfs-DQgj4Q0TwFw-k3E_bqDVLMsEG7XgdiMAlH-Ir2HWuieEa_6RkSIoIGljEPxXwjxasP4p2qoo-02Akvi1SUssroOPhOy2neebmG4rNB6Lu87t6Gt2cuvlgS_87ndgd9XLvdEM',
    locationMagasin: 'Rayon A2, Étagère 1',
    locationReserve: 'Zone A, Bac 8'
  },
  {
    id: 'p6',
    codeCIP: '3400931122334',
    barcode: '3400931122334',
    name: 'Oméprazole 20mg',
    dosage: '20mg',
    form: 'Gélules',
    category: 'Gastrologie',
    priceHT: 2.10,
    priceTTC: 3100,
    vatRate: 2.1,
    stockMagasin: 45,
    stockReserve: 150,
    alertThreshold: 25,
    status: 'Actif',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqI4pmn1zPdorSVF5V1IYlluMRN4_vth96GOQb5KTobMt9fz3Mo9gTZPjt2IMm0PIE4M5xJ1z0QErgyMz4ht1Ft76pjzWar9HXB2O_4ALuRvy3RE19Z8Iq3Hkshwbv1YojhsiXFi6SExfl4a_edfER6OGROLkF7vwGKDH71xNKYc8HfxHGmR1VTREFjR1ODVcza6gXjf1HsuxfaAPBJlvBsbrcL-VZndQvza7wO4iUlNeXfvbjsOyYXrDpbCoGE-RKRy07AOvHW3M',
    locationMagasin: 'Rayon D2, Étagère 2',
    locationReserve: 'Zone C, Bac 3'
  }
];

export const INITIAL_TICKETS: PendingTicket[] = [
  {
    id: 'tck1',
    ticketNumber: '#TCK-0089',
    registerName: 'Caisse A',
    clientName: 'M. Koffi Jean (Client Comptoir)',
    itemsCount: 3,
    totalAmount: 12500,
    date: 'Aujourd\'hui 14:25',
    status: 'pending',
    items: [
      {
        product: INITIAL_PRODUCTS[1],
        quantityDemand: 2,
        quantityServed: 2,
        priceUnit: 1500,
        discountPercentage: 0,
        total: 3000
      },
      {
        product: INITIAL_PRODUCTS[2],
        quantityDemand: 1,
        quantityServed: 1,
        priceUnit: 4200,
        discountPercentage: 0,
        total: 4200
      },
      {
        product: INITIAL_PRODUCTS[4],
        quantityDemand: 2,
        quantityServed: 2,
        priceUnit: 2650,
        discountPercentage: 0,
        total: 5300
      }
    ]
  },
  {
    id: 'tck2',
    ticketNumber: '#TCK-0090',
    registerName: 'Caisse B',
    clientName: 'Mme. Diallo Aminata (Ordonnance)',
    itemsCount: 5,
    totalAmount: 45200,
    date: 'Aujourd\'hui 14:10',
    status: 'pending',
    items: [
      {
        product: INITIAL_PRODUCTS[0],
        quantityDemand: 3,
        quantityServed: 3,
        priceUnit: 1500,
        discountPercentage: 0,
        total: 4500
      },
      {
        product: INITIAL_PRODUCTS[2],
        quantityDemand: 2,
        quantityServed: 2,
        priceUnit: 4200,
        discountPercentage: 0,
        total: 8400
      }
    ]
  },
  {
    id: 'tck3',
    ticketNumber: '#TCK-0091',
    registerName: 'Caisse A',
    clientName: 'Client Anonyme',
    itemsCount: 1,
    totalAmount: 1500,
    date: 'Aujourd\'hui 13:50',
    status: 'pending',
    items: [
      {
        product: INITIAL_PRODUCTS[1],
        quantityDemand: 1,
        quantityServed: 1,
        priceUnit: 1500,
        discountPercentage: 0,
        total: 1500
      }
    ]
  }
];

export const INITIAL_STOCK_SUGGESTIONS: StockSuggestion[] = [
  {
    id: 'sug1',
    codeInitials: 'AM',
    productName: 'Amoxicilline 500mg',
    currentStock: 12,
    thresholdUnits: 20,
    suggestedUnits: 50,
    validated: false
  },
  {
    id: 'sug2',
    codeInitials: 'PA',
    productName: 'Paracétamol 1g',
    currentStock: 5,
    thresholdUnits: 30,
    suggestedUnits: 100,
    validated: false
  }
];

export const INITIAL_EXPIRY_ALERTS: ExpiryAlertItem[] = [
  {
    id: 'exp1',
    productName: 'Doliprane 1000mg',
    lotNumber: 'XA901',
    monthsRemaining: 2,
    quantity: 45,
    statusText: '2 Mois',
    isUrgent: true
  },
  {
    id: 'exp2',
    productName: 'Vitamine C UPSA',
    lotNumber: 'V882',
    monthsRemaining: 3,
    quantity: 12,
    statusText: '3 Mois',
    isUrgent: false
  }
];

export const INITIAL_CLIENTS: ClientAccount[] = [
  {
    id: 'c1',
    code: 'CLT-2023-089',
    name: 'Marie Koné',
    contact: '01 45 67 89 23',
    lastPurchaseDate: '12 Oct 2023',
    balance: 125000,
    status: 'Retard'
  },
  {
    id: 'c2',
    code: 'CLT-2023-042',
    name: 'Jean Dupont',
    contact: '05 12 34 56 78',
    lastPurchaseDate: '24 Oct 2023',
    balance: 45000,
    status: 'À jour'
  },
  {
    id: 'c3',
    code: 'ORG-2022-011',
    name: 'Clinique des Anges',
    contact: '07 99 88 77 66',
    lastPurchaseDate: '02 Nov 2023',
    balance: 1200000,
    status: 'À jour',
    isOrganization: true
  }
];

export const INITIAL_SUPPLIERS: SupplierItem[] = [
  {
    id: 'sup1',
    name: 'Laboratoires SANOFI',
    type: 'Lab. Pharmaceutique',
    contactPerson: 'Dr. Martin Dupont',
    phone: '01 45 67 89 00',
    iconName: 'science',
    averageDeliveryHours: 24,
    currentBalance: -4250.00
  },
  {
    id: 'sup2',
    name: 'OCP Répartition',
    type: 'Grossiste Répartiteur',
    contactPerson: 'Service Commandes',
    email: 'cmd@ocp.fr',
    iconName: 'medication_liquid',
    averageDeliveryHours: 12,
    currentBalance: -8100.50
  },
  {
    id: 'sup3',
    name: 'Laboratoires BIOGARAN',
    type: 'Lab. Génériques',
    contactPerson: 'Sophie Laurent',
    phone: '01 56 78 90 12',
    iconName: 'vaccines',
    averageDeliveryHours: 48,
    currentBalance: 0.00
  }
];

export const INITIAL_STOCK_MOVEMENTS: StockMovement[] = [
  {
    id: 'sm1',
    date: '24 Oct, 14:30',
    type: 'Vente',
    quantity: -2,
    reason: 'Ticket #49281',
    stockAfter: 642
  },
  {
    id: 'sm2',
    date: '24 Oct, 09:15',
    type: 'Vente',
    quantity: -1,
    reason: 'Ticket #49204',
    stockAfter: 644
  },
  {
    id: 'sm3',
    date: '23 Oct, 16:45',
    type: 'Réception',
    quantity: 500,
    reason: 'BL #CERP-992',
    stockAfter: 645
  },
  {
    id: 'sm4',
    date: '20 Oct, 11:20',
    type: 'Correction',
    quantity: -1,
    reason: 'Casse comptoir',
    stockAfter: 145
  },
  {
    id: 'sm5',
    date: '19 Oct, 18:00',
    type: 'Vente',
    quantity: -3,
    reason: 'Ticket #48902',
    stockAfter: 146
  }
];

export const INITIAL_PRESCRIPTIONS: Prescription[] = [
  {
    id: 'rx1',
    prescriptionNumber: 'ORD-2023-0941',
    patientName: 'Mme. Diallo Aminata',
    doctorName: 'Dr. Lawson K.',
    date: 'Aujourd\'hui 11:15',
    itemsCount: 4,
    status: 'attente',
    totalAmount: 45200
  },
  {
    id: 'rx2',
    prescriptionNumber: 'ORD-2023-0940',
    patientName: 'M. Sossou Marc',
    doctorName: 'Dr. Akpan A.',
    date: 'Aujourd\'hui 10:30',
    itemsCount: 2,
    status: 'traitee',
    totalAmount: 18500
  },
  {
    id: 'rx3',
    prescriptionNumber: 'ORD-2023-0939',
    patientName: 'Mme. Mensah Marie',
    doctorName: 'Dr. Lawson K.',
    date: 'Hier 16:45',
    itemsCount: 3,
    status: 'traitee',
    totalAmount: 24000
  }
];

export const INITIAL_SETTINGS: PharmacySettings = {
  pharmacyName: 'PharmaPlus Centrale',
  agreementNumber: 'AGR-2023-4458A',
  address: '145 Avenue de la Santé, Quartier Médical, 75013 Paris',
  ticketFontSize: 12,
  printFormat: 'Thermique 80mm',
  autoBackupDaily: true,
  autoBackupTime: '23:30',
  sessionTimeoutMinutes: 15,
  requirePasswordForDiscount: true
};
