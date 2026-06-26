export type TransactionType = 'BUY' | 'SELL';

export interface Transaction {
  id: string;
  type: TransactionType;
  weight: number;
  pricePerGram: number;
  totalValue: number;
  date: string;
  customerId?: string;
  note?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  createdAt: string;
  totalTransactions: number;
}

export interface AppState {
  transactions: Transaction[];
  customers: Customer[];
  theme: 'dark' | 'light';
  shopName: string;
  currency: string;
}

export interface DashboardStats {
  totalInventory: number;
  totalProfit: number;
  totalCustomers: number;
  totalTransactions: number;
  totalBought: number;
  totalSold: number;
}
