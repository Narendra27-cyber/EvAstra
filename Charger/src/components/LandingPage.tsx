import { Button } from "@/components/ui/button";
import { Zap, Car, MapPin, Smartphone } from "lucide-react";
import { Header } from "@/components/Header";

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage = ({
  onGetStarted
}: LandingPageProps) => {
  return <div className="min-h-screen flex flex-col">
      <Header />

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 space-y-12">
        {/* Hero Section */}
        <section className="text-center max-w-2xl mx-auto space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Smart EV Charging 
            <span className="text-electric block">Made Easy</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-lg mx-auto">
            Find, connect, and control your EV charging — all in one place.
          </p>
          <Button variant="hero" size="xl" onClick={onGetStarted} className="shadow-electric">
            Get Started →
          </Button>
        </section>

        {/* Features Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto w-full">
          <div className="bg-gradient-feature-1 p-6 rounded-2xl border border-border text-center space-y-3 hover:shadow-electric transition-all duration-300">
            <MapPin className="w-10 h-10 text-electric mx-auto" />
            <h3 className="text-lg font-semibold">Find Stations</h3>
            <p className="text-sm text-muted-foreground">Locate nearby charging stations with real-time availability</p>
          </div>
          
          <div className="bg-gradient-feature-2 p-6 rounded-2xl border border-border text-center space-y-3 hover:shadow-electric transition-all duration-300">
            <Car className="w-10 h-10 text-secondary mx-auto" />
            <h3 className="text-lg font-semibold">Vehicle Support</h3>
            <p className="text-sm text-muted-foreground">Compatible with all EV types from 2W to trucks</p>
          </div>
          
          <div className="bg-gradient-feature-3 p-6 rounded-2xl border border-border text-center space-y-3 hover:shadow-electric transition-all duration-300">
            <Zap className="w-10 h-10 text-electric-glow mx-auto" />
            <h3 className="text-lg font-semibold">Smart Charging</h3>
            <p className="text-sm text-muted-foreground">Optimized charging speeds and real-time monitoring</p>
          </div>
          
          <div className="bg-gradient-feature-4 p-6 rounded-2xl border border-border text-center space-y-3 hover:shadow-electric transition-all duration-300">
            <Smartphone className="w-10 h-10 text-charging-blue mx-auto" />
            <h3 className="text-lg font-semibold">QR Disconnect</h3>
            <p className="text-sm text-muted-foreground">Secure disconnect with QR code technology</p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="text-center py-4 bg-card text-muted-foreground text-sm border-t border-border">
        © 2025 EV Charging Finder | Secure Disconnect Enabled
      </footer>
    </div>;
};