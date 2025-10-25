import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export const ThemeToggle = () => {
  const { setTheme, theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button className="fixed top-4 right-4 z-50 px-4 py-2 rounded-xl bg-yellow-400 text-black font-bold shadow-lg">
        ☀️ Light Mode
      </button>
    );
  }

  const isDark = theme === "dark";

  return (
    <div className="fixed top-4 right-4 flex items-center space-x-2 z-50">
      <span className="text-sm text-foreground">Light</span>
      <label className="relative inline-flex items-center cursor-pointer">
        <input 
          type="checkbox" 
          className="sr-only peer" 
          checked={isDark}
          onChange={() => setTheme(isDark ? "light" : "dark")}
        />
        <div className={`w-14 h-8 rounded-full peer transition-colors duration-300 ${
          isDark 
            ? 'bg-blue-600' 
            : 'bg-gray-300'
        }`}>
          <span className={`absolute left-1 top-1 w-6 h-6 rounded-full transition-all duration-300 flex items-center justify-center ${
            isDark 
              ? 'translate-x-6 bg-blue-400' 
              : 'translate-x-0 bg-yellow-400'
          }`}>
            <span className="text-white text-xs">
              {isDark ? '🌙' : '☀️'}
            </span>
          </span>
        </div>
      </label>
      <span className="text-sm text-foreground">Dark</span>
    </div>
  );
};