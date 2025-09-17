
'use client';

import { useState, useEffect, useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Package, PlusCircle, ShoppingCart } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";


const productSchema = z.object({
  name: z.string().min(2, { message: "Product name must be at least 2 characters." }),
  category: z.enum(["Dairy", "Bakery", "Produce", "Meat", "Pantry"]),
  quantity: z.coerce.number().min(0, { message: "Quantity cannot be negative." }),
});

type ProductFormValues = z.infer<typeof productSchema>;

const initialStockData = [
  { sku: "SKU-101", name: "Organic Milk", category: "Dairy", quantity: 48 },
  { sku: "SKU-104", name: "Cheddar Cheese", category: "Dairy", quantity: 12 },
  { sku: "SKU-201", name: "Greek Yogurt", category: "Dairy", quantity: 75 },
  { sku: "SKU-102", name: "Sourdough Bread", category: "Bakery", quantity: 31 },
  { sku: "SKU-202", name: "Croissants", category: "Bakery", quantity: 40 },
  { sku: "SKU-103", name: "Avocados", category: "Produce", quantity: 80 },
  { sku: "SKU-106", name: "Organic Apples", category: "Produce", quantity: 5 },
  { sku: "SKU-203", name: "Bananas", category: "Produce", quantity: 120 },
  { sku: "SKU-105", name: "Chicken Breast", category: "Meat", quantity: 24 },
  { sku: "SKU-107", name: "Whole Wheat Pasta", category: "Pantry", quantity: 65 },
];

type StockItem = {
  sku: string;
  name: string;
  category: "Dairy" | "Bakery" | "Produce" | "Meat" | "Pantry" | string;
  quantity: number;
};

const getStatus = (quantity: number) => {
  if (quantity === 0) return "Out of Stock";
  if (quantity < 20) return "Low Stock";
  return "In Stock";
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case "In Stock":
      return <Badge className="bg-green-500 text-white">In Stock</Badge>;
    case "Low Stock":
      return <Badge className="bg-yellow-500 text-black">Low Stock</Badge>;
    case "Out of Stock":
      return <Badge variant="destructive">Out of Stock</Badge>;
    default:
      return <Badge>{status}</Badge>;
  }
};

export default function StockManagementPage() {
  const [stockData, setStockData] = useState<StockItem[]>(initialStockData);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      category: "Pantry",
      quantity: 0,
    },
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStockData(prevData => {
        if (prevData.every(item => item.quantity === 0)) {
          return prevData;
        }

        const availableItems = prevData.filter(item => item.quantity > 0);
        if (availableItems.length === 0) {
            return prevData;
        }
        const randomItemIndex = Math.floor(Math.random() * availableItems.length);
        const itemToUpdate = availableItems[randomItemIndex];

        return prevData.map(item =>
          item.sku === itemToUpdate.sku
            ? { ...item, quantity: Math.max(0, item.quantity - 1) }
            : item
        );
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  function onSubmit(data: ProductFormValues) {
    const newProduct = {
      sku: `SKU-${String(stockData.length + 200).padStart(3, '0')}`,
      ...data,
    };
    setStockData([...stockData, newProduct]);
    toast({
      title: "Product Added",
      description: `${data.name} has been successfully added to the inventory.`,
    });
    setDialogOpen(false);
    form.reset();
  }

  const handleRestockRequest = (item: StockItem) => {
    toast({
      title: "Restock Request Sent",
      description: `A request has been sent to the warehouse for ${item.name}.`,
    });
  };

  const filteredStockData = useMemo(() => {
    if (!searchTerm) return stockData;
    return stockData.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [stockData, searchTerm]);

  const groupedData = useMemo(() => {
    return filteredStockData.reduce((acc, item) => {
      (acc[item.category] = acc[item.category] || []).push(item);
      return acc;
    }, {} as Record<string, StockItem[]>);
  }, [filteredStockData]);
  
  const categories = Object.keys(groupedData);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Package /> Stock Management</CardTitle>
        <CardDescription>Live view of your store's stock levels, grouped by category.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center mb-4">
          <Input 
            placeholder="Search by name or SKU..." 
            className="max-w-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <PlusCircle className="mr-2" /> Add New Product
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Product</DialogTitle>
                <DialogDescription>
                  Fill in the details below to add a new product to the inventory.
                </DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Product Name</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. Almond Flour" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Dairy">Dairy</SelectItem>
                            <SelectItem value="Bakery">Bakery</SelectItem>
                            <SelectItem value="Produce">Produce</SelectItem>
                            <SelectItem value="Meat">Meat</SelectItem>
                            <SelectItem value="Pantry">Pantry</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name="quantity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Initial Quantity</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="0" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button type="button" variant="secondary">
                        Cancel
                      </Button>
                    </DialogClose>
                    <Button type="submit">Add Product</Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs defaultValue={categories[0] || 'none'} className="w-full">
            <TabsList className="grid w-full grid-cols-5">
                {categories.length > 0 ? categories.map(category => (
                    <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                )) : <TabsTrigger value="none" disabled>No results</TabsTrigger>}
            </TabsList>
            {categories.map(category => (
                <TabsContent value={category} key={category}>
                    <div className="space-y-4">
                        <div>
                            <h4 className="text-md font-semibold mb-2">Stock Levels</h4>
                            <ResponsiveContainer width="100%" height={200}>
                                <BarChart data={groupedData[category]} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                    <XAxis dataKey="name" tick={{ fontSize: 12 }} interval={0} angle={-30} textAnchor="end" height={60} />
                                    <YAxis />
                                    <Tooltip
                                        contentStyle={{
                                        background: "hsl(var(--background))",
                                        border: "1px solid hsl(var(--border))",
                                        borderRadius: "var(--radius)",
                                        }}
                                    />
                                    <Bar dataKey="quantity" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        <ScrollArea className="h-72">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                    <TableHead>SKU</TableHead>
                                    <TableHead>Product Name</TableHead>
                                    <TableHead>Quantity</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {groupedData[category].map((item) => {
                                    const status = getStatus(item.quantity);
                                    return (
                                        <TableRow key={item.sku}>
                                        <TableCell className="font-mono">{item.sku}</TableCell>
                                        <TableCell className="font-medium">{item.name}</TableCell>
                                        <TableCell className="font-mono">{item.quantity}</TableCell>
                                        <TableCell>{getStatusBadge(status)}</TableCell>
                                        <TableCell className="text-right">
                                            <Button 
                                            variant="outline"
                                            size="sm"
                                            disabled={status !== 'Low Stock'}
                                            onClick={() => handleRestockRequest(item)}
                                            >
                                            <ShoppingCart className="mr-2 h-4 w-4" />
                                            Request Restock
                                            </Button>
                                        </TableCell>
                                        </TableRow>
                                    );
                                    })}
                                </TableBody>
                            </Table>
                        </ScrollArea>
                    </div>
                </TabsContent>
            ))}
             {categories.length === 0 && (
                <TabsContent value="none">
                    <div className="text-center py-16">
                        <p className="text-muted-foreground">No products found matching your search.</p>
                    </div>
                </TabsContent>
            )}
        </Tabs>
      </CardContent>
    </Card>
  );
}
