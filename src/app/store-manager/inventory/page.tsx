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
import { AlertCircle, History, CheckCircle, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const inventoryCounts = [
    { id: "COUNT-0724-1", date: "2024-07-29", itemsChecked: 250, discrepancies: 5, accuracy: "98.0%", status: "Completed" },
    { id: "COUNT-0624-1", date: "2024-06-28", itemsChecked: 245, discrepancies: 8, accuracy: "96.7%", status: "Completed" },
    { id: "COUNT-0524-1", date: "2024-05-30", itemsChecked: 255, discrepancies: 3, accuracy: "98.8%", status: "Completed" },
];

const discrepancyDetails = [
    { item: "Organic Milk", sku: "SKU-101", expected: 50, counted: 48, diff: -2 },
    { item: "Sourdough Bread", sku: "SKU-102", expected: 30, counted: 31, diff: 1 },
    { item: "Avocados", sku: "SKU-103", expected: 80, counted: 80, diff: 0 },
    { item: "Cheddar Cheese", sku: "SKU-104", expected: 40, counted: 38, diff: -2 },
    { item: "Chicken Breast", sku: "SKU-105", expected: 25, counted: 24, diff: -1 },
]

export default function InventoryPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle /> Inventory Accuracy
          </CardTitle>
          <CardDescription>
            Monitor and manage inventory counts and discrepancies.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex justify-between items-center mb-4">
                <div>
                    <p className="text-sm text-muted-foreground">Latest Accuracy</p>
                    <p className="text-3xl font-bold text-green-600">98.0%</p>
                    <p className="text-xs text-muted-foreground">Last count: yesterday</p>
                </div>
                <Button>
                    <History className="mr-2" /> Start New Count
                </Button>
            </div>

            <h3 className="text-lg font-semibold mt-6 mb-2">Cycle Count History</h3>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Count ID</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Items Checked</TableHead>
                        <TableHead>Discrepancies</TableHead>
                        <TableHead>Accuracy</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {inventoryCounts.map(count => (
                        <TableRow key={count.id}>
                            <TableCell className="font-mono">{count.id}</TableCell>
                            <TableCell>{count.date}</TableCell>
                            <TableCell>{count.itemsChecked}</TableCell>
                            <TableCell className="font-bold text-red-500">{count.discrepancies}</TableCell>
                            <TableCell className="font-bold text-green-500">{count.accuracy}</TableCell>
                            <TableCell><Badge className="bg-green-500 text-white">{count.status}</Badge></TableCell>
                            <TableCell className="text-right">
                                <Button variant="outline" size="sm">View Report</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Latest Discrepancy Report</CardTitle>
          <CardDescription>Details from count COUNT-0724-1.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Expected Qty</TableHead>
                <TableHead>Counted Qty</TableHead>
                <TableHead>Difference</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {discrepancyDetails.map(item => (
                <TableRow key={item.sku}>
                  <TableCell>{item.item}</TableCell>
                  <TableCell className="font-mono">{item.sku}</TableCell>
                  <TableCell>{item.expected}</TableCell>
                  <TableCell>{item.counted}</TableCell>
                  <TableCell className={`font-bold ${item.diff < 0 ? 'text-red-500' : item.diff > 0 ? 'text-blue-500' : ''}`}>
                    {item.diff !== 0 ? item.diff : '-'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
