import { Moon, Sun, Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDashboard } from "@/store/DashboardContext";
import type { Role } from "@/data/mockData";

interface Props {
  onAddTransaction: () => void;
}

export default function DashboardHeader({ onAddTransaction }: Props) {
  const { role, setRole, isDark, toggleDarkMode, transactions } = useDashboard();

  const exportData = (format: "csv" | "json") => {
    let content: string;
    let mime: string;
    let ext: string;
    if (format === "json") {
      content = JSON.stringify(transactions, null, 2);
      mime = "application/json";
      ext = "json";
    } else {
      const headers = "Date,Description,Category,Type,Amount";
      const rows = transactions.map((t) => `${t.date},"${t.description}",${t.category},${t.type},${t.amount}`);
      content = [headers, ...rows].join("\n");
      mime = "text/csv";
      ext = "csv";
    }
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `transactions.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Finance Dashboard</h1>
        <p className="text-sm text-muted-foreground">Track your income, expenses, and insights</p>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <Select value={role} onValueChange={(v) => setRole(v as Role)}>
          <SelectTrigger className="w-[120px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="viewer">Viewer</SelectItem>
          </SelectContent>
        </Select>

        {role === "admin" && (
          <Button onClick={onAddTransaction} size="sm" className="gap-1">
            <Plus className="h-4 w-4" /> Add
          </Button>
        )}

        <Button variant="outline" size="sm" onClick={() => exportData("csv")} className="gap-1">
          <Download className="h-4 w-4" /> CSV
        </Button>
        <Button variant="outline" size="sm" onClick={() => exportData("json")} className="gap-1">
          <Download className="h-4 w-4" /> JSON
        </Button>

        <Button variant="ghost" size="icon" onClick={toggleDarkMode} className="h-9 w-9">
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </div>
    </div>
  );
}
