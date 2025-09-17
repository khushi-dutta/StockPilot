
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Route, Clock, Milestone, Leaf, Bot, Navigation, Truck, Zap } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

export default function RouteOptimizationPage() {
  const [optimizeFor, setOptimizeFor] = useState<'speed' | 'eco'>('speed');

  const routeData = {
    speed: {
      time: "45 min",
      distance: "28 km",
      carbonSaved: "0 kg",
      traffic: "Light",
      suggestion: "The Outer Ring Road is recommended to avoid downtown congestion. No major delays reported. This route is 12% faster than the standard route at this time.",
    },
    eco: {
      time: "55 min",
      distance: "26 km",
      carbonSaved: "1.2 kg CO₂",
      traffic: "Light",
      suggestion: "This eco-friendly route avoids steep inclines and minimizes idle time by using roads with synchronized traffic signals. It's slightly longer but saves significant fuel.",
    }
  };

  const currentRoute = routeData[optimizeFor];
  const vehicle = {
    id: "V-EV01",
    type: "Electric Van",
    load: "75% Full"
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
                <CardTitle className="flex items-center gap-2"><Route /> Eco-Friendly Last-Mile Optimizer</CardTitle>
                <div className="flex items-center space-x-2">
                    <Label htmlFor="optimize-toggle" className={optimizeFor === 'eco' ? 'text-primary font-semibold' : ''}>Lowest Carbon</Label>
                    <Switch
                        id="optimize-toggle"
                        checked={optimizeFor === 'speed'}
                        onCheckedChange={(checked) => setOptimizeFor(checked ? 'speed' : 'eco')}
                    />
                    <Label htmlFor="optimize-toggle" className={optimizeFor === 'speed' ? 'text-primary font-semibold' : ''}>Fastest Time</Label>
                </div>
            </div>
            <CardDescription>AI-powered route planning for outbound shipments, optimized for your priority.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-secondary">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122437.87114652157!2d78.35999865820313!3d17.424912100000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb972a9e33527b%3A0x6b528e50b1049383!2sJubilee%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1717698574895!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                ></iframe>
                 <div className="absolute top-4 left-4 bg-background/80 p-4 rounded-lg shadow-lg">
                    <h3 className="font-bold">Shipment: SHIP-8433</h3>
                    <p className="text-sm text-muted-foreground">Destination: City Center Store</p>
                </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-1 space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Route Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-5 w-5" />
                        <span>Est. Time</span>
                    </div>
                    <span className="font-bold text-lg">{currentRoute.time}</span>
                </div>
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Milestone className="h-5 w-5" />
                        <span>Distance</span>
                    </div>
                    <span className="font-bold text-lg">{currentRoute.distance}</span>
                </div>
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Leaf className="h-5 w-5" />
                        <span>Est. Carbon Saved</span>
                    </div>
                    <span className="font-bold text-lg text-green-500">{currentRoute.carbonSaved}</span>
                </div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Truck /> Assigned Vehicle</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <div className="flex items-center justify-between">
                    <span className="font-medium">{vehicle.type}</span>
                    <Badge variant="secondary" className="flex items-center gap-1"><Zap className="h-3 w-3 text-yellow-400"/> {vehicle.id}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">Current Load: {vehicle.load}</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Bot /> AI Suggestion</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm">
                   {currentRoute.suggestion}
                </p>
            </CardContent>
            <CardFooter className="flex gap-2">
                <Button className="w-full">
                    <Navigation className="mr-2" /> Start Navigation
                </Button>
            </CardFooter>
        </Card>
      </div>
    </div>
  );
}
