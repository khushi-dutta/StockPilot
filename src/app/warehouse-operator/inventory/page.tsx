import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Boxes, PackageSearch, MoveRight } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const inventoryBreakdown = [
    { zone: "A", category: "Dry Goods", capacity: "90%", items: 5200 },
    { zone: "B", category: "Packaged Goods", capacity: "85%", items: 3500 },
    { zone: "C", category: "Cold Storage", capacity: "75%", items: 1500 },
    { zone: "D", category: "Frozen Goods", capacity: "95%", items: 2550 },
    { zone: "Receiving", category: "Inbound", capacity: "50%", items: 800 },
    { zone: "Shipping", category: "Outbound", capacity: "30%", items: 450 },
]

export default function InventoryPage() {
  return (
    <div className="space-y-6">
        <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2">
            <Boxes /> Warehouse Inventory
            </CardTitle>
            <CardDescription>
            Detailed view of warehouse capacity and usage.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid md:grid-cols-2 gap-6 items-center">
                <div>
                    <div className="flex justify-between items-center">
                        <span className="text-3xl font-bold">85% Full</span>
                        <span className="text-sm text-orange-500 font-medium">
                        High Usage
                        </span>
                    </div>
                    <Progress value={85} className="mt-2" />
                    <p className="text-xs text-muted-foreground mt-1">
                        12,750 / 15,000 m³ used
                    </p>
                </div>
                <div className="flex gap-4">
                    <Button className="w-full"><PackageSearch className="mr-2"/>Locate Pallet</Button>
                    <Button variant="outline" className="w-full"><MoveRight className="mr-2"/>Request Transfer</Button>
                </div>
            </div>
        </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <h3 className="text-lg font-semibold">Inventory Breakdown by Zone</h3>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Zone</TableHead>
                            <TableHead>Primary Category</TableHead>
                            <TableHead>Capacity Used</TableHead>
                            <TableHead>Item Count</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {inventoryBreakdown.map(zone => (
                            <TableRow key={zone.zone}>
                                <TableCell className="font-bold text-lg">{zone.zone}</TableCell>
                                <TableCell>{zone.category}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Progress value={parseInt(zone.capacity)} className="w-32"/>
                                        <span>{zone.capacity}</span>
                                    </div>
                                </TableCell>
                                <TableCell>{zone.items.toLocaleString()}</TableCell>
                                <TableCell>
                                    <Badge variant={parseInt(zone.capacity) > 90 ? 'destructive' : 'default'} className={parseInt(zone.capacity) > 90 ? '' : 'bg-green-500 text-white'}>
                                        {parseInt(zone.capacity) > 90 ? 'Near Full' : 'Optimal'}
                                    </Badge>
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
