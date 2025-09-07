"use client";

import { useState } from "react";
import type { Transaction, Category, Budget } from "@/lib/types";
import { initialTransactions, initialCategories, initialBudgets } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import DashboardHeader from "@/components/dashboard/header";
import KpiCard from "@/components/dashboard/kpi-card";
import SpendingPieChart from "@/components/dashboard/spending-pie-chart";
import BudgetBarChart from "@/components/dashboard/budget-bar-chart";
import RecentTransactions from "@/components/dashboard/recent-transactions";
import AiAnalysisCard from "@/components/dashboard/ai-analysis-card";
import { Wallet, Landmark, PiggyBank } from "lucide-react";

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [budgets, setBudgets] = useState<Budget[]>(initialBudgets);
  const { toast } = useToast();

  const handleAddTransaction = (newTransaction: Omit<Transaction, "id">) => {
    const transactionWithId = { ...newTransaction, id: Date.now().toString() };
    const newTransactions = [transactionWithId, ...transactions];
    setTransactions(newTransactions);

    toast({
      title: "Success",
      description: "Transaction added successfully.",
    });

    // Check for budget overrun
    const categoryBudget = budgets.find(b => b.category === newTransaction.category);
    if (categoryBudget) {
      const totalSpent = newTransactions
        .filter(t => t.category === newTransaction.category)
        .reduce((sum, t) => sum + t.amount, 0);

      if (totalSpent > categoryBudget.amount) {
        toast({
          variant: "destructive",
          title: "Budget Alert",
          description: `You've exceeded your budget for ${newTransaction.category}.`,
        });
      }
    }
  };
  
  const totalSpent = transactions.reduce((sum, t) => sum + t.amount, 0);
  const totalBudget = budgets.reduce((sum, b) => sum + b.amount, 0);
  const remainingBudget = totalBudget - totalSpent;

  return (
    <div className="flex min-h-screen w-full flex-col">
      <DashboardHeader 
        categories={categories}
        setCategories={setCategories}
        budgets={budgets}
        setBudgets={setBudgets}
        onAddTransaction={handleAddTransaction}
      />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <KpiCard title="Total Budget" value={totalBudget} icon={Wallet} />
          <KpiCard title="Total Spent" value={totalSpent} icon={PiggyBank} />
          <KpiCard title="Remaining" value={remainingBudget} icon={Landmark} isAccent />
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <div className="xl:col-span-2 grid auto-rows-max items-start gap-4 md:gap-8">
            <BudgetBarChart transactions={transactions} budgets={budgets} />
            <AiAnalysisCard transactions={transactions} budgets={budgets} />
          </div>
          <div className="grid auto-rows-max items-start gap-4 md:gap-8">
            <SpendingPieChart transactions={transactions} />
            <RecentTransactions transactions={transactions} />
          </div>
        </div>
      </main>
    </div>
  );
}
