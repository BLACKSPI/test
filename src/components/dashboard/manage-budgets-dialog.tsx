"use client";

import React, { useState } from "react";
import type { Category, Budget } from "@/lib/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X, Plus } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

interface ManageBudgetsDialogProps {
  children: React.ReactNode;
  categories: Category[];
  setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
  budgets: Budget[];
  setBudgets: React.Dispatch<React.SetStateAction<Budget[]>>;
}

export function ManageBudgetsDialog({
  children,
  categories,
  setCategories,
  budgets,
  setBudgets,
}: ManageBudgetsDialogProps) {
  const [open, setOpen] = useState(false);
  const [newCategory, setNewCategory] = useState("");

  const handleBudgetChange = (categoryName: string, amount: string) => {
    const newAmount = parseFloat(amount) || 0;
    const existingBudgetIndex = budgets.findIndex(b => b.category === categoryName);

    if (existingBudgetIndex !== -1) {
      const updatedBudgets = [...budgets];
      updatedBudgets[existingBudgetIndex] = { ...updatedBudgets[existingBudgetIndex], amount: newAmount };
      setBudgets(updatedBudgets);
    } else {
      setBudgets([...budgets, { category: categoryName, amount: newAmount }]);
    }
  };
  
  const handleAddCategory = () => {
    if (newCategory && !categories.find(c => c.name === newCategory)) {
        const newCat = { id: Date.now().toString(), name: newCategory };
        setCategories([...categories, newCat]);
        setBudgets([...budgets, { category: newCat.name, amount: 0 }]);
        setNewCategory("");
    }
  };

  const handleDeleteCategory = (categoryNameToDelete: string) => {
    setCategories(categories.filter(c => c.name !== categoryNameToDelete));
    setBudgets(budgets.filter(b => b.category !== categoryNameToDelete));
  };


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Manage Budgets & Categories</DialogTitle>
          <DialogDescription>
            Set your monthly budget for each category.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-72 pr-6">
            <div className="space-y-4 py-4">
            {categories.map((category) => (
                <div key={category.id} className="flex items-center gap-2">
                <Label htmlFor={`budget-${category.id}`} className="flex-1">{category.name}</Label>
                <Input
                    id={`budget-${category.id}`}
                    type="number"
                    step="10"
                    placeholder="0.00"
                    className="w-24"
                    value={budgets.find(b => b.category === category.name)?.amount || ""}
                    onChange={(e) => handleBudgetChange(category.name, e.target.value)}
                />
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" onClick={() => handleDeleteCategory(category.name)}>
                    <X className="h-4 w-4"/>
                    <span className="sr-only">Delete {category.name}</span>
                </Button>
                </div>
            ))}
            </div>
        </ScrollArea>
        <Separator />
         <div className="flex items-center gap-2 pt-4">
            <Input
                placeholder="New category name"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
            />
            <Button onClick={handleAddCategory} size="icon">
                <Plus className="h-4 w-4" />
                <span className="sr-only">Add Category</span>
            </Button>
        </div>
        <DialogFooter>
          <Button onClick={() => setOpen(false)}>Done</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
