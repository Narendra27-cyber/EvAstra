import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { evData } from "@/types/ev-data";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";

interface ModelStepProps {
  vehicleType: string;
  onContinue: (brand: string, model: string) => void;
  onBack: () => void;
}

export const ModelStep = ({ vehicleType, onContinue, onBack }: ModelStepProps) => {
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const { toast } = useToast();

  const brands = vehicleType ? Object.keys(evData[vehicleType] || {}) : [];
  const models = brand && vehicleType ? Object.keys(evData[vehicleType][brand] || {}) : [];
  const selectedModelData = brand && model && vehicleType ? evData[vehicleType][brand][model] : null;

  useEffect(() => {
    setBrand("");
    setModel("");
  }, [vehicleType]);

  useEffect(() => {
    setModel("");
  }, [brand]);

  const handleContinue = () => {
    if (!brand || !model) {
      toast({
        title: "Selection Required",
        description: "Please select both brand and model",
        variant: "destructive",
      });
      return;
    }
    onContinue(brand, model);
  };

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
      <Card className="w-full max-w-lg bg-gradient-card shadow-card-electric border-border">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-xl font-bold flex items-center justify-center gap-2">
            🏷️ Choose Brand & Model
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Select your {vehicleType} specifications for optimal charging
          </p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="brand">Vehicle Brand</Label>
            <Select value={brand} onValueChange={setBrand}>
              <SelectTrigger className="bg-background/50 border-border">
                <SelectValue placeholder="-- Choose Brand --" />
              </SelectTrigger>
              <SelectContent>
                {brands.map((brandName) => (
                  <SelectItem key={brandName} value={brandName}>
                    {brandName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="model">Vehicle Model</Label>
            <Select value={model} onValueChange={setModel} disabled={!brand}>
              <SelectTrigger className="bg-background/50 border-border">
                <SelectValue placeholder="-- Choose Model --" />
              </SelectTrigger>
              <SelectContent>
                {models.map((modelName) => (
                  <SelectItem key={modelName} value={modelName}>
                    {modelName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {selectedModelData && (
            <div className="p-4 rounded-xl bg-background/30 border border-border space-y-3">
              <h4 className="font-semibold text-electric">Vehicle Specifications</h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Port: {selectedModelData.port}</Badge>
                <Badge variant="outline">AC: {selectedModelData.ac}</Badge>
                <Badge variant="outline">DC: {selectedModelData.dc}</Badge>
              </div>
            </div>
          )}
          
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
              disabled={!brand || !model}
            >
              Find Stations →
            </Button>
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
};