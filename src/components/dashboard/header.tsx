import type { Category, Budget, Transaction } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { AddExpenseDialog } from "@/components/dashboard/add-expense-dialog";
import { ManageBudgetsDialog } from "@/components/dashboard/manage-budgets-dialog";
import { Rocket, Settings, Plus } from "lucide-react";

interface DashboardHeaderProps {
  categories: Category[];
  setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
  budgets: Budget[];
  setBudgets: React.Dispatch<React.SetStateAction<Budget[]>>;
  onAddTransaction: (transaction: Omit<Transaction, "id">) => void;
}

export default function DashboardHeader({
  categories,
  setCategories,
  budgets,
  setBudgets,
  onAddTransaction,
}: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6 z-10">
      <div className="flex items-center gap-2">
        <Rocket className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold font-headline">KES BudgetFlow</h1>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <ManageBudgetsDialog 
          categories={categories}
          setCategories={setCategories}
          budgets={budgets}
          setBudgets={setBudgets}
        >
          <Button variant="outline" size="icon" className="h-8 w-8">
            <Settings className="h-4 w-4" />
            <span className="sr-only">Manage Budgets</span>
          </Button>
        </ManageBudgetsDialog>
        <AddExpenseDialog categories={categories} onAddTransaction={onAddTransaction}>
          <Button size="sm" className="gap-1">
            <Plus className="h-4 w-4" />
            Add Expense
          </Button>
        </AddExpenseDialog>
      </div>
    </header>
  );
}
