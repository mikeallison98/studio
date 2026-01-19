'use server';
/**
 * @fileOverview This file defines a Genkit flow to suggest the optimal debt payoff order.
 *
 * It utilizes an LLM to determine the best payoff strategy based on interest rates and balances.
 * The flow takes an array of debt objects as input and returns a string describing the suggested order.
 *
 * @interface SuggestOptimalPayoffOrderInput - Defines the input schema for the flow, which is an array of debt objects.
 * @interface SuggestOptimalPayoffOrderOutput - Defines the output schema for the flow, which is a string describing the optimal payoff order.
 *
 * @function suggestOptimalPayoffOrder - The exported function that calls the Genkit flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestOptimalPayoffOrderInputSchema = z.array(
  z.object({
    name: z.string().describe('The name of the debt.'),
    balance: z.number().describe('The current balance of the debt.'),
    interestRate: z.number().describe('The annual interest rate of the debt (e.g., 0.15 for 15%).'),
  })
).describe('An array of debt objects, each containing name, balance, and interest rate.');

export type SuggestOptimalPayoffOrderInput = z.infer<typeof SuggestOptimalPayoffOrderInputSchema>;

const SuggestOptimalPayoffOrderOutputSchema = z.string().describe('A string describing the suggested debt payoff order and the reasoning behind it.');
export type SuggestOptimalPayoffOrderOutput = z.infer<typeof SuggestOptimalPayoffOrderOutputSchema>;

export async function suggestOptimalPayoffOrder(input: SuggestOptimalPayoffOrderInput): Promise<SuggestOptimalPayoffOrderOutput> {
  return suggestOptimalPayoffOrderFlow(input);
}

const suggestOptimalPayoffOrderPrompt = ai.definePrompt({
  name: 'suggestOptimalPayoffOrderPrompt',
  input: {schema: SuggestOptimalPayoffOrderInputSchema},
  output: {schema: SuggestOptimalPayoffOrderOutputSchema},
  prompt: `You are a personal finance expert. Given the following list of debts, suggest the optimal order to pay them off, explaining your reasoning. Focus on both the Debt Avalanche and Debt Snowball methods, and recommend the best approach.

Debts:
{{#each this}}
- Name: {{name}}, Balance: {{balance}}, Interest Rate: {{interestRate}}
{{/each}}

Suggest the optimal payoff order and explain the reasoning. Format your answer as a short paragraph.`,
});

const suggestOptimalPayoffOrderFlow = ai.defineFlow(
  {
    name: 'suggestOptimalPayoffOrderFlow',
    inputSchema: SuggestOptimalPayoffOrderInputSchema,
    outputSchema: SuggestOptimalPayoffOrderOutputSchema,
  },
  async input => {
    const {output} = await suggestOptimalPayoffOrderPrompt(input);
    return output!;
  }
);
