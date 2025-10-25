import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";

interface ChargerStepProps {
  onContinue: () => void;
  onBack: () => void;
}

export const ChargerStep = ({ onContinue, onBack }: ChargerStepProps) => {
  const handleNotConnected = () => {
    alert('Please connect the charger before starting ⚡');
  };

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
      <Card className="w-full max-w-md bg-gradient-feature-4 shadow-card-electric border-border">
        <CardHeader className="text-center">
          <CardTitle className="text-xl font-bold mb-4">🔌 Charger Connection</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-6 text-muted-foreground">
            Please confirm if the charger is connected to your vehicle.
          </p>
          <div className="flex justify-center gap-4 mb-4">
            <Button 
              onClick={onContinue}
              className="px-6 py-3 font-semibold"
            >
              ✅ Yes, Connected
            </Button>
            <Button 
              onClick={handleNotConnected}
              variant="destructive"
              className="px-6 py-3 font-semibold"
            >
              ❌ Not Connected
            </Button>
          </div>
          <div className="flex justify-center">
            <Button 
              variant="outline" 
              onClick={onBack}
              className="px-6 py-2"
            >
              ← Back
            </Button>
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
};