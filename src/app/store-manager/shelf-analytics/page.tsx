
"use client"

import { useState, useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { BarChart3, Search, Loader2, Sparkles, LocateFixed } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from 'recharts';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { locateProduct } from "@/ai/flows/locate-product-flow";
import { ClientOnly } from "@/components/client-only";


const chartData = [
    { product: 'Organic Milk', sales: 305, stock: 48 },
    { product: 'Sourdough Bread', sales: 237, stock: 31 },
    { product: 'Avocados', sales: 209, stock: 80 },
    { product: 'Cheddar Cheese', sales: 186, stock: 12 },
    { product: 'Chicken Breast', sales: 214, stock: 24 },
    { product: 'Organic Apples', sales: 73, stock: 0 },
];

const productPerformanceData = [
    { sku: "SKU-101", product: "Organic Milk", category: "Dairy", sales_vol: 305, revenue: 97600.00, margin: "25%", status: "High", location: "Aisle 1, Shelf A" },
    { sku: "SKU-102", product: "Sourdough Bread", category: "Bakery", sales_vol: 237, revenue: 75840.00, margin: "30%", status: "High", location: "Aisle 2, Shelf B" },
    { sku: "SKU-104", product: "Cheddar Cheese", category: "Dairy", sales_vol: 186, revenue: 89280.00, margin: "20%", status: "Medium", location: "Aisle 1, Shelf B" },
    { sku: "SKU-106", product: "Organic Apples", category: "Produce", sales_vol: 73, revenue: 11680.00, margin: "15%", status: "Low", location: "Aisle 3, Shelf A" },
    { sku: "SKU-105", product: "Chicken Breast", category: "Meat", sales_vol: 214, revenue: 107000.00, margin: "22%", status: "High", location: "Aisle 4, Cooler 1" },
];

const chartConfig = {
  sales: { label: 'Sales', color: 'hsl(var(--chart-1))' },
  stock: { label: 'Stock', color: 'hsl(var(--chart-2))' },
};

const getStatusBadge = (status: string) => {
    switch(status) {
        case 'High': return <Badge className="bg-green-500 text-white">High</Badge>
        case 'Medium': return <Badge className="bg-yellow-500 text-black">Medium</Badge>
        case 'Low': return <Badge variant="destructive">Low</Badge>
        default: return <Badge>{status}</Badge>
    }
}

function LocatorSubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? <Loader2 className="mr-2 animate-spin" /> : <Search className="mr-2" />}
            Find Product
        </Button>
    )
}

export default function ShelfAnalyticsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [state, formAction] = useActionState(async (prevState: string | null, formData: FormData) => {
    const prompt = formData.get('prompt') as string;
    if (!prompt) return null;
    return await locateProduct(prompt);
  }, null);

  const filteredProducts = productPerformanceData.filter(item => 
    item.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BarChart3 /> Sales vs. Stock</CardTitle>
                    <CardDescription>Sales vs. Stock levels for key products.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ClientOnly>
                        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
                            <RechartsBarChart accessibilityLayer data={chartData}>
                                <CartesianGrid vertical={false} />
                                <XAxis
                                    dataKey="product"
                                    tickLine={false}
                                    tickMargin={10}
                                    axisLine={false}
                                    tickFormatter={(value) => value.split(" ").slice(0,2).join(" ")}
                                />
                                <YAxis />
                                <ChartTooltip content={<ChartTooltipContent />} />
                                <Legend />
                                <Bar dataKey="sales" fill="var(--color-sales)" radius={4} />
                                <Bar dataKey="stock" fill="var(--color-stock)" radius={4} />
                            </RechartsBarChart>
                        </ChartContainer>
                    </ClientOnly>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Product Performance</CardTitle>
                    <CardDescription>Detailed performance metrics for top products.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="mb-4">
                        <Input 
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="max-w-sm"
                        />
                    </div>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Product</TableHead>
                                <TableHead>Location</TableHead>
                                <TableHead>Sales Volume</TableHead>
                                <TableHead>Revenue</TableHead>
                                <TableHead>Performance</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredProducts.map(item => (
                                <TableRow key={item.sku}>
                                    <TableCell className="font-medium">{item.product} <br/><span className="text-xs text-muted-foreground">{item.category}</span></TableCell>
                                    <TableCell>{item.location}</TableCell>
                                    <TableCell>{item.sales_vol}</TableCell>
                                    <TableCell>₹{item.revenue.toFixed(2)}</TableCell>
                                    <TableCell>{getStatusBadge(item.status)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1">
             <Card className="sticky top-20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><LocateFixed /> Product Locator</CardTitle>
                    <CardDescription>Ask our AI assistant to find any product in the store.</CardDescription>
                </CardHeader>
                <form action={formAction}>
                    <CardContent>
                            <Input name="prompt" placeholder="e.g., Where is the milk?" />
                            {state && (
                                <Alert className="mt-4">
                                    <Sparkles className="h-4 w-4" />
                                    <AlertTitle>Assistant's Response</AlertTitle>
                                    <AlertDescription>{state}</AlertDescription>
                                </Alert>
                            )}
                    </CardContent>
                    <CardFooter>
                       <LocatorSubmitButton />
                    </CardFooter>
                </form>
            </Card>
        </div>
    </div>
  );
}
