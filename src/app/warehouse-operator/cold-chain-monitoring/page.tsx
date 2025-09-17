import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Thermometer } from "lucide-react";

export default function ColdChainMonitoringPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Thermometer /> Cold Chain Monitoring</CardTitle>
        <CardDescription>Real-time temperature status for all cold storage units.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Freezer #1</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-between items-center">
                        <span className="text-3xl font-bold">-18.2°C</span>
                        <span className="text-sm text-green-500 font-medium">Stable</span>
                    </div>
                    <Progress value={10} className="mt-2" />
                    <p className="text-xs text-muted-foreground mt-1">Safe range: -25°C to -15°C</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Freezer #2</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-between items-center">
                        <span className="text-3xl font-bold">-17.9°C</span>
                        <span className="text-sm text-green-500 font-medium">Stable</span>
                    </div>
                    <Progress value={12} className="mt-2" />
                    <p className="text-xs text-muted-foreground mt-1">Safe range: -25°C to -15°C</p>
                </CardContent>
            </Card>
             <Card className="border-red-500">
                <CardHeader>
                    <CardTitle>Freezer #3</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-between items-center">
                        <span className="text-3xl font-bold text-red-500">-14.5°C</span>
                        <span className="text-sm text-red-500 font-medium">Alert</span>
                    </div>
                    <Progress value={55} className="mt-2 [&>div]:bg-red-500" />
                    <p className="text-xs text-red-500 mt-1">Safe range: -25°C to -15°C</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Cooler #1</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-between items-center">
                        <span className="text-3xl font-bold">2.4°C</span>
                        <span className="text-sm text-green-500 font-medium">Stable</span>
                    </div>
                    <Progress value={74} className="mt-2" />
                    <p className="text-xs text-muted-foreground mt-1">Safe range: 0°C to 5°C</p>
                </CardContent>
            </Card>
        </div>
      </CardContent>
    </Card>
  );
}
