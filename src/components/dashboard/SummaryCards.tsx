import { motion } from "framer-motion";
import { DollarSign, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useDashboard } from "@/store/DashboardContext";

const formatCurrency = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

const cards = [
  { key: "balance", label: "Total Balance", icon: Wallet, getValue: (d: any) => d.totalBalance, colorClass: "text-primary" },
  { key: "income", label: "Total Income", icon: TrendingUp, getValue: (d: any) => d.totalIncome, colorClass: "text-income" },
  { key: "expenses", label: "Total Expenses", icon: TrendingDown, getValue: (d: any) => d.totalExpenses, colorClass: "text-expense" },
];

export default function SummaryCards() {
  const dashboard = useDashboard();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((c, i) => (
        <motion.div
          key={c.key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.4 }}
        >
          <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-muted-foreground">{c.label}</span>
                <c.icon className={`h-5 w-5 ${c.colorClass}`} />
              </div>
              <p className={`text-2xl font-bold ${c.colorClass}`}>
                {formatCurrency(c.getValue(dashboard))}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
