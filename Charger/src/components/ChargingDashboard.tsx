import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Battery, Clock, Zap, QrCode, StopCircle, Smartphone, ArrowLeft } from "lucide-react";
import { evData } from "@/types/ev-data";
import { useToast } from "@/hooks/use-toast";
import QRCode from "qrcode";
import { Header } from "@/components/Header";

interface ChargingDashboardProps {
  vehicleType: string;
  brand: string;
  model: string;
  onStopCharging: () => void;
  onBack: () => void;
}

export const ChargingDashboard = ({ vehicleType, brand, model, onStopCharging, onBack }: ChargingDashboardProps) => {
  const [batteryLevel, setBatteryLevel] = useState(65);
  const [isCharging, setIsCharging] = useState(true);
  const qrCodeRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  
  const vehicleData = evData[vehicleType]?.[brand]?.[model];

  useEffect(() => {
    // Generate QR Code
    if (qrCodeRef.current) {
      qrCodeRef.current.innerHTML = "";
      QRCode.toCanvas(qrCodeRef.current, "https://smartevcharging.app/disconnect", {
        width: 120,
        margin: 1,
        color: {
          dark: "#16a34a",
          light: "#ffffff"
        }
      });
    }
  }, []);

  useEffect(() => {
    // Simulate charging progress
    if (isCharging && batteryLevel < 100) {
      const interval = setInterval(() => {
        setBatteryLevel(prev => {
          const newLevel = Math.min(prev + 5, 100);
          if (newLevel >= 100) {
            setIsCharging(false);
            toast({
              title: "Charging Complete",
              description: "Your vehicle is fully charged! Redirecting to payment...",
            });
            setTimeout(() => onStopCharging(), 2000);
          }
          return newLevel;
        });
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isCharging, batteryLevel, toast, onStopCharging]);

  const handleStopCharging = () => {
    setIsCharging(false);
    toast({
      title: "Charging Stopped",
      description: "Charging session has been stopped successfully.",
    });
    onStopCharging();
  };

  const estimatedTimeRemaining = Math.ceil((100 - batteryLevel) / 10 * 30); // Rough estimate in minutes

  return (
    <div className="min-h-screen flex flex-col">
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
      <div className="w-full max-w-lg space-y-6">
        <Card className="bg-gradient-card shadow-card-electric border-border">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-xl font-bold flex items-center justify-center gap-2">
              <Battery className="w-6 h-6 text-electric" />
              Charging Dashboard
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              {brand} {model} • {vehicleData?.port} Port
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Battery Status */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-medium">Current Battery</span>
                <span className="text-2xl font-bold text-electric">{batteryLevel}%</span>
              </div>
              <Progress 
                value={batteryLevel} 
                className="h-4 bg-secondary"
              />
              <div className="flex items-center justify-center gap-1 text-sm">
                {isCharging ? (
                  <>
                    <Zap className="w-4 h-4 text-electric electric-pulse" />
                    <span className="text-electric font-medium">Charging Active</span>
                  </>
                ) : (
                  <span className="text-muted-foreground">Charging Stopped</span>
                )}
              </div>
            </div>

            {/* Charging Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center space-y-1">
                <Clock className="w-5 h-5 text-battery-yellow mx-auto" />
                <p className="text-sm text-muted-foreground">Time Remaining</p>
                <p className="font-bold text-battery-yellow">
                  {isCharging ? `${estimatedTimeRemaining}min` : "Complete"}
                </p>
              </div>
              <div className="text-center space-y-1">
                <Zap className="w-5 h-5 text-charging-blue mx-auto" />
                <p className="text-sm text-muted-foreground">Charging Speed</p>
                <p className="font-bold text-charging-blue">
                  {vehicleData?.dc || "2h"} (DC)
                </p>
              </div>
            </div>

            {/* Cost & Port Info */}
            <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-background/30 border border-border">
              <div>
                <p className="text-sm text-muted-foreground">Port Type</p>
                <Badge variant="secondary">{vehicleData?.port}</Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Estimated Cost</p>
                <p className="font-bold text-green-400">₹120</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* QR Code Section */}
        <Card className="bg-gradient-card border-border">
          <CardContent className="p-6 text-center space-y-4">
            <div className="flex items-center justify-center gap-2">
              <QrCode className="w-5 h-5 text-electric" />
              <h3 className="text-lg font-semibold">Secure Disconnect</h3>
            </div>
            <div className="flex justify-center">
              <div 
                ref={qrCodeRef} 
                className="p-3 bg-white rounded-xl shadow-lg"
              />
            </div>
            <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
              <Smartphone className="w-4 h-4" />
              <span>Scan QR code to stop charging</span>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button 
            variant="outline" 
            size="lg" 
            className="flex-1"
            onClick={onBack}
            disabled={isCharging}
          >
            ← Back
          </Button>
          <Button 
            variant="stop" 
            size="lg" 
            className="flex-1 flex items-center gap-2"
            onClick={handleStopCharging}
            disabled={!isCharging}
          >
            <StopCircle className="w-5 h-5" />
            {isCharging ? "Stop Charging" : "Charging Stopped"}
          </Button>
        </div>
      </div>
      </div>
    </div>
  );
};