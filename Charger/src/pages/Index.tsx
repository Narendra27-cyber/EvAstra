import { useState } from "react";
import { LandingPage } from "@/components/LandingPage";
import { LoginStep } from "@/components/LoginStep";
import { VehicleStep } from "@/components/VehicleStep";
import { ModelStep } from "@/components/ModelStep";
import { StationsStep } from "@/components/StationsStep";
import { ChargerStep } from "@/components/ChargerStep";
import { StartChargingStep } from "@/components/StartChargingStep";
import { ChargingDashboard } from "@/components/ChargingDashboard";
import { PaymentStep } from "@/components/PaymentStep";
import { ThemeToggle } from "@/components/ThemeToggle";
import bgImage from "@/assets/ev-charging-background.jpg";

type Step = "landing" | "login" | "vehicle" | "model" | "stations" | "charger" | "startCharging" | "dashboard" | "payment";

const Index = () => {
  const [currentStep, setCurrentStep] = useState<Step>("landing");
  const [vehicleType, setVehicleType] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");

  const goBack = () => {
    switch (currentStep) {
      case "login":
        setCurrentStep("landing");
        break;
      case "vehicle":
        setCurrentStep("login");
        break;
      case "model":
        setCurrentStep("vehicle");
        break;
      case "stations":
        setCurrentStep("model");
        break;
      case "charger":
        setCurrentStep("stations");
        break;
      case "startCharging":
        setCurrentStep("charger");
        break;
      case "dashboard":
        setCurrentStep("startCharging");
        break;
      case "payment":
        setCurrentStep("dashboard");
        break;
      default:
        break;
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case "landing":
        return <LandingPage onGetStarted={() => setCurrentStep("login")} />;
      
      case "login":
        return <LoginStep onContinue={() => setCurrentStep("vehicle")} onBack={goBack} />;
      
      case "vehicle":
        return (
          <VehicleStep 
            onContinue={(type) => {
              setVehicleType(type);
              setCurrentStep("model");
            }} 
            onBack={goBack}
          />
        );
      
      case "model":
        return (
          <ModelStep 
            vehicleType={vehicleType}
            onContinue={(selectedBrand, selectedModel) => {
              setBrand(selectedBrand);
              setModel(selectedModel);
              setCurrentStep("stations");
            }} 
            onBack={goBack}
          />
        );
      
      case "stations":
        return <StationsStep onContinue={() => setCurrentStep("charger")} onBack={goBack} />;
      
      case "charger":
        return <ChargerStep onContinue={() => setCurrentStep("startCharging")} onBack={goBack} />;
      
      case "startCharging":
        return <StartChargingStep onStartCharging={() => setCurrentStep("dashboard")} onBack={goBack} />;
      
      case "dashboard":
        return (
          <ChargingDashboard 
            vehicleType={vehicleType}
            brand={brand}
            model={model}
            onStopCharging={() => setCurrentStep("payment")}
            onBack={goBack}
          />
        );
      
      case "payment":
        return <PaymentStep onFinishPayment={() => setCurrentStep("vehicle")} onBack={goBack} />;
      
      default:
        return <LandingPage onGetStarted={() => setCurrentStep("login")} />;
    }
  };

  return (
    <div 
      className="min-h-screen bg-background bg-cover bg-center bg-fixed relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-background/70"></div>
      <div className="relative z-10">
        {currentStep !== "landing" && <ThemeToggle />}
        {renderCurrentStep()}
      </div>
    </div>
  );
};

export default Index;
