import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wrench, HardDrive, ScanLine, Printer, Wifi, WifiOff, CalendarDays, ShieldCheck, WrenchIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const tools = [
    { name: "POS Terminal #1", type: "Point of Sale", status: "Online", icon: HardDrive, installDate: "2023-01-15", lastMaintenance: "2024-06-01", condition: "Excellent" },
    { name: "POS Terminal #2", type: "Point of Sale", status: "Offline", icon: HardDrive, installDate: "2023-01-15", lastMaintenance: "2024-05-20", condition: "Needs Checkup" },
    { name: "Handheld Scanner A", type: "Scanner", status: "Online", icon: ScanLine, installDate: "2023-06-20", lastMaintenance: "N/A", condition: "Good" },
    { name: "Handheld Scanner B", type: "Scanner", status: "Online", icon: ScanLine, installDate: "2023-06-20", lastMaintenance: "N/A", condition: "Good" },
    { name: "Receipt Printer", type: "Printer", status: "Online", icon: Printer, installDate: "2023-01-15", lastMaintenance: "2024-07-10", condition: "Excellent" },
    { name: "Label Printer", type: "Printer", status: "Online", icon: Printer, installDate: "2023-08-01", lastMaintenance: "2024-07-10", condition: "Fair" },
]

const getConditionBadge = (condition: string) => {
    switch (condition) {
        case "Excellent":
            return <Badge className="bg-green-500 text-white">{condition}</Badge>;
        case "Good":
            return <Badge className="bg-blue-500 text-white">{condition}</Badge>;
        case "Fair":
            return <Badge className="bg-yellow-500 text-black">{condition}</Badge>;
        case "Needs Checkup":
            return <Badge variant="destructive">{condition}</Badge>;
        default:
            return <Badge>{condition}</Badge>;
    }
}


export default function ToolsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Wrench /> Tools & Devices</CardTitle>
        <CardDescription>Monitor and manage your store's connected devices.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map(tool => (
                <Card key={tool.name} className="flex flex-col">
                    <CardHeader>
                        <CardTitle className="flex items-center justify-between text-lg">
                           <div className="flex items-center gap-2">
                             <tool.icon className="text-primary" /> {tool.name}
                           </div>
                           <Badge className={tool.status === 'Online' ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'}>
                                {tool.status === 'Online' ? <Wifi className="mr-1 h-3 w-3" /> : <WifiOff className="mr-1 h-3 w-3" />}
                                {tool.status}
                            </Badge>
                        </CardTitle>
                        <CardDescription>{tool.type}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground flex items-center gap-1.5"><ShieldCheck className="h-4 w-4" /> Condition</span>
                            {getConditionBadge(tool.condition)}
                        </div>
                         <div className="flex justify-between items-center">
                            <span className="text-muted-foreground flex items-center gap-1.5"><CalendarDays className="h-4 w-4" /> Install Date</span>
                            <span className="font-medium">{tool.installDate}</span>
                        </div>
                         <div className="flex justify-between items-center">
                            <span className="text-muted-foreground flex items-center gap-1.5"><WrenchIcon className="h-4 w-4" /> Last Service</span>
                            <span className="font-medium">{tool.lastMaintenance}</span>
                        </div>
                    </CardContent>
                    <CardFooter className="mt-auto">
                        <Button variant="outline" className="w-full">Request Service</Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
