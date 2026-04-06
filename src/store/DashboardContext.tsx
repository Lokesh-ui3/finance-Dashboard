import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Transaction, Role, Category, TransactionType } from "@/data/mockData";
import { fetchTransactions, addTransactionApi, editTransactionApi, deleteTransactionApi } from "@/api/mockApi";

interface Filters {
  type: TransactionType | "all";
  category: Category | "all";
  search: string;
  dateFrom: string;
  dateTo: string;
  sortBy: "date" | "amount";
  sortOrder: "asc" | "desc";
}

interface DashboardState {
  transactions: Transaction[];
  filters: Filters;
  role: Role;
  isDark: boolean;
  isLoading: boolean;
}

interface DashboardContextType extends DashboardState {
  setRole: (role: Role) => void;
  setFilters: (filters: Partial<Filters>) => void;
  resetFilters: () => void;
  addTransaction: (tx: Omit<Transaction, "id">) => void;
  editTransaction: (id: string, tx: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  toggleDarkMode: () => void;
  filteredTransactions: Transaction[];
  totalIncome: number;
  totalExpenses: number;
  totalBalance: number;
}

const defaultFilters: Filters = {
  type: "all",
  category: "all",
  search: "",
  dateFrom: "",
  dateTo: "",
  sortBy: "date",
  sortOrder: "desc",
};

const DashboardContext = createContext<DashboardContextType | null>(null);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();

  // 1. Fetch transactions via React Query
  const { data: transactions = [], isLoading } = useQuery({
    queryKey: ["transactions"],
    queryFn: fetchTransactions,
  });

  // 2. Setup Mutations
  const addMutation = useMutation({
    mutationFn: addTransactionApi,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["transactions"] }),
  });

  const editMutation = useMutation({
    mutationFn: editTransactionApi,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["transactions"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTransactionApi,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["transactions"] }),
  });

  const [filters, setFiltersState] = useState<Filters>(defaultFilters);
  const [role, setRole] = useState<Role>("admin");
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("finance-dark-mode");
    return saved ? JSON.parse(saved) : false;
  });

  // Dark mode persistence
  useEffect(() => {
    localStorage.setItem("finance-dark-mode", JSON.stringify(isDark));
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const setFilters = useCallback((partial: Partial<Filters>) => {
    setFiltersState((prev) => ({ ...prev, ...partial }));
  }, []);

  const resetFilters = useCallback(() => setFiltersState(defaultFilters), []);

  const addTransaction = useCallback((tx: Omit<Transaction, "id">) => {
    addMutation.mutate(tx);
  }, [addMutation]);

  const editTransaction = useCallback((id: string, updates: Partial<Transaction>) => {
    const target = transactions.find((t) => t.id === id);
    if (target) {
      editMutation.mutate({ ...target, ...updates });
    }
  }, [transactions, editMutation]);

  const deleteTransaction = useCallback((id: string) => {
    deleteMutation.mutate(id);
  }, [deleteMutation]);

  const toggleDarkMode = useCallback(() => setIsDark((prev: boolean) => !prev), []);

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];
    if (filters.type !== "all") result = result.filter((t) => t.type === filters.type);
    if (filters.category !== "all") result = result.filter((t) => t.category === filters.category);
    if (filters.search) {
      const s = filters.search.toLowerCase();
      result = result.filter(
        (t) => t.description.toLowerCase().includes(s) || t.category.toLowerCase().includes(s)
      );
    }
    if (filters.dateFrom) result = result.filter((t) => t.date >= filters.dateFrom);
    if (filters.dateTo) result = result.filter((t) => t.date <= filters.dateTo);
    result.sort((a, b) => {
      const mul = filters.sortOrder === "asc" ? 1 : -1;
      if (filters.sortBy === "date") return mul * a.date.localeCompare(b.date);
      return mul * (a.amount - b.amount);
    });
    return result;
  }, [transactions, filters]);

  const totalIncome = useMemo(() => transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0), [transactions]);
  const totalExpenses = useMemo(() => transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0), [transactions]);
  const totalBalance = totalIncome - totalExpenses;

  return (
    <DashboardContext.Provider
      value={{
        transactions, filters, role, isDark, isLoading,
        setRole, setFilters, resetFilters, addTransaction, editTransaction, deleteTransaction,
        toggleDarkMode, filteredTransactions, totalIncome, totalExpenses, totalBalance,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be used within DashboardProvider");
  return ctx;
}
