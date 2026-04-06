import { Transaction, mockTransactions } from "@/data/mockData";

const STORAGE_KEY = "finance-transactions-v2";

// Helper to simulate network latency
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchTransactions = async (): Promise<Transaction[]> => {
  await delay(800); // Simulate network fetch
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  // Initialize with mock data if empty
  localStorage.setItem(STORAGE_KEY, JSON.stringify(mockTransactions));
  return mockTransactions;
};

export const addTransactionApi = async (tx: Omit<Transaction, "id">): Promise<Transaction> => {
  await delay(400);
  const current = await fetchTransactions();
  const newTx: Transaction = { ...tx, id: Math.random().toString(36).substring(2, 9) };
  const updated = [newTx, ...current];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return newTx;
};

export const editTransactionApi = async (updatedTx: Transaction): Promise<Transaction> => {
  await delay(400);
  const current = await fetchTransactions();
  const updated = current.map((t) => (t.id === updatedTx.id ? updatedTx : t));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updatedTx;
};

export const deleteTransactionApi = async (id: string): Promise<void> => {
  await delay(400);
  const current = await fetchTransactions();
  const updated = current.filter((t) => t.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};
