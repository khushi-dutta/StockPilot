"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { generateRestockRecommendations } from "@/ai/flows/generate-restock-recommendations";
import type { GenerateRestockRecommendationsOutput } from "@/ai/flows/generate-restock-recommendations";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Bot, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";

const initialState: GenerateRestockRecommendationsOutput & { error?: string } | null = null;

const historicalSalesDataExample = `item_id,date,quantity_sold
101,2023-01-05,10
102,2023-01-06,15
101,2023-02-10,12
103,2023-02-15,20
102,2023-03-01,18`;

const currentInventoryLevelsExample = `item_id,quantity_in_stock
101,50
102,30
103,80`;

type Recommendation = {
  item_id: string;
  quantity_to_restock: string;
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full sm:w-auto" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        "Generate Recommendations"
      )}
    </Button>
  );
}

export function RestockingEngine() {
  const { toast } = useToast();
  const [state, formAction] = useActionState(
    async (
      prevState: typeof initialState,
      formData: FormData
    ) => {
      try {
        const input = {
          historicalSalesData: formData.get("historicalSalesData") as string,
          currentInventoryLevels: formData.get("currentInventoryLevels") as string,
          leadTimeDays: Number(formData.get("leadTimeDays")),
          storageCapacity: Number(formData.get("storageCapacity")),
          holdingCostPerItem: Number(formData.get("holdingCostPerItem")),
        };
        const result = await generateRestockRecommendations(input);
        return result;
      } catch (e: any) {
        return { 
          error: e.message || "An unknown error occurred.",
          restockRecommendations: "",
          summary: ""
        };
      }
    },
    initialState
  );
  
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  useEffect(() => {
    if (state?.error) {
       toast({
        variant: "destructive",
        title: "Error",
        description: state.error,
      });
    }
    if (state?.restockRecommendations) {
      const lines = state.restockRecommendations.trim().split('\n');
      if (lines.length < 2) {
        setRecommendations([]);
        return;
      }
      const headers = lines[0].split(',').map(h => h.trim());
      const itemIdIndex = headers.indexOf('item_id');
      const quantityIndex = headers.indexOf('quantity_to_restock');
      
      if(itemIdIndex === -1 || quantityIndex === -1) {
        setRecommendations([]);
        toast({
          variant: "destructive",
          title: "CSV Parsing Error",
          description: "Could not find 'item_id' or 'quantity_to_restock' columns.",
        });
        return;
      }

      const data = lines.slice(1).map(line => {
        const values = line.split(',');
        return {
          item_id: values[itemIdIndex],
          quantity_to_restock: values[quantityIndex]
        };
      });
      setRecommendations(data);
    }
  }, [state, toast]);

  return (
    <Card className="shadow-lg">
      <form action={formAction}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Bot /> AI Restocking Engine
          </CardTitle>
          <CardDescription>
            Provide data to get AI-powered restock recommendations.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="historicalSalesData">Historical Sales Data (CSV)</Label>
              <Textarea
                id="historicalSalesData"
                name="historicalSalesData"
                placeholder="item_id,date,quantity_sold..."
                className="min-h-[150px] font-mono text-xs"
                defaultValue={historicalSalesDataExample}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currentInventoryLevels">Current Inventory (CSV)</Label>
              <Textarea
                id="currentInventoryLevels"
                name="currentInventoryLevels"
                placeholder="item_id,quantity_in_stock..."
                className="min-h-[150px] font-mono text-xs"
                defaultValue={currentInventoryLevelsExample}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="leadTimeDays">Lead Time (Days)</Label>
              <Input
                id="leadTimeDays"
                name="leadTimeDays"
                type="number"
                placeholder="e.g., 7"
                defaultValue="7"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="storageCapacity">Storage Capacity (m³)</Label>
              <Input
                id="storageCapacity"
                name="storageCapacity"
                type="number"
                placeholder="e.g., 15000"
                defaultValue="15000"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="holdingCostPerItem">Holding Cost (₹/item/year)</Label>
              <Input
                id="holdingCostPerItem"
                name="holdingCostPerItem"
                type="number"
                placeholder="e.g., 40"
                defaultValue="40"
                step="0.01"
              />
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>

      {state && !state.error && state.summary && (
        <CardContent className="mt-6">
          <Alert>
            <Bot className="h-4 w-4" />
            <AlertTitle>AI-Generated Summary</AlertTitle>
            <AlertDescription>{state.summary}</AlertDescription>
          </Alert>

          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Restock Recommendations</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item ID</TableHead>
                  <TableHead className="text-right">Quantity to Restock</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recommendations.length > 0 ? (
                  recommendations.map((rec, index) => (
                    <TableRow key={`${rec.item_id}-${index}`}>
                      <TableCell className="font-medium">{rec.item_id}</TableCell>
                      <TableCell className="text-right font-mono">{rec.quantity_to_restock}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={2} className="text-center">No recommendations generated.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
