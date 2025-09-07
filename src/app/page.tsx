"use client";

import { useState, useEffect } from "react";
import type { Transaction, Category, Budget } from "@/lib/types";
import { initialCategories, initialBudgets } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import DashboardHeader from "@/components/dashboard/header";
import KpiCard from "@/components/dashboard/kpi-card";
import SpendingPieChart from "@/components/dashboard/spending-pie-chart";
import BudgetBarChart from "@/components/dashboard/budget-bar-chart";
import RecentTransactions from "@/components/dashboard/recent-transactions";
import AiAnalysisCard from "@/components/dashboard/ai-analysis-card";
import { Wallet, Landmark, PiggyBank } from "lucide-react";

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [budgets, setBudgets] = useState<Budget[]>(initialBudgets);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  
  // Fetch transactions from the database
  useEffect(() => {
    async function fetchTransactions() {
      try {
        const response = await fetch('/api/expenses');
        if (!response.ok) {
          throw new Error('Failed to fetch transactions');
        }
        
        const data = await response.json();
        
        // Transform the data to match our Transaction type
        const formattedTransactions: Transaction[] = data.map((item: any) => ({
          id: item.id.toString(),
          description: item.description,
          amount: item.amount,
          date: new Date(item.date),
          category: item.category.name,
        }));
        
        setTransactions(formattedTransactions);
      } catch (error) {
        console.error('Error fetching transactions:', error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to fetch transactions. Using sample data instead.",
        });
      } finally {
        setLoading(false);
      }
    }
    
    fetchTransactions();
  }, [toast]);

  const handleAddTransaction = async (newTransaction: Omit<Transaction, "id">) => {
    try {
      // Client-side optimistic update
      const tempId = `temp-${Date.now()}`;
      const tempTransaction = { ...newTransaction, id: tempId };
      setTransactions(prev => [tempTransaction, ...prev]);

      // The actual API call is handled in the add-expense-dialog component
      
      // Check for budget overrun
      const categoryBudget = budgets.find(b => b.category === newTransaction.category);
      if (categoryBudget) {
        const totalSpent = [...transactions, tempTransaction]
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
    } catch (error) {
      console.error('Error handling transaction:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to add transaction.",
      });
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
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-muted-foreground">Loading your financial data...</p>
          </div>
        ) : (
          <>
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
          </>
        )}
      </main>
    </div>
  );
}
