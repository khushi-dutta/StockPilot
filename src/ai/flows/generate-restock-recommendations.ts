'use server';
/**
 * @fileOverview Generates predictive restock recommendations for the Warehouse Operator.
 *
 * - generateRestockRecommendations - A function that handles the restock recommendation process.
 * - GenerateRestockRecommendationsInput - The input type for the generateRestockRecommendations function.
 * - GenerateRestockRecommendationsOutput - The return type for the generateRestockRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRestockRecommendationsInputSchema = z.object({
  historicalSalesData: z.string().describe('Historical sales data in CSV format, with columns: item_id, date, quantity_sold.'),
  currentInventoryLevels: z.string().describe('Current inventory levels in CSV format, with columns: item_id, quantity_in_stock.'),
  leadTimeDays: z.number().describe('The lead time in days for restocking each item.'),
  storageCapacity: z.number().describe('The total storage capacity of the warehouse in cubic meters.'),
  holdingCostPerItem: z.number().describe('The cost of holding one item in inventory for one year.'),
});
export type GenerateRestockRecommendationsInput = z.infer<typeof GenerateRestockRecommendationsInputSchema>;

const GenerateRestockRecommendationsOutputSchema = z.object({
  restockRecommendations: z.string().describe('Restock recommendations in CSV format, with columns: item_id, quantity_to_restock.'),
  summary: z.string().describe('A brief summary of the restock recommendations, including any potential issues or concerns.'),
});
export type GenerateRestockRecommendationsOutput = z.infer<typeof GenerateRestockRecommendationsOutputSchema>;

export async function generateRestockRecommendations(input: GenerateRestockRecommendationsInput): Promise<GenerateRestockRecommendationsOutput> {
  return generateRestockRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRestockRecommendationsPrompt',
  input: {schema: GenerateRestockRecommendationsInputSchema},
  output: {schema: GenerateRestockRecommendationsOutputSchema},
  prompt: `You are an AI restocking engine for a warehouse.

You will analyze historical sales data, current inventory levels, lead times, storage capacity, and holding costs to generate predictive restock recommendations.

Historical Sales Data:
{{historicalSalesData}}

Current Inventory Levels:
{{currentInventoryLevels}}

Lead Time (Days):
{{leadTimeDays}}

Storage Capacity (Cubic Meters):
{{storageCapacity}}

Holding Cost per Item (per year):
{{holdingCostPerItem}}

Based on this information, generate restock recommendations in CSV format with columns item_id, quantity_to_restock.  Also, provide a brief summary of the restock recommendations, including any potential issues or concerns.

Ensure the total quantity recommended doesn't exceed warehouse storage capacity.

Output restock recommendations:
{{restockRecommendations}}
Summary: {{summary}}`,
});

const generateRestockRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateRestockRecommendationsFlow',
    inputSchema: GenerateRestockRecommendationsInputSchema,
    outputSchema: GenerateRestockRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
