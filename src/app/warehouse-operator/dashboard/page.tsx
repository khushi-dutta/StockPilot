
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AlertCircle, Bot, Boxes, Map, Thermometer, Users, ArrowRight, Forklift, Truck, Route } from "lucide-react";

const dashboardLinks = [
    { href: "/warehouse-operator/restocking-engine", label: "AI Restocking Engine", icon: Bot },
    { href: "/warehouse-operator/cold-chain-monitoring", label: "Cold Chain Monitoring", icon: Thermometer },
    { href: "/warehouse-operator/inventory", label: "Inventory", icon: Boxes },
    { href: "/warehouse-operator/employee-data", label: "Employee Data", icon: Users },
    { href: "/warehouse-operator/route-optimization", label: "Route Optimization", icon: Route },
    { href: "/warehouse-operator/warehouse-map", label: "Warehouse Map", icon: Map },
    { href: "/warehouse-operator/tools", label: "Tools", icon: Forklift },
    { href: "/warehouse-operator/alerts", label: "Alerts", icon: AlertCircle },
];

const shipments = [
    { id: "SHIP-8432", type: "Inbound", from: "FarmFresh Produce", status: "Receiving" },
    { id: "SHIP-8433", type: "Outbound", to: "City Center Store", status: "Loading" },
    { id: "SHIP-8429", type: "Inbound", from: "Amul Dairy", status: "Completed" },
    { id: "SHIP-8435", type: "Outbound", to: "Jubilee Hills Store", status: "Scheduled" },
];

export default function WarehouseDashboard() {
  return (
    <div className="flex flex-col gap-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Warehouse Capacity</CardTitle>
                    <Boxes className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">85% Full</div>
                    <Progress value={85} className="mt-2" />
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">On-Duty Staff</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">6</div>
                    <p className="text-xs text-muted-foreground">4 Active, 2 On Break</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Equipment Status</CardTitle>
                    <Forklift className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">3 / 5 Active</div>
                    <p className="text-xs text-muted-foreground">1 Charging, 1 Maintenance</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">High-Priority Alerts</CardTitle>
                    <AlertCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">1</div>
                    <p className="text-xs text-muted-foreground">Freezer #3 temp. deviation</p>
                </CardContent>
            </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
            <Card className="lg:col-span-3">
                <CardHeader>
                    <CardTitle>Today's Shipments</CardTitle>
                    <CardDescription>Live inbound and outbound shipment status.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ID</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>From/To</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {shipments.map(ship => (
                                <TableRow key={ship.id}>
                                    <TableCell className="font-mono">{ship.id}</TableCell>
                                    <TableCell>
                                        <Badge variant={ship.type === "Inbound" ? "default" : "secondary"}>
                                            <Truck className="mr-1 h-3 w-3" /> {ship.type}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="font-medium">{ship.from || ship.to}</TableCell>
                                    <TableCell>{ship.status}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Card className="lg:col-span-2 flex flex-col">
                <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>Access key warehouse operations.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow grid grid-cols-2 gap-4">
                     {dashboardLinks.slice(0, 4).map(item => (
                        <Link key={item.href} href={item.href} className="flex flex-col items-center text-center justify-center gap-2 p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
                            <item.icon className="h-8 w-8 text-primary"/>
                            <span className="text-sm font-medium">{item.label}</span>
                        </Link>
                    ))}
                </CardContent>
                <CardFooter className="grid grid-cols-2 gap-2">
                    <Button asChild variant="outline" className="w-full">
                        <Link href="/warehouse-operator/route-optimization"><Route/> Route AI</Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full">
                        <Link href="/warehouse-operator/warehouse-map"><Map/> Map</Link>
                    </Button>
                     <Button asChild variant="outline" className="w-full">
                        <Link href="/warehouse-operator/tools"><Forklift/> Tools</Link>
                    </Button>
                     <Button asChild variant="outline" className="w-full">
                        <Link href="/warehouse-operator/alerts"><AlertCircle/> Alerts</Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>
    </div>
  );
}
