import { useMemo } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Award, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useDashboard } from "@/store/DashboardContext";

const formatCurrency = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

export default function Insights() {
  const { transactions } = useDashboard();

  const insights = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === "expense");
    const catMap: Record<string, number> = {};
    expenses.forEach((t) => { catMap[t.category] = (catMap[t.category] || 0) + t.amount; });
    const sorted = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
    const highestCategory = sorted[0];

    const monthlyMap: Record<string, { income: number; expenses: number }> = {};
    transactions.forEach((t) => {
      const m = t.date.slice(0, 7);
      if (!monthlyMap[m]) monthlyMap[m] = { income: 0, expenses: 0 };
      if (t.type === "income") monthlyMap[m].income += t.amount;
      else monthlyMap[m].expenses += t.amount;
    });
    const months = Object.entries(monthlyMap).sort(([a], [b]) => a.localeCompare(b));
    const latest = months[months.length - 1];
    const prev = months[months.length - 2];

    const savingsRate = latest
      ? ((latest[1].income - latest[1].expenses) / latest[1].income * 100)
      : 0;

    return { highestCategory, latest, prev, savingsRate, totalCategories: sorted.length };
  }, [transactions]);

  if (transactions.length === 0) return null;

  const items = [
    {
      icon: Award,
      title: "Top Spending Category",
      value: insights.highestCategory ? `${insights.highestCategory[0]} — ${formatCurrency(insights.highestCategory[1])}` : "N/A",
    },
    {
      icon: TrendingUp,
      title: "Savings Rate (Latest Month)",
      value: insights.latest ? `${insights.savingsRate.toFixed(1)}%` : "N/A",
    },
    {
      icon: BarChart3,
      title: "Monthly Change",
      value: insights.latest && insights.prev
        ? `Expenses ${insights.latest[1].expenses > insights.prev[1].expenses ? "↑" : "↓"} ${formatCurrency(Math.abs(insights.latest[1].expenses - insights.prev[1].expenses))}`
        : "Not enough data",
    },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold">Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {items.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <item.icon className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-muted-foreground">{item.title}</p>
                  <p className="font-semibold text-sm">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
