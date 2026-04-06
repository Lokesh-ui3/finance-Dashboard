import { useState } from "react";
import { DashboardProvider, useDashboard } from "@/store/DashboardContext";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import SummaryCards from "@/components/dashboard/SummaryCards";
import BalanceChart from "@/components/dashboard/BalanceChart";
import CategoryChart from "@/components/dashboard/CategoryChart";
import TransactionFilters from "@/components/dashboard/TransactionFilters";
import TransactionTable from "@/components/dashboard/TransactionTable";
import Insights from "@/components/dashboard/Insights";
import TransactionDialog from "@/components/dashboard/TransactionDialog";
import { Skeleton } from "@/components/ui/skeleton";
import type { Transaction } from "@/data/mockData";

function DashboardContent() {
  const { isLoading } = useDashboard();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  const handleAdd = () => {
    setEditingTx(null);
    setDialogOpen(true);
  };

  const handleEdit = (tx: Transaction) => {
    setEditingTx(tx);
    setDialogOpen(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        <Skeleton className="h-16 w-full" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-24" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Skeleton className="h-[350px]" />
          <Skeleton className="h-[350px]" />
        </div>
        <Skeleton className="h-[400px]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      <DashboardHeader onAddTransaction={handleAdd} />
      <SummaryCards />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <BalanceChart />
        <CategoryChart />
      </div>
      <Insights />
      <TransactionFilters />
      <TransactionTable onEdit={handleEdit} />
      <TransactionDialog open={dialogOpen} onClose={() => setDialogOpen(false)} editingTx={editingTx} />
    </div>
  );
}

export default function Index() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}
