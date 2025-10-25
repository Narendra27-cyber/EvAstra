import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Navigation, ExternalLink, ArrowLeft } from "lucide-react";
import { chargingStations } from "@/types/ev-data";
import { Header } from "@/components/Header";

interface StationsStepProps {
  onContinue: () => void;
  onBack: () => void;
}

export const StationsStep = ({ onContinue, onBack }: StationsStepProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 p-6 relative">
      {/* Back button in top left corner */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onBack}
        className="absolute top-4 left-4 z-10 hover:bg-background/80"
      >
        <ArrowLeft className="w-5 h-5" />
      </Button>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold text-electric flex items-center justify-center gap-2">
            <MapPin className="w-8 h-8" />
            Nearby Charging Stations
          </h2>
          <p className="text-muted-foreground">
            Select a charging station and navigate to start your charging session
          </p>
        </div>

        {/* Stations Grid */}
        <div className="grid gap-6">
          {chargingStations.map((station, index) => (
            <Card key={index} className="bg-gradient-feature-3 border-border shadow-card-electric hover:shadow-electric transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <h3 className="text-lg font-semibold text-foreground">
                      {station.name}
                    </h3>
                    <div className="flex items-center gap-4">
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-current text-yellow-500" />
                        {station.rating}
                      </Badge>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{station.loc}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">Available</Badge>
                      <Badge variant="outline">Fast Charging</Badge>
                      <Badge variant="outline">24/7</Badge>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button
                      variant="navigate"
                      onClick={() => window.open(station.link, "_blank")}
                      className="flex items-center gap-2"
                    >
                      <Navigation className="w-4 h-4" />
                      Navigate
                      <ExternalLink className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Continue Button */}
        <div className="flex gap-4 justify-center pt-6">
          <Button 
            variant="outline" 
            size="xl"
            onClick={onBack}
            className="shadow-card-electric"
          >
            ← Back
          </Button>
          <Button 
            variant="electric" 
            size="xl"
            onClick={onContinue}
            className="shadow-electric"
          >
            Go to Dashboard →
          </Button>
        </div>
        <p className="text-sm text-muted-foreground text-center mt-2">
          Proceed to start your charging session
        </p>
      </div>
      </div>
    </div>
  );
};