import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import type { Transaction, Customer, AppState } from '../types';
import { generateId, getTodayISO, saveToStorage, loadFromStorage } from '../utils';

interface AppContextValue {
  state: AppState;
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, tx: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  addCustomer: (c: Omit<Customer, 'id' | 'createdAt' | 'totalTransactions'>) => void;
  updateCustomer: (id: string, c: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;
  updateSettings: (s: Partial<Pick<AppState, 'shopName' | 'currency' | 'theme'>>) => void;
}

type Action =
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'UPDATE_TRANSACTION'; id: string; payload: Partial<Transaction> }
  | { type: 'DELETE_TRANSACTION'; id: string }
  | { type: 'ADD_CUSTOMER'; payload: Customer }
  | { type: 'UPDATE_CUSTOMER'; id: string; payload: Partial<Customer> }
  | { type: 'DELETE_CUSTOMER'; id: string }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<Pick<AppState, 'shopName' | 'currency' | 'theme'>> }
  | { type: 'HYDRATE'; payload: AppState };

const SEED_TRANSACTIONS: Transaction[] = [
  { id: 'seed1', type: 'BUY', weight: 50, pricePerGram: 62, totalValue: 3100, date: '2024-11-10', note: 'Opening stock' },
  { id: 'seed2', type: 'SELL', weight: 12, pricePerGram: 68, totalValue: 816, date: '2024-11-15', note: 'Ring set' },
  { id: 'seed3', type: 'BUY', weight: 30, pricePerGram: 63, totalValue: 1890, date: '2024-12-01', note: 'Coin purchase' },
  { id: 'seed4', type: 'SELL', weight: 8, pricePerGram: 71, totalValue: 568, date: '2024-12-12', note: 'Bracelet' },
  { id: 'seed5', type: 'SELL', weight: 5, pricePerGram: 72, totalValue: 360, date: '2025-01-05', note: 'Earrings' },
  { id: 'seed6', type: 'BUY', weight: 20, pricePerGram: 64, totalValue: 1280, date: '2025-01-20', note: 'Bullion bar' },
];

const SEED_CUSTOMERS: Customer[] = [
  { id: 'c1', name: 'Nadia Hosseini', phone: '+98 912 000 0001', email: 'nadia@example.com', createdAt: '2024-11-10', totalTransactions: 3 },
  { id: 'c2', name: 'Reza Karimi', phone: '+98 912 000 0002', createdAt: '2024-11-15', totalTransactions: 1 },
  { id: 'c3', name: 'Sara Ahmadi', phone: '+98 912 000 0003', email: 'sara@example.com', createdAt: '2024-12-01', totalTransactions: 2 },
];

const DEFAULT_STATE: AppState = {
  transactions: SEED_TRANSACTIONS,
  customers: SEED_CUSTOMERS,
  theme: 'dark',
  shopName: 'Mousavi Gold Gallery',
  currency: 'USD',
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'HYDRATE':
      return action.payload;
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.id ? { ...t, ...action.payload } : t
        ),
      };
    case 'DELETE_TRANSACTION':
      return { ...state, transactions: state.transactions.filter(t => t.id !== action.id) };
    case 'ADD_CUSTOMER':
      return { ...state, customers: [action.payload, ...state.customers] };
    case 'UPDATE_CUSTOMER':
      return {
        ...state,
        customers: state.customers.map(c =>
          c.id === action.id ? { ...c, ...action.payload } : c
        ),
      };
    case 'DELETE_CUSTOMER':
      return { ...state, customers: state.customers.filter(c => c.id !== action.id) };
    case 'UPDATE_SETTINGS':
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, DEFAULT_STATE, (initial) => {
    return loadFromStorage<AppState>(initial);
  });

  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  const addTransaction = useCallback((tx: Omit<Transaction, 'id'>) => {
    dispatch({ type: 'ADD_TRANSACTION', payload: { ...tx, id: generateId() } });
  }, []);

  const updateTransaction = useCallback((id: string, tx: Partial<Transaction>) => {
    dispatch({ type: 'UPDATE_TRANSACTION', id, payload: tx });
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    dispatch({ type: 'DELETE_TRANSACTION', id });
  }, []);

  const addCustomer = useCallback((c: Omit<Customer, 'id' | 'createdAt' | 'totalTransactions'>) => {
    dispatch({
      type: 'ADD_CUSTOMER',
      payload: { ...c, id: generateId(), createdAt: getTodayISO(), totalTransactions: 0 },
    });
  }, []);

  const updateCustomer = useCallback((id: string, c: Partial<Customer>) => {
    dispatch({ type: 'UPDATE_CUSTOMER', id, payload: c });
  }, []);

  const deleteCustomer = useCallback((id: string) => {
    dispatch({ type: 'DELETE_CUSTOMER', id });
  }, []);

  const updateSettings = useCallback((s: Partial<Pick<AppState, 'shopName' | 'currency' | 'theme'>>) => {
    dispatch({ type: 'UPDATE_SETTINGS', payload: s });
  }, []);

  return (
    <AppContext.Provider value={{
      state, addTransaction, updateTransaction, deleteTransaction,
      addCustomer, updateCustomer, deleteCustomer, updateSettings,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
