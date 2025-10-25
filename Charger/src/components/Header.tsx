import { ThemeToggle } from "@/components/ThemeToggle";
import evAstraLogo from "@/assets/ev-astra-logo.png";

export const Header = () => {
  return (
    <header className="relative p-4 bg-card shadow-card-electric border-b border-border flex items-center justify-center">
      <div className="flex flex-col items-center gap-1">
        <img src={evAstraLogo} alt="EV Astra" className="h-36 w-36" />
        <p className="text-sm text-muted-foreground font-medium">Where Speed Meets Power!!</p>
      </div>
      <div className="absolute right-4">
        <ThemeToggle />
      </div>
    </header>
  );
};
