import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";
import { Map } from "lucide-react";

export default function WarehouseMapPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Map /> Warehouse Map</CardTitle>
        <CardDescription>Live heat-map of activity and forklift locations.</CardDescription>
      </CardHeader>
      <CardContent>
        <Image 
          src="https://placehold.co/1200x800.png"
          width={1200}
          height={800}
          alt="Warehouse Map"
          data-ai-hint="warehouse layout"
          className="rounded-md w-full h-auto"
        />
      </CardContent>
    </Card>
  );
}
