
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import {
  Users,
  Package,
  Bell,
  Wrench,
  BarChart3,
  AlertCircle,
  ArrowRight,
  Video,
  IndianRupee,
  UserCheck
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ClientOnly } from "@/components/client-only";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const dashboardLinks = [
    { href: '/store-manager/shelf-analytics', label: 'Shelf Analytics', icon: BarChart3, description: "Analyze shelf performance" },
    { href: '/store-manager/employee-management', label: 'Employee Management', icon: Users, description: "Manage staff and payroll" },
    { href: '/store-manager/stock-management', label: 'Stock Management', icon: Package, description: "Live inventory view" },
    { href: '/store-manager/alerts', label: 'Alerts', icon: Bell, description: "View all notifications" },
    { href: '/store-manager/inventory', label: 'Inventory Accuracy', icon: AlertCircle, description: "Track discrepancies" },
    { href: '/store-manager/tools', label: 'Tools', icon: Wrench, description: "Manage store devices" },
    { href: '/store-manager/ar-vr-tour', label: 'AR/VR Tour', icon: Video, description: "Virtual store walkthrough" },
];

const salesData = [
    { day: 'Mon', sales: 40000 },
    { day: 'Tue', sales: 30000 },
    { day: 'Wed', sales: 50000 },
    { day: 'Thu', sales: 45000 },
    { day: 'Fri', sales: 60000 },
    { day: 'Sat', sales: 75000 },
    { day: 'Sun', sales: 80000 },
];

const chartConfig = {
    sales: {
      label: "Sales (₹)",
      color: "hsl(var(--primary))",
    },
};

const recentAlerts = [
    { id: "ALERT-001", type: "Low Stock", item: "Organic Milk", severity: "High" },
    { id: "ALERT-002", type: "Expired Product", item: "Cheddar Cheese", severity: "Medium" },
    { id: "ALERT-005", type: "Low Stock", item: "Avocados", severity: "High" },
];

const topProducts = [
    { name: "Organic Milk", unitsSold: 58 },
    { name: "Sourdough Bread", unitsSold: 45 },
    { name: "Chicken Breast", unitsSold: 41 },
];

export default function StoreManagerDashboard() {
  return (
    <div className="flex flex-col gap-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Today's Sales</CardTitle>
                    <IndianRupee className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">₹1,25,430</div>
                    <p className="text-xs text-muted-foreground">+15.2% from yesterday</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Live Customers</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">42</div>
                    <p className="text-xs text-muted-foreground">Peak at 3:00 PM</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Staff On-duty</CardTitle>
                    <UserCheck className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">6 / 8</div>
                    <p className="text-xs text-muted-foreground">2 staff on break</p>
                </CardContent>
            </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Sales Chart */}
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Weekly Sales Overview</CardTitle>
                    <CardDescription>Sales performance over the last 7 days.</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px]">
                     <ClientOnly>
                        <ChartContainer config={chartConfig} className="w-full h-full">
                            <RechartsBarChart data={salesData} accessibilityLayer>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value / 1000}k`} />
                                <ChartTooltip cursor={{fill: 'hsl(var(--accent))'}} content={<ChartTooltipContent />} />
                                <Bar dataKey="sales" fill="var(--color-sales)" radius={[4, 4, 0, 0]} />
                            </RechartsBarChart>
                        </ChartContainer>
                    </ClientOnly>
                </CardContent>
            </Card>

            {/* Recent Alerts */}
            <Card>
                <CardHeader>
                    <CardTitle>Urgent Alerts</CardTitle>
                    <CardDescription>3 new high-priority alerts.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {recentAlerts.map(alert => (
                        <div key={alert.id} className="flex items-start justify-between">
                            <div>
                                <p className="font-medium">{alert.type}: {alert.item}</p>
                                <p className="text-xs text-muted-foreground">{alert.id}</p>
                            </div>
                            <Badge variant={alert.severity === 'High' ? 'destructive' : 'secondary'}>{alert.severity}</Badge>
                        </div>
                    ))}
                </CardContent>
                <CardFooter>
                    <Button asChild variant="outline" className="w-full">
                        <Link href="/store-manager/alerts">View All Alerts <ArrowRight className="ml-2"/></Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>
        
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
             <Card>
                <CardHeader>
                    <CardTitle>Top Selling Products (Today)</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Product</TableHead>
                                <TableHead className="text-right">Units Sold</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {topProducts.map(p => (
                                <TableRow key={p.name}>
                                    <TableCell className="font-medium">{p.name}</TableCell>
                                    <TableCell className="text-right font-mono">{p.unitsSold}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Card className="lg:col-span-2">
                 <CardHeader>
                    <CardTitle>Management Tools</CardTitle>
                    <CardDescription>Quick access to all management sections.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {dashboardLinks.map(item => (
                        <Link key={item.href} href={item.href} className="flex flex-col items-center text-center gap-2 p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
                            <item.icon className="h-8 w-8 text-primary"/>
                            <span className="text-sm font-medium">{item.label}</span>
                        </Link>
                    ))}
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
