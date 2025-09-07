"use client";

import * as React from "react";
import { useState, useEffect } from "react";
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
  const [statisticsData, setStatisticsData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    async function fetchStatistics() {
      try {
        const response = await fetch('/api/statistics');
        if (!response.ok) {
          throw new Error('Failed to fetch statistics');
        }
        
        const data = await response.json();
        setStatisticsData(data);
      } catch (error) {
        console.error('Error fetching statistics:', error);
        // Fall back to client-side calculation if API fails
        setStatisticsData(null);
      } finally {
        setLoading(false);
      }
    }
    
    fetchStatistics();
  }, [transactions]); // Refresh when transactions change
  
  const { chartData, chartConfig } = React.useMemo(() => {
    // If we have statistics from the API, use those
    if (statisticsData?.categories) {
      const data = statisticsData.categories.map((item: any) => ({
        category: item.category,
        total: item.amount,
      }));
      
      const config: ChartConfig = {};
      data.forEach((item: any, index: number) => {
        config[item.category] = {
          label: item.category,
          color: chartColors[index % chartColors.length],
        };
      });
      
      return { chartData: data, chartConfig: config };
    }
    
    // Otherwise fall back to client-side calculation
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
  }, [transactions, statisticsData]);
  
  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Spending by Category</CardTitle>
          <CardDescription>Loading your spending data...</CardDescription>
        </CardHeader>
        <CardContent className="flex h-[250px] items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </CardContent>
      </Card>
    );
  }
  
  if (transactions.length === 0 && (!statisticsData || statisticsData.categories.length === 0)) {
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
               {chartData.map((entry: {category: string, total: number}, index: number) => (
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
