import { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useDashboard } from "@/store/DashboardContext";

export default function BalanceChart() {
  const { transactions, setFilters } = useDashboard();

  // Find all unique years from transaction dates
  const availableYears = useMemo(() => {
    const years = new Set<string>();
    transactions.forEach(t => years.add(t.date.slice(0, 4)));
    const sorted = Array.from(years).sort((a, b) => b.localeCompare(a));
    if (sorted.length === 0) return [new Date().getFullYear().toString()];
    return sorted;
  }, [transactions]);

  const [selectedYear, setSelectedYear] = useState<string>(new Date().getFullYear().toString());
  const [drillDownMonth, setDrillDownMonth] = useState<string | null>(null);

  // Ensure selectedYear is valid when availableYears changes
  useEffect(() => {
    if (availableYears.length > 0 && !availableYears.includes(selectedYear)) {
      setSelectedYear(availableYears[0]);
    }
  }, [availableYears, selectedYear]);

  // When changing years, reset the drill down
  const handleYearChange = (val: string) => {
    setSelectedYear(val);
    setDrillDownMonth(null);
  };

  const data = useMemo(() => {
    if (drillDownMonth) {
      // --- Level 2: Daily Data ---
      const daysInMonth = new Date(parseInt(selectedYear), parseInt(drillDownMonth), 0).getDate();
      const dailyData = Array.from({ length: daysInMonth }, (_, i) => {
        const day = (i + 1).toString().padStart(2, "0");
        return {
          label: `${drillDownMonth}/${day}`,
          rawDate: `${selectedYear}-${drillDownMonth}-${day}`,
          Income: 0,
          Expenses: 0,
        };
      });

      transactions.forEach((t) => {
        if (t.date.startsWith(`${selectedYear}-${drillDownMonth}`)) {
          const dayIndex = parseInt(t.date.slice(8, 10), 10) - 1;
          if (t.type === "income") dailyData[dayIndex].Income += t.amount;
          else dailyData[dayIndex].Expenses += t.amount;
        }
      });
      
      // Filter out days with zero activity to keep the chart clean, unless empty
      return dailyData.filter(d => d.Income > 0 || d.Expenses > 0);
    } else {
      // --- Level 1: Monthly Data ---
      const monthly: Record<string, { income: number; expenses: number }> = {};
      transactions.forEach((t) => {
        if (t.date.startsWith(selectedYear)) {
          const month = t.date.slice(5, 7);
          if (!monthly[month]) monthly[month] = { income: 0, expenses: 0 };
          if (t.type === "income") monthly[month].income += t.amount;
          else monthly[month].expenses += t.amount;
        }
      });
      
      const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      return Object.entries(monthly)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([monthNum, vals]) => {
          const monthIdx = parseInt(monthNum, 10) - 1;
          const yearShort = selectedYear.slice(2);
          return {
            label: `${monthNames[monthIdx]} ${yearShort}`,
            rawMonth: monthNum,
            Income: vals.income,
            Expenses: vals.expenses,
          };
        });
    }
  }, [transactions, selectedYear, drillDownMonth]);

  const handleBarClick = (payload: any) => {
    if (!payload) return;
    
    if (!drillDownMonth && payload.rawMonth) {
      // Drilling down from Month -> Day
      setDrillDownMonth(payload.rawMonth);
      
      const dateFrom = `${selectedYear}-${payload.rawMonth}-01`;
      const lastDay = new Date(parseInt(selectedYear), parseInt(payload.rawMonth), 0).getDate();
      const dateTo = `${selectedYear}-${payload.rawMonth}-${lastDay}`;
      setFilters({ dateFrom, dateTo });
    } else if (drillDownMonth && payload.rawDate) {
      // Filtering to a specific Day in the Daily View
      setFilters({ dateFrom: payload.rawDate, dateTo: payload.rawDate });
    }
  };

  const goBack = () => {
    setDrillDownMonth(null);
    setFilters({ dateFrom: "", dateTo: "" }); // Reset on back
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2 flex flex-row items-center justify-between">
          <div className="flex items-center gap-2">
            {drillDownMonth && (
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8" 
                onClick={goBack}
                title="Back to Monthly view"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
            )}
            <CardTitle className="text-lg font-semibold">
              {drillDownMonth ? `Daily Breakdown` : `Income vs Expenses`}
            </CardTitle>
          </div>
          
          <Select value={selectedYear} onValueChange={handleYearChange}>
            <SelectTrigger className="w-[100px] h-8 text-xs font-medium">
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              {availableYears.map(y => (
                <SelectItem key={y} value={y}>{y}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardHeader>
        
        <CardContent>
          {data.length === 0 ? (
            <div className="h-[300px] flex items-center justify-center text-muted-foreground">
              No transactions found
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} width={45} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--card-foreground))",
                  }}
                  itemStyle={{ color: "hsl(var(--foreground))" }}
                  formatter={(value: number, name: string) => [`$${value.toLocaleString()}`, name]}
                  cursor={{ fill: "hsl(var(--muted))", opacity: 0.2 }}
                />
                <Legend />
                <Bar 
                  dataKey="Income" 
                  fill="hsl(142, 71%, 45%)" 
                  radius={[4, 4, 0, 0]} 
                  maxBarSize={50} 
                  onClick={handleBarClick} 
                  cursor="pointer" 
                />
                <Bar 
                  dataKey="Expenses" 
                  fill="hsl(0, 84%, 60%)" 
                  radius={[4, 4, 0, 0]} 
                  maxBarSize={50} 
                  onClick={handleBarClick} 
                  cursor="pointer" 
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
