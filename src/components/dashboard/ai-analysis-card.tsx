"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { analyzeSpendingHabits } from "@/ai/flows/spending-analysis-suggestions";
import type { SpendingAnalysisOutput } from "@/ai/flows/spending-analysis-suggestions";
import type { Transaction, Budget } from "@/lib/types";
import { Bot, Zap } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface AiAnalysisCardProps {
  transactions: Transaction[];
  budgets: Budget[];
}

export default function AiAnalysisCard({ transactions, budgets }: AiAnalysisCardProps) {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<SpendingAnalysisOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysis = async () => {
    setLoading(true);
    setError(null);
    setAnalysis(null);
    try {
      const spendingData = JSON.stringify(transactions);
      const budgetGoals = JSON.stringify(budgets);
      const result = await analyzeSpendingHabits({ spendingData, budgetGoals });
      setAnalysis(result);
    } catch (e) {
      setError("Failed to get analysis. Please try again.");
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
           <Bot className="h-6 w-6 text-primary" />
           <CardTitle>AI Spending Analysis</CardTitle>
        </div>
        <CardDescription>
          Get personalized suggestions to improve your spending habits.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-5/6 mt-4" />
            <Skeleton className="h-4 w-4/6" />
          </div>
        )}
        {error && <p className="text-sm text-destructive">{error}</p>}
        {analysis && (
          <div className="text-sm space-y-4">
            <div>
              <h4 className="font-semibold mb-1">Analysis Summary</h4>
              <p className="text-muted-foreground">{analysis.analysisSummary}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-1">Suggested Savings</h4>
              <p className="text-muted-foreground">{analysis.suggestedSavingsAreas}</p>
            </div>
          </div>
        )}
         {!loading && !analysis && !error && (
          <div className="text-sm text-center text-muted-foreground py-8">
            Click the button to generate your AI-powered financial report.
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleAnalysis} disabled={loading}>
          <Zap className="mr-2 h-4 w-4" />
          {loading ? "Analyzing..." : "Get AI Suggestions"}
        </Button>
      </CardFooter>
    </Card>
  );
}
