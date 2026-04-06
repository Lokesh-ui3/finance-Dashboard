import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import TransactionTable from "@/components/dashboard/TransactionTable";
import { DashboardProvider } from "@/store/DashboardContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Need a QueryClient for DashboardProvider now
const queryClient = new QueryClient();

const renderWithProviders = (ui: React.ReactElement) => {
  return render(
    <QueryClientProvider client={queryClient}>
      <DashboardProvider>{ui}</DashboardProvider>
    </QueryClientProvider>
  );
};

describe("TransactionTable", () => {
  it("should render the table title", () => {
    renderWithProviders(<TransactionTable />);
    expect(screen.getByText("Transactions")).toBeInTheDocument();
  });
});
