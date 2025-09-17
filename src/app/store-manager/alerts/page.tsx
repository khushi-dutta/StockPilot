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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, AlertTriangle, PackageCheck } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const alerts = [
  {
    id: "ALERT-001",
    type: "Low Stock",
    item: "Organic Milk",
    severity: "High",
    timestamp: "2024-07-30 08:15 AM",
    status: "New",
  },
  {
    id: "ALERT-002",
    type: "Expired Product",
    item: "Cheddar Cheese",
    severity: "Medium",
    timestamp: "2024-07-30 09:00 AM",
    status: "New",
  },
  {
    id: "ALERT-003",
    type: "Low Stock",
    item: "Sourdough Bread",
    severity: "High",
    timestamp: "2024-07-29 05:30 PM",
    status: "Acknowledged",
  },
  {
    id: "ALERT-004",
    type: "System",
    item: "POS Terminal #2 Offline",
    severity: "Low",
    timestamp: "2024-07-29 11:00 PM",
    status: "Resolved",
  },
  {
    id: "ALERT-005",
    type: "Low Stock",
    item: "Avocados",
    severity: "High",
    timestamp: "2024-07-30 10:00 AM",
    status: "New",
  },
];

const getSeverityBadge = (severity: string) => {
  switch (severity) {
    case "High":
      return <Badge variant="destructive">High</Badge>;
    case "Medium":
      return <Badge variant="secondary" className="bg-orange-500 text-white">Medium</Badge>;
    case "Low":
      return <Badge variant="secondary">Low</Badge>;
    default:
      return <Badge>{severity}</Badge>;
  }
};

const getStatusBadge = (status: string) => {
    switch (status) {
      case "New":
        return <Badge variant="default" className="bg-blue-500">New</Badge>;
      case "Acknowledged":
        return <Badge variant="secondary" className="bg-yellow-500 text-black">Acknowledged</Badge>;
      case "Resolved":
        return <Badge variant="secondary" className="bg-green-500 text-white">Resolved</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

export default function AlertsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell /> Alerts
        </CardTitle>
        <CardDescription>
          Urgent notifications and alerts for your store.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center mb-4">
            <div className="flex gap-4">
                <Button>
                    <AlertTriangle className="mr-2" /> 3 New Alerts
                </Button>
                <Button variant="outline">
                    <PackageCheck className="mr-2" /> Mark all as read
                </Button>
            </div>
            <div className="flex gap-2 items-center">
                <span>Filter by status:</span>
                <Select>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="acknowledged">Acknowledged</SelectItem>
                        <SelectItem value="resolved">Resolved</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Alert ID</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Item/Details</TableHead>
              <TableHead>Severity</TableHead>
              <TableHead>Timestamp</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {alerts.map((alert) => (
              <TableRow key={alert.id}>
                <TableCell className="font-mono">{alert.id}</TableCell>
                <TableCell>{alert.type}</TableCell>
                <TableCell>{alert.item}</TableCell>
                <TableCell>{getSeverityBadge(alert.severity)}</TableCell>
                <TableCell>{alert.timestamp}</TableCell>
                <TableCell>{getStatusBadge(alert.status)}</TableCell>
                <TableCell className="text-right">
                  <Button variant="outline" size="sm" disabled={alert.status !== 'New'}>
                    Acknowledge
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
