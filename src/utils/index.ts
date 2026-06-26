import type { Transaction, DashboardStats } from '../types';

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
}

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatWeight(grams: number): string {
  if (grams >= 1000) {
    return `${(grams / 1000).toFixed(2)} kg`;
  }
  return `${grams.toFixed(2)} g`;
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDateShort(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function computeStats(transactions: Transaction[]): DashboardStats {
  let totalInventory = 0;
  let totalProfit = 0;
  let totalBought = 0;
  let totalSold = 0;

  for (const tx of transactions) {
    if (tx.type === 'BUY') {
      totalInventory += tx.weight;
      totalProfit -= tx.totalValue;
      totalBought += tx.weight;
    } else {
      totalInventory -= tx.weight;
      totalProfit += tx.totalValue;
      totalSold += tx.weight;
    }
  }

  return {
    totalInventory,
    totalProfit,
    totalCustomers: 0,
    totalTransactions: transactions.length,
    totalBought,
    totalSold,
  };
}

export function getTodayISO(): string {
  return new Date().toISOString().split('T')[0];
}

const STORAGE_KEY = 'goldflow_v1';

export function saveToStorage(data: unknown): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // silently fail if storage is unavailable
  }
}

export function loadFromStorage<T>(fallback: T): T {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}
