import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wrench, Forklift, Scan, HardDrive, BatteryCharging, Battery, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const tools = [
    { name: "Forklift #5", type: "Vehicle", status: "Active", icon: Forklift, detail: "Battery: 85%", purchaseDate: "2022-08-01", lastService: "2024-05-15", condition: "Good" },
    { name: "Forklift #2", type: "Vehicle", status: "Charging", icon: Forklift, detail: "Battery: 30%", purchaseDate: "2022-08-01", lastService: "2024-06-01", condition: "Good" },
    { name: "Forklift #8", type: "Vehicle", status: "Maintenance", icon: Forklift, detail: "Hydraulics Issue", purchaseDate: "2023-01-20", lastService: "2024-07-20", condition: "Needs Repair" },
    { name: "Bay Scanner A", type: "Scanner", status: "Online", icon: Scan, detail: "Connected to WH-WIFI-01", purchaseDate: "2023-11-10", lastService: "N/A", condition: "Excellent" },
    { name: "Receiving Scanner", type: "Scanner", status: "Offline", icon: Scan, detail: "Last seen 2h ago", purchaseDate: "2023-11-10", lastService: "N/A", condition: "Unknown" },
    { name: "Inventory Server", type: "Server", status: "Online", icon: HardDrive, detail: "CPU: 45%, Mem: 60%", purchaseDate: "2022-05-01", lastService: "2024-07-01", condition: "Excellent" },
];

const getStatusIcon = (status: string) => {
    switch (status) {
        case "Active":
        case "Online":
            return <Battery className="h-4 w-4" />;
        case "Charging":
            return <BatteryCharging className="h-4 w-4" />;
        case "Maintenance":
        case "Offline":
            return <AlertTriangle className="h-4 w-4" />;
        default:
            return null;
    }
}

export default function ToolsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Wrench /> Warehouse Tools & Equipment</CardTitle>
        <CardDescription>Manage and monitor warehouse operator tools and vehicles.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map(tool => (
            <Card key={tool.name} className="flex flex-col">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                       <tool.icon className="text-primary" /> {tool.name}
                    </CardTitle>
                    <CardDescription>{tool.type}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Status</span>
                        <Badge
                            className={
                                tool.status === 'Active' || tool.status === 'Online' ? 'bg-green-500 text-white' :
                                tool.status === 'Charging' ? 'bg-blue-500 text-white' :
                                tool.status === 'Maintenance' ? 'bg-orange-500 text-white' : 'bg-gray-500 text-white'
                            }
                        >
                           {getStatusIcon(tool.status)}
                           <span className="ml-1">{tool.status}</span>
                        </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Details</span>
                        <span className="font-medium">{tool.detail}</span>
                    </div>
                     {(tool.type === 'Vehicle' && tool.status !== 'Maintenance') && <Progress value={parseInt(tool.detail.split(': ')[1])} className="mt-2" />}
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Condition</span>
                        <span className="font-medium">{tool.condition}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Purchase Date</span>
                        <span className="font-medium">{tool.purchaseDate}</span>
                    </div>
                     <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Last Service</span>
                        <span className="font-medium">{tool.lastService}</span>
                    </div>
                </CardContent>
                <CardFooter className="mt-auto">
                    <Button variant="outline" className="w-full">View Logs</Button>
                </CardFooter>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
