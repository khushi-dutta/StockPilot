import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Video, Vibrate, Smartphone } from "lucide-react";

export default function ArVrTourPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Video /> AR/VR Store Tour
        </CardTitle>
        <CardDescription>
          Experience a virtual walkthrough of the store layout and product placement.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-center">
        <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-secondary mb-6">
            <Image
              src="https://placehold.co/1200x675.png"
              alt="AR/VR Tour Placeholder"
              data-ai-hint="vr walkthrough store"
              width={1200}
              height={675}
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <h2 className="text-4xl font-bold text-white">Virtual Tour Coming Soon</h2>
            </div>
        </div>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          Our immersive AR/VR experience is currently under development. Soon, you'll be able to virtually walk through the aisles, analyze shelf placements, and visualize store traffic flow from your device.
        </p>
        <div className="flex justify-center gap-4">
            <Button size="lg">
                <Vibrate className="mr-2" />
                Launch in VR (Unavailable)
            </Button>
            <Button size="lg" variant="outline">
                <Smartphone className="mr-2" />
                View in AR (Unavailable)
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
