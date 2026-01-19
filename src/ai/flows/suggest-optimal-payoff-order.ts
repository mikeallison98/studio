'use server';
/**
 * @fileOverview This file defines a Genkit flow to suggest the optimal debt payoff order.
 *
 * It utilizes an LLM to determine the best payoff strategy based on interest rates and balances.
 * The flow takes an array of debt objects as input and returns a structured comparison of payoff strategies.
 *
 * @interface SuggestOptimalPayoffOrderInput - Defines the input schema for the flow, which is an array of debt objects.
 * @interface SuggestOptimalPayoffOrderOutput - Defines the output schema for the flow, which is a structured object containing strategy comparisons.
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

const SuggestOptimalPayoffOrderOutputSchema = z.object({
  avalanche: z.object({
    description: z.string().describe('Description of the Debt Avalanche method.'),
    payoffTime: z.string().describe('Estimated time to pay off all debt with this method.'),
    interestSaved: z.string().describe('Estimated total interest saved compared to minimum payments.'),
    pros: z.array(z.string()).describe('Psychological advantages of this method.'),
    cons: z.array(z.string()).describe('Psychological disadvantages of this method.')
  }),
  snowball: z.object({
    description: z.string().describe('Description of the Debt Snowball method.'),
    payoffTime: z.string().describe('Estimated time to pay off all debt with this method.'),
    interestSaved: z.string().describe('Estimated total interest saved compared to minimum payments.'),
    pros: z.array(z.string()).describe('Psychological advantages of this method.'),
    cons: z.array(z.string()).describe('Psychological disadvantages of this method.')
  }),
  recommendation: z.string().describe('The recommended strategy for the user and why.'),
  fasterMethod: z.enum(['avalanche', 'snowball']).describe('Which method pays off debt faster.'),
  interestSavingMethod: z.enum(['avalanche', 'snowball']).describe('Which method saves more interest.')
});

export type SuggestOptimalPayoffOrderOutput = z.infer<typeof SuggestOptimalPayoffOrderOutputSchema>;

export async function suggestOptimalPayoffOrder(input: SuggestOptimalPayoffOrderInput): Promise<SuggestOptimalPayoffOrderOutput> {
  return suggestOptimalPayoffOrderFlow(input);
}

const suggestOptimalPayoffOrderPrompt = ai.definePrompt({
  name: 'suggestOptimalPayoffOrderPrompt',
  input: {schema: SuggestOptimalPayoffOrderInputSchema},
  output: {schema: SuggestOptimalPayoffOrderOutputSchema},
  prompt: `You are a personal finance expert. Given the following list of debts, provide a detailed comparison of the Debt Avalanche and Debt Snowball payoff strategies.

Debts:
{{#each this}}
- Name: {{name}}, Balance: {{balance}}, Interest Rate: {{interestRate}}
{{/each}}

For both the Debt Avalanche and Debt Snowball methods, provide:
1.  A brief description of the method.
2.  An estimated payoff time (e.g., "3 years and 5 months").
3.  An estimated total interest saved compared to only making minimum payments (e.g., "$1,234").
4.  A list of psychological pros (advantages).
5.  A list of psychological cons (disadvantages).

Then, provide your final recommendation for which strategy is best for this user and explain your reasoning.

Finally, specify which method is faster and which one saves more interest.
`,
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
