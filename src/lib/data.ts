import type { Transaction, Category, Budget } from "@/lib/types";

export const initialCategories: Category[] = [
  { id: "1", name: "Food" },
  { id: "2", name: "Transport" },
  { id: "3", name: "Shopping" },
  { id: "4", name: "Entertainment" },
  { id: "5", name: "Health" },
  { id: "6", name: "Utilities" },
];

export const initialBudgets: Budget[] = [
  { category: "Food", amount: 400 },
  { category: "Transport", amount: 100 },
  { category: "Shopping", amount: 250 },
  { category: "Entertainment", amount: 80 },
  { category: "Health", amount: 120 },
  { category: "Utilities", amount: 150 },
];

export const initialTransactions: Transaction[] = [
  { id: "t1", date: new Date(2024, 5, 1), description: "Grocery shopping", amount: 75.5, category: "Food" },
  { id: "t2", date: new Date(2024, 5, 2), description: "Gasoline", amount: 40.0, category: "Transport" },
  { id: "t3", date: new Date(2024, 5, 3), description: "New T-shirt", amount: 25.0, category: "Shopping" },
  { id: "t4", date: new Date(2024, 5, 4), description: "Movie night", amount: 30.0, category: "Entertainment" },
  { id: "t5", date: new Date(2024, 5, 5), description: "Lunch with friends", amount: 45.2, category: "Food" },
  { id: "t6", date: new Date(2024, 5, 6), description: "Pharmacy", amount: 15.0, category: "Health" },
  { id: "t7", date: new Date(2024, 5, 8), description: "Bus fare", amount: 5.5, category: "Transport" },
  { id: "t8", date: new Date(2024, 5, 10), description: "Electricity Bill", amount: 85.0, category: "Utilities" },
  { id: "t9", date: new Date(2024, 5, 12), description: "Dinner out", amount: 60, category: "Food" },
];
