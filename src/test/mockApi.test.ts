import { describe, it, expect, beforeEach, vi } from "vitest";
import { fetchTransactions, addTransactionApi } from "@/api/mockApi";
import { mockTransactions } from "@/data/mockData";

describe("Mock API", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("fetchTransactions should return default mock data when localstorage is empty", async () => {
    const data = await fetchTransactions();
    expect(data).toHaveLength(mockTransactions.length);
    expect(data[0].id).toBe(mockTransactions[0].id);
  });

  it("addTransactionApi should generate an id and append to the list", async () => {
    // initialize storage
    await fetchTransactions();

    const newTx = await addTransactionApi({
      amount: 50,
      category: "Food",
      date: "2023-10-01",
      description: "Lunch",
      type: "expense"
    });

    expect(newTx.id).toBeDefined();
    
    // verify it was added
    const updated = await fetchTransactions();
    expect(updated).toHaveLength(mockTransactions.length + 1);
    expect(updated[0].description).toBe("Lunch");
  });
});
