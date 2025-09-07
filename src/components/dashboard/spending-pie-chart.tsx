"use client";

import * as React from "react";
import { Pie, PieChart, Cell } from "recharts";
import type { Transaction } from "@/lib/types";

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

const chartColors = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
  "#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd",
];


interface SpendingPieChartProps {
  transactions: Transaction[];
}

export default function SpendingPieChart({ transactions }: SpendingPieChartProps) {
  const { chartData, chartConfig } = React.useMemo(() => {
    const spendingByCategory: { [key: string]: number } = {};
    transactions.forEach((t) => {
      spendingByCategory[t.category] = (spendingByCategory[t.category] || 0) + t.amount;
    });

    const data = Object.entries(spendingByCategory)
      .map(([category, total]) => ({
        category,
        total,
      }))
      .sort((a, b) => b.total - a.total);

    const config: ChartConfig = {};
    data.forEach((item, index) => {
      config[item.category] = {
        label: item.category,
        color: chartColors[index % chartColors.length],
      };
    });

    return { chartData: data, chartConfig: config };
  }, [transactions]);
  
  if (transactions.length === 0) {
    return (
       <Card>
        <CardHeader>
          <CardTitle>Spending by Category</CardTitle>
          <CardDescription>Your spending distribution will appear here.</CardDescription>
        </CardHeader>
        <CardContent className="flex h-[250px] items-center justify-center">
          <p className="text-muted-foreground">No transactions yet.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Spending by Category</CardTitle>
        <CardDescription>An overview of your expenses.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="total"
              nameKey="category"
              innerRadius={60}
              strokeWidth={5}
            >
               {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={chartConfig[entry.category]?.color} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardContent className="mt-4 flex flex-wrap justify-center gap-2 text-xs">
         {Object.entries(chartConfig).map(([key, value]) => (
            <div key={key} className="flex items-center gap-1.5">
               <div className="h-2.5 w-2.5 rounded-full" style={{backgroundColor: value.color}}></div>
               <span>{value.label}</span>
            </div>
         ))}
      </CardContent>
    </Card>
  );
}
