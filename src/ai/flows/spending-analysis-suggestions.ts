'use server';

/**
 * @fileOverview Provides AI-powered spending analysis and suggests areas for savings.
 *
 * - analyzeSpendingHabits - Analyzes spending habits and suggests savings.
 * - SpendingAnalysisInput - The input type for the analyzeSpendingHabits function.
 * - SpendingAnalysisOutput - The return type for the analyzeSpendingHabits function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SpendingAnalysisInputSchema = z.object({
  spendingData: z
    .string()
    .describe(
      'Spending data as a JSON string, including category, amount, and date for each transaction.'
    ),
  budgetGoals: z
    .string()
    .describe(
      'Budget goals as a JSON string, including category and monthly budget for each category.'
    ),
});
export type SpendingAnalysisInput = z.infer<typeof SpendingAnalysisInputSchema>;

const SpendingAnalysisOutputSchema = z.object({
  analysisSummary: z
    .string()
    .describe('A summary of spending habits and potential areas for savings.'),
  suggestedSavingsAreas: z
    .string()
    .describe(
      'Specific areas where the user can save money, with actionable steps.'
    ),
});
export type SpendingAnalysisOutput = z.infer<typeof SpendingAnalysisOutputSchema>;

export async function analyzeSpendingHabits(
  input: SpendingAnalysisInput
): Promise<SpendingAnalysisOutput> {
  return analyzeSpendingHabitsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'spendingAnalysisPrompt',
  input: {schema: SpendingAnalysisInputSchema},
  output: {schema: SpendingAnalysisOutputSchema},
  prompt: `You are a personal finance advisor. Analyze the user's spending habits and suggest areas for savings based on their spending data and budget goals.

Spending Data: {{{spendingData}}}
Budget Goals: {{{budgetGoals}}}

Provide a summary of spending habits and suggest specific areas where the user can save money, with actionable steps.

Consider current spending trends and compare them against set budget goals to offer effective saving strategies.
`,
});

const analyzeSpendingHabitsFlow = ai.defineFlow(
  {
    name: 'analyzeSpendingHabitsFlow',
    inputSchema: SpendingAnalysisInputSchema,
    outputSchema: SpendingAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
