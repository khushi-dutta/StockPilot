'use server';
/**
 * @fileOverview An AI agent that can locate products in the store.
 *
 * - locateProduct - A function that handles the product location query.
 * - getProductDetails - A Genkit tool to retrieve product details from a "database".
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Mock product database with location info
const products = [
    { sku: "SKU-101", product: "Organic Milk", category: "Dairy", sales_vol: 305, revenue: 97600.00, margin: "25%", status: "High", location: "Aisle 1, Shelf A" },
    { sku: "SKU-102", product: "Sourdough Bread", category: "Bakery", sales_vol: 237, revenue: 75840.00, margin: "30%", status: "High", location: "Aisle 2, Shelf B" },
    { sku: "SKU-104", product: "Cheddar Cheese", category: "Dairy", sales_vol: 186, revenue: 89280.00, margin: "20%", status: "Medium", location: "Aisle 1, Shelf B" },
    { sku: "SKU-106", product: "Organic Apples", category: "Produce", sales_vol: 73, revenue: 11680.00, margin: "15%", status: "Low", location: "Aisle 3, Shelf A" },
    { sku: "SKU-105", product: "Chicken Breast", category: "Meat", sales_vol: 214, revenue: 107000.00, margin: "22%", status: "High", location: "Aisle 4, Cooler 1" },
];

const ProductDetailsSchema = z.object({
    sku: z.string(),
    product: z.string(),
    category: z.string(),
    location: z.string(),
});

// Tool to get product details
const getProductDetails = ai.defineTool(
    {
        name: 'getProductDetails',
        description: 'Get details for a specific product, including its location in the store.',
        inputSchema: z.object({ productName: z.string().describe("The name of the product to find.") }),
        outputSchema: ProductDetailsSchema.nullable(),
    },
    async (input) => {
        console.log(`Tool called with: ${input.productName}`);
        const product = products.find(p => p.product.toLowerCase().includes(input.productName.toLowerCase()));
        return product || null;
    }
);

// Define the prompt that uses the tool
const productLocatorPrompt = ai.definePrompt({
    name: 'productLocatorPrompt',
    system: "You are a friendly and helpful store assistant. Your goal is to help users find products in the store. Use the getProductDetails tool to find the exact location. If the product is found, state its location clearly. If not, say you couldn't find it.",
    tools: [getProductDetails],
});


// Define the flow
export const locateProductFlow = ai.defineFlow(
    {
        name: 'locateProductFlow',
        inputSchema: z.string(),
        outputSchema: z.string(),
    },
    async (prompt) => {
        const llmResponse = await productLocatorPrompt(prompt);
        return llmResponse.text;
    }
);

export async function locateProduct(prompt: string): Promise<string> {
    return locateProductFlow(prompt);
}
