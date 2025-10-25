import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Car, Truck, Bike, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Header } from "@/components/Header";

interface VehicleStepProps {
  onContinue: (vehicleType: string) => void;
  onBack: () => void;
}

export const VehicleStep = ({
  onContinue,
  onBack
}: VehicleStepProps) => {
  const [vehicleType, setVehicleType] = useState("");
  const {
    toast
  } = useToast();
  const vehicleOptions = [{
    value: "2W",
    label: "2-Wheeler",
    icon: Bike,
    description: "Scooters & Motorcycles"
  }, {
    value: "3W",
    label: "3-Wheeler",
    icon: Car,
    description: "Auto Rickshaws"
  }, {
    value: "4W",
    label: "4-Wheeler",
    icon: Car,
    description: "Cars & SUVs"
  }, {
    value: "Truck",
    label: "Truck",
    icon: Truck,
    description: "Commercial Vehicles"
  }];
  const handleContinue = () => {
    if (!vehicleType) {
      toast({
        title: "Selection Required",
        description: "Please select your vehicle type",
        variant: "destructive"
      });
      return;
    }
    onContinue(vehicleType);
  };
  return <div className="min-h-screen flex flex-col">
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
      <Card className="w-full max-w-lg bg-gradient-feature-1 shadow-card-electric border-border">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-xl font-bold flex items-center justify-center gap-2">
            🚘 Select Vehicle Type
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Choose your vehicle category for optimized charging options
          </p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            {vehicleOptions.map(option => {
            const Icon = option.icon;
            return <button key={option.value} onClick={() => setVehicleType(option.value)} className={`p-4 rounded-xl border-2 transition-all duration-300 text-left space-y-2 ${vehicleType === option.value ? "border-electric bg-gradient-selected shadow-electric" : "border-border bg-gradient-feature-2 hover:border-electric/50 hover:shadow-electric/50"}`}>
                  <Icon className={`w-8 h-8 ${vehicleType === option.value ? "text-electric" : "text-muted-foreground"}`} />
                  <div>
                    <h3 className={`font-semibold ${vehicleType === option.value ? "text-electric" : "text-foreground"}`}>
                      {option.label}
                    </h3>
                    <p className="text-xs text-muted-foreground">{option.description}</p>
                  </div>
                </button>;
          })}
          </div>
          
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              size="lg" 
              className="flex-1"
              onClick={onBack}
            >
              ← Back
            </Button>
            <Button 
              variant="electric" 
              size="lg" 
              className="flex-1"
              onClick={handleContinue}
            >
              Continue →
            </Button>
          </div>
        </CardContent>
      </Card>
      </div>
    </div>;
};