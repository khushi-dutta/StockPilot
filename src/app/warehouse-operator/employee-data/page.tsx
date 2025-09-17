'use client';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Users, Forklift, Package, CheckCircle, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";


const employees = [
    { id: "WO-012", name: "Sanjay Verma", role: "Forklift Operator", status: "Active", certification: "FL-CERT-2025", zone: "A" },
    { id: "WO-015", name: "Meera Iyer", role: "Packer", status: "Active", certification: "N/A", zone: "B" },
    { id: "WO-021", name: "Deepak Patel", role: "Packer", status: "Active", certification: "N/A", zone: "A" },
    { id: "WO-008", name: "Rajesh Singh", role: "Forklift Operator", status: "On Break", certification: "FL-CERT-2024", zone: "C" },
    { id: "WO-034", name: "Pooja Gupta", role: "Receiving Clerk", status: "Active", certification: "N/A", zone: "Dock" },
    { id: "WO-022", name: "Kavita Rao", role: "Packer", status: "Active", certification: "N/A", zone: "C" },
];

const getRoleIcon = (role: string) => {
    if (role.includes("Forklift")) return <Forklift className="h-4 w-4" />;
    if (role.includes("Packer")) return <Package className="h-4 w-4" />;
    return <Users className="h-4 w-4" />;
}

export default function EmployeeDataPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const filteredEmployees = employees
    .filter(emp => {
      if (roleFilter === "all") return true;
      return emp.role.toLowerCase().includes(roleFilter);
    })
    .filter(emp =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.zone.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users /> Employee Data
        </CardTitle>
        <CardDescription>
          Manage data for staff currently on-duty.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center mb-4">
            <div className="flex gap-4">
                <Input 
                  placeholder="Search by name, ID, zone..." 
                  className="w-64"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
                <Select value={roleFilter} onValueChange={setRoleFilter}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by Role" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Roles</SelectItem>
                        <SelectItem value="forklift operator">Forklift Operator</SelectItem>
                        <SelectItem value="packer">Packer</SelectItem>
                        <SelectItem value="receiving clerk">Receiving Clerk</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <Card className="p-4 text-center">
                <p className="text-sm text-muted-foreground">Active Staff</p>
                <p className="text-2xl font-bold">{employees.filter(e => e.status === "Active").length}</p>
            </Card>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Current Zone</TableHead>
              <TableHead>Certification</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEmployees.map((emp) => (
              <TableRow key={emp.id}>
                <TableCell className="font-mono">{emp.id}</TableCell>
                <TableCell className="font-medium">{emp.name}</TableCell>
                <TableCell className="flex items-center gap-2">{getRoleIcon(emp.role)} {emp.role}</TableCell>
                <TableCell>{emp.zone}</TableCell>
                <TableCell>{emp.certification}</TableCell>
                <TableCell>
                    <Badge className={emp.status === 'Active' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-black'}>
                        {emp.status}
                    </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
