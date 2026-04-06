export type TransactionType = "income" | "expense";

export type Category =
  | "Salary"
  | "Freelance"
  | "Investments"
  | "Food"
  | "Transport"
  | "Entertainment"
  | "Shopping"
  | "Bills"
  | "Health"
  | "Education"
  | "Other";

export const CATEGORIES: Category[] = [
  "Salary", "Freelance", "Investments", "Food", "Transport",
  "Entertainment", "Shopping", "Bills", "Health", "Education", "Other",
];

export const INCOME_CATEGORIES: Category[] = ["Salary", "Freelance", "Investments"];
export const EXPENSE_CATEGORIES: Category[] = ["Food", "Transport", "Entertainment", "Shopping", "Bills", "Health", "Education", "Other"];

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: Category;
  type: TransactionType;
  description: string;
}

export type Role = "admin" | "viewer";

const generateId = () => Math.random().toString(36).substr(2, 9);

export const mockTransactions: Transaction[] = [
  { id: generateId(), date: "2025-01-05", amount: 5000, category: "Salary", type: "income", description: "Monthly salary" },
  { id: generateId(), date: "2025-01-08", amount: 1200, category: "Freelance", type: "income", description: "Web design project" },
  { id: generateId(), date: "2025-01-10", amount: 85, category: "Food", type: "expense", description: "Weekly groceries" },
  { id: generateId(), date: "2025-01-12", amount: 45, category: "Transport", type: "expense", description: "Gas station" },
  { id: generateId(), date: "2025-01-15", amount: 120, category: "Entertainment", type: "expense", description: "Concert tickets" },
  { id: generateId(), date: "2025-01-18", amount: 250, category: "Shopping", type: "expense", description: "New headphones" },
  { id: generateId(), date: "2025-01-20", amount: 150, category: "Bills", type: "expense", description: "Electric bill" },
  { id: generateId(), date: "2025-01-22", amount: 300, category: "Investments", type: "income", description: "Stock dividends" },
  { id: generateId(), date: "2025-01-25", amount: 60, category: "Health", type: "expense", description: "Gym membership" },
  { id: generateId(), date: "2025-02-01", amount: 5000, category: "Salary", type: "income", description: "Monthly salary" },
  { id: generateId(), date: "2025-02-03", amount: 95, category: "Food", type: "expense", description: "Restaurant dinner" },
  { id: generateId(), date: "2025-02-05", amount: 800, category: "Freelance", type: "income", description: "Logo design" },
  { id: generateId(), date: "2025-02-08", amount: 200, category: "Shopping", type: "expense", description: "Winter jacket" },
  { id: generateId(), date: "2025-02-10", amount: 30, category: "Transport", type: "expense", description: "Bus pass" },
  { id: generateId(), date: "2025-02-12", amount: 180, category: "Bills", type: "expense", description: "Internet + phone" },
  { id: generateId(), date: "2025-02-15", amount: 50, category: "Entertainment", type: "expense", description: "Streaming services" },
  { id: generateId(), date: "2025-02-18", amount: 400, category: "Education", type: "expense", description: "Online course" },
  { id: generateId(), date: "2025-02-20", amount: 150, category: "Investments", type: "income", description: "Bond interest" },
  { id: generateId(), date: "2025-02-25", amount: 75, category: "Food", type: "expense", description: "Groceries" },
  { id: generateId(), date: "2025-03-01", amount: 5000, category: "Salary", type: "income", description: "Monthly salary" },
  { id: generateId(), date: "2025-03-04", amount: 110, category: "Food", type: "expense", description: "Groceries" },
  { id: generateId(), date: "2025-03-06", amount: 1500, category: "Freelance", type: "income", description: "App development" },
  { id: generateId(), date: "2025-03-09", amount: 350, category: "Shopping", type: "expense", description: "Electronics" },
  { id: generateId(), date: "2025-03-12", amount: 90, category: "Health", type: "expense", description: "Doctor visit" },
  { id: generateId(), date: "2025-03-15", amount: 160, category: "Bills", type: "expense", description: "Utilities" },
  { id: generateId(), date: "2025-03-18", amount: 70, category: "Entertainment", type: "expense", description: "Movie night" },
  { id: generateId(), date: "2025-03-20", amount: 500, category: "Investments", type: "income", description: "Crypto gains" },
  { id: generateId(), date: "2025-03-22", amount: 40, category: "Transport", type: "expense", description: "Uber rides" },
  { id: generateId(), date: "2025-03-25", amount: 200, category: "Education", type: "expense", description: "Books" },
  { id: generateId(), date: "2025-03-28", amount: 65, category: "Food", type: "expense", description: "Takeout" },
  { id: generateId(), date: "2024-10-15", amount: 1500, category: "Freelance", type: "income", description: "Consulting" },
  { id: generateId(), date: "2024-10-20", amount: 200, category: "Shopping", type: "expense", description: "Clothes" },
  { id: generateId(), date: "2024-11-05", amount: 5000, category: "Salary", type: "income", description: "Salary" },
  { id: generateId(), date: "2024-11-12", amount: 300, category: "Food", type: "expense", description: "Groceries" },
  { id: generateId(), date: "2024-12-05", amount: 5000, category: "Salary", type: "income", description: "Salary" },
  { id: generateId(), date: "2024-12-15", amount: 500, category: "Shopping", type: "expense", description: "Gifts" },
  { id: generateId(), date: "2025-04-05", amount: 5000, category: "Salary", type: "income", description: "Monthly salary" },
  { id: generateId(), date: "2025-04-10", amount: 120, category: "Food", type: "expense", description: "Groceries" },
  { id: generateId(), date: "2025-04-15", amount: 80, category: "Transport", type: "expense", description: "Gas" },
  { id: generateId(), date: "2025-05-05", amount: 5000, category: "Salary", type: "income", description: "Monthly salary" },
  { id: generateId(), date: "2025-05-20", amount: 150, category: "Entertainment", type: "expense", description: "Event tickets" },
  { id: generateId(), date: "2025-06-01", amount: 5000, category: "Salary", type: "income", description: "Monthly salary" },
  { id: generateId(), date: "2025-06-12", amount: 450, category: "Health", type: "expense", description: "Dentist" },
];

export const CHART_COLORS = [
  "hsl(217, 91%, 60%)",
  "hsl(142, 71%, 45%)",
  "hsl(0, 84%, 60%)",
  "hsl(38, 92%, 50%)",
  "hsl(280, 65%, 60%)",
  "hsl(190, 80%, 45%)",
  "hsl(340, 75%, 55%)",
  "hsl(160, 60%, 40%)",
];
