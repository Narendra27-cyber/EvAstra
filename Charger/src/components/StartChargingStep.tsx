import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";

interface StartChargingStepProps {
  onStartCharging: () => void;
  onBack: () => void;
}

export const StartChargingStep = ({ onStartCharging, onBack }: StartChargingStepProps) => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center p-6 relative">
      {/* Back button in top left corner */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onBack}
        className="absolute top-4 left-4 z-10 hover:bg-background/80"
      >
        <ArrowLeft className="w-5 h-5" />
      </Button>
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-xl font-bold mb-4">⚡ Ready to Start Charging?</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="mb-6 text-muted-foreground">
            Your vehicle is connected and ready. Press the button below to begin charging.
          </p>
          <Button 
            onClick={onStartCharging}
            className="px-6 py-3 font-semibold w-full mb-3"
            variant="default"
          >
            🔋 Start Charging
          </Button>
          <Button 
            variant="outline" 
            onClick={onBack}
            className="w-full"
          >
            ← Back
          </Button>
        </CardContent>
      </Card>
      </div>
    </div>
  );
};