// src/ai/flows/explain-credit-score-impact.ts
'use server';
/**
 * @fileOverview An AI agent that explains the impact of user actions on their credit score.
 *
 * - explainCreditScoreImpact - A function that returns an educational prompt explaining the impact of user actions on credit score.
 * - ExplainCreditScoreImpactInput - The input type for the explainCreditScoreImpact function.
 * - ExplainCreditScoreImpactOutput - The return type for the explainCreditScoreImpact function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainCreditScoreImpactInputSchema = z.object({
  action: z
    .string()
    .describe(
      'The action the user took, e.g., making an extra payment, increasing credit utilization.'
    ),
  amount: z.number().optional().describe('The amount associated with the action, if applicable.'),
});
export type ExplainCreditScoreImpactInput = z.infer<typeof ExplainCreditScoreImpactInputSchema>;

const ExplainCreditScoreImpactOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'An educational prompt explaining how the user action affects their credit score.'
    ),
});
export type ExplainCreditScoreImpactOutput = z.infer<typeof ExplainCreditScoreImpactOutputSchema>;

export async function explainCreditScoreImpact(
  input: ExplainCreditScoreImpactInput
): Promise<ExplainCreditScoreImpactOutput> {
  return explainCreditScoreImpactFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainCreditScoreImpactPrompt',
  input: {schema: ExplainCreditScoreImpactInputSchema},
  output: {schema: ExplainCreditScoreImpactOutputSchema},
  prompt: `You are a personal finance advisor specializing in credit scores.

You will explain how a user's action affects their credit score.

Action: {{{action}}}
{{#if amount}}Amount: {{{amount}}}{{/if}}

Explanation:`,
});

const explainCreditScoreImpactFlow = ai.defineFlow(
  {
    name: 'explainCreditScoreImpactFlow',
    inputSchema: ExplainCreditScoreImpactInputSchema,
    outputSchema: ExplainCreditScoreImpactOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
