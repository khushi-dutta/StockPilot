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
import { AlertCircle, Thermometer, Forklift } from "lucide-react";

const alerts = [
  {
    id: "WH-ALERT-001",
    type: "Cold Chain",
    details: "Freezer #3 temperature deviation",
    severity: "High",
    location: "Zone C, Bay 12",
    timestamp: "2024-07-30 08:15 AM",
    status: "New",
  },
  {
    id: "WH-ALERT-002",
    type: "Equipment",
    details: "Forklift #5 requires maintenance",
    severity: "Medium",
    location: "Charging Station",
    timestamp: "2024-07-30 09:00 AM",
    status: "New",
  },
  {
    id: "WH-ALERT-003",
    type: "Inventory",
    details: "Pallet #P-456 not found",
    severity: "Medium",
    location: "Zone A, Bay 04",
    timestamp: "2024-07-29 05:30 PM",
    status: "Investigating",
  },
  {
    id: "WH-ALERT-004",
    type: "Safety",
    details: "Spill detected",
    severity: "High",
    location: "Receiving Dock",
    timestamp: "2024-07-29 11:00 PM",
    status: "Resolved",
  },
];

const getIcon = (type: string) => {
    switch(type) {
        case "Cold Chain": return <Thermometer className="h-4 w-4" />;
        case "Equipment": return <Forklift className="h-4 w-4" />;
        default: return <AlertCircle className="h-4 w-4" />;
    }
}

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

export default function AlertsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertCircle /> Alerts
        </CardTitle>
        <CardDescription>
          Urgent action items for the warehouse.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>Details</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Severity</TableHead>
              <TableHead>Timestamp</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {alerts.map((alert) => (
              <TableRow key={alert.id} className={alert.status === 'New' ? 'bg-primary/5' : ''}>
                <TableCell className="font-medium flex items-center gap-2">
                  {getIcon(alert.type)} {alert.type}
                </TableCell>
                <TableCell>{alert.details}</TableCell>
                <TableCell>{alert.location}</TableCell>
                <TableCell>{getSeverityBadge(alert.severity)}</TableCell>
                <TableCell>{alert.timestamp}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{alert.status}</Badge>
                </TableCell>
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
