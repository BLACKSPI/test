"use client";
import * as React from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import type { Transaction, Budget } from "@/lib/types";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";

const chartConfig = {
  spent: {
    label: "Spent",
    color: "hsl(var(--chart-1))",
  },
  budget: {
    label: "Budget",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

interface BudgetBarChartProps {
  transactions: Transaction[];
  budgets: Budget[];
}

export default function BudgetBarChart({ transactions, budgets }: BudgetBarChartProps) {
  const chartData = React.useMemo(() => {
    const spendingByCategory: { [key: string]: number } = {};
    transactions.forEach((t) => {
      spendingByCategory[t.category] = (spendingByCategory[t.category] || 0) + t.amount;
    });

    return budgets.map((budget) => ({
      category: budget.category,
      budget: budget.amount,
      spent: spendingByCategory[budget.category] || 0,
    })).sort((a,b) => (b.spent / b.budget) - (a.spent / a.budget));
  }, [transactions, budgets]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending vs. Budget</CardTitle>
        <CardDescription>A comparison of your spending against your goals.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ left: 10, right: 10 }}
          >
            <CartesianGrid horizontal={false} />
            <YAxis
              dataKey="category"
              type="category"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              width={80}
              fontSize={12}
            />
            <XAxis dataKey="budget" type="number" hide />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent formatter={(value, name) => `$${value.toFixed(2)}`} />}
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="budget" layout="vertical" radius={4} fill="var(--color-budget)" />
            <Bar dataKey="spent" layout="vertical" radius={4} fill="var(--color-spent)" />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
