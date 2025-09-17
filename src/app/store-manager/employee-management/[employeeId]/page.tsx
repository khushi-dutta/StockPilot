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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalendarCheck, CheckCircle, Clock, DollarSign, Download, Edit, Phone, Mail, User, Wallet, XCircle } from "lucide-react";
  
// Mock Data - In a real app, you'd fetch this based on params.employeeId
const employees = [
    { id: "EMP-001", name: "Priya Sharma", role: "Cashier", status: "Active", shift: "Morning", phone: "9876543210", email: "priya.s@example.com" },
    { id: "EMP-002", name: "Rohan Kumar", role: "Stocker", status: "Active", shift: "Afternoon", phone: "9876543211", email: "rohan.k@example.com" },
    { id: "EMP-003", name: "Sunita Gupta", role: "Janitor", status: "On Leave", shift: "Night", phone: "9876543212", email: "sunita.g@example.com" },
    { id: "EMP-004", name: "Amit Singh", role: "Cashier", status: "Active", shift: "Morning", phone: "9876543213", email: "amit.s@example.com" },
    { id: "EMP-005", name: "Vikram Mehta", role: "Manager", status: "Active", shift: "Day", phone: "9876543214", email: "vikram.m@example.com" },
    { id: "EMP-006", name: "Anjali Reddy", role: "Security", status: "Active", shift: "Night", phone: "9876543215", email: "anjali.r@example.com" },
];

const attendanceData = [
    { employeeId: "EMP-001", date: "2024-07-30", status: "Present", checkIn: "08:55 AM", checkOut: "05:05 PM" },
    { employeeId: "EMP-001", date: "2024-07-29", status: "Present", checkIn: "09:00 AM", checkOut: "05:00 PM" },
    { employeeId: "EMP-001", date: "2024-07-28", status: "Absent", checkIn: "-", checkOut: "-" },
    { employeeId: "EMP-002", date: "2024-07-30", status: "Present", checkIn: "12:01 PM", checkOut: "08:00 PM" },
    { employeeId: "EMP-002", date: "2024-07-29", status: "Present", checkIn: "12:05 PM", checkOut: "08:02 PM" },
    { employeeId: "EMP-003", date: "2024-07-30", status: "On Leave", checkIn: "-", checkOut: "-" },
    { employeeId: "EMP-003", date: "2024-07-29", status: "On Leave", checkIn: "-", checkOut: "-" },
    { employeeId: "EMP-004", date: "2024-07-30", status: "Present", checkIn: "08:58 AM", checkOut: "05:01 PM" },
    { employeeId: "EMP-004", date: "2024-07-29", status: "Present", checkIn: "09:02 AM", checkOut: "05:03 PM" },
    { employeeId: "EMP-005", date: "2024-07-30", status: "Present", checkIn: "09:00 AM", checkOut: "06:00 PM" },
    { employeeId: "EMP-005", date: "2024-07-29", status: "Present", checkIn: "09:00 AM", checkOut: "06:00 PM" },
    { employeeId: "EMP-006", date: "2024-07-30", status: "Present", checkIn: "10:00 PM", checkOut: "06:00 AM" },
    { employeeId: "EMP-006", date: "2024-07-29", status: "Absent", checkIn: "-", checkOut: "-" },
];

const salaryData = [
    { employeeId: "EMP-001", id: "PAY-001", amount: "₹25,000.00", payDate: "2024-07-30", status: "Paid" },
    { employeeId: "EMP-001", id: "PAY-001-2", amount: "₹25,000.00", payDate: "2024-06-30", status: "Paid" },
    { employeeId: "EMP-002", id: "PAY-002", amount: "₹28,000.00", payDate: "2024-07-30", status: "Paid" },
    { employeeId: "EMP-003", id: "PAY-003", amount: "₹22,000.00", payDate: "2024-07-30", status: "Paid" },
    { employeeId: "EMP-004", id: "PAY-004", amount: "₹25,000.00", payDate: "2024-07-30", status: "Paid" },
    { employeeId: "EMP-005", id: "PAY-005", amount: "₹60,000.00", payDate: "2024-07-30", status: "Paid" },
    { employeeId: "EMP-006", id: "PAY-006", amount: "₹35,000.00", payDate: "2024-07-30", status: "Paid" },
];

const getStatusBadge = (status: string) => {
    switch (status) {
      case "Present":
        return <Badge className="bg-green-500 text-white"><CheckCircle className="mr-1 h-3 w-3" /> Present</Badge>;
      case "Absent":
        return <Badge variant="destructive"><XCircle className="mr-1 h-3 w-3" /> Absent</Badge>;
      case "On Leave":
        return <Badge variant="secondary" className="bg-yellow-400 text-black">On Leave</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
};

const getPaymentStatusBadge = (status: string) => {
    switch (status) {
        case 'Paid':
            return <Badge className="bg-green-500 text-white"><CheckCircle className="mr-1 h-3 w-3" /> Paid</Badge>;
        case 'Pending':
            return <Badge className="bg-yellow-500 text-black"><Clock className="mr-1 h-3 w-3" /> Pending</Badge>;
        default:
            return <Badge>{status}</Badge>
    }
}
  
export default function EmployeeProfilePage({ params }: { params: { employeeId: string } }) {
    const employee = employees.find(e => e.id === params.employeeId);
    const employeeAttendance = attendanceData.filter(a => a.employeeId === params.employeeId);
    const employeeSalary = salaryData.filter(s => s.employeeId === params.employeeId);

    if (!employee) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Employee Not Found</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>The requested employee could not be found.</p>
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="space-y-6">
            {/* Employee Details Card */}
            <Card>
                <CardHeader className="flex flex-row justify-between items-start">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-20 w-20 border">
                            <AvatarImage src={`https://placehold.co/100x100.png`} data-ai-hint="person portrait" />
                            <AvatarFallback>{employee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-3xl">{employee.name}</CardTitle>
                            <CardDescription className="text-lg">{employee.role}</CardDescription>
                            <Badge variant={employee.status === "Active" ? "default" : "secondary"} className={`mt-2 ${employee.status === "Active" ? "bg-green-500 text-white" : ""}`}>{employee.status}</Badge>
                        </div>
                    </div>
                    <Button variant="outline"><Edit className="mr-2 h-4 w-4" /> Edit Profile</Button>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span><span className="font-semibold">ID:</span> {employee.id}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <span>{employee.phone}</span>
                        </div>
                         <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <span>{employee.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span><span className="font-semibold">Shift:</span> {employee.shift}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Attendance Card */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><CalendarCheck /> Attendance</CardTitle>
                        <CardDescription>Recent attendance history.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Check-in</TableHead>
                                    <TableHead>Check-out</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {employeeAttendance.map((record) => (
                                <TableRow key={record.date}>
                                    <TableCell>{record.date}</TableCell>
                                    <TableCell>{record.checkIn}</TableCell>
                                    <TableCell>{record.checkOut}</TableCell>
                                    <TableCell>{getStatusBadge(record.status)}</TableCell>
                                </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
                
                {/* Salary Card */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Wallet /> Salary</CardTitle>
                        <CardDescription>Recent payment history.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Pay Date</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Payslip</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {employeeSalary.map(payment => (
                                    <TableRow key={payment.id}>
                                        <TableCell>{payment.payDate}</TableCell>
                                        <TableCell className="font-medium">{payment.amount}</TableCell>
                                        <TableCell>{getPaymentStatusBadge(payment.status)}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="outline" size="sm">
                                                <Download className="mr-1 h-3 w-3" /> View
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
