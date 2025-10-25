import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lock, Phone, Shield, ArrowLeft, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Header } from "@/components/Header";

interface LoginStepProps {
  onContinue: () => void;
  onBack: () => void;
}

export const LoginStep = ({ onContinue, onBack }: LoginStepProps) => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginMethod, setLoginMethod] = useState<"phone" | "email">("phone");
  const { toast } = useToast();

  const handleContinue = () => {
    if (loginMethod === "phone") {
      if (!phone || !otp) {
        toast({
          title: "Missing Information",
          description: "Please enter both phone number and OTP",
          variant: "destructive",
        });
        return;
      }

      if (phone.length !== 10) {
        toast({
          title: "Invalid Phone Number",
          description: "Phone number must be exactly 10 digits",
          variant: "destructive",
        });
        return;
      }

      if (otp.length !== 6) {
        toast({
          title: "Invalid OTP",
          description: "OTP must be exactly 6 digits",
          variant: "destructive",
        });
        return;
      }
    } else {
      if (!email || !password) {
        toast({
          title: "Missing Information",
          description: "Please enter both email and password",
          variant: "destructive",
        });
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        toast({
          title: "Invalid Email",
          description: "Please enter a valid email address",
          variant: "destructive",
        });
        return;
      }

      if (password.length < 6) {
        toast({
          title: "Invalid Password",
          description: "Password must be at least 6 characters",
          variant: "destructive",
        });
        return;
      }
    }
    
    toast({
      title: "Login Successful",
      description: "Welcome to EV Astra Charging!",
    });
    
    onContinue();
  };

  const handleSendOtp = () => {
    if (!phone || phone.length !== 10) {
      toast({
        title: "Invalid Phone Number",
        description: "Please enter a valid 10-digit phone number",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "OTP Sent",
      description: "A 6-digit OTP has been sent to your phone",
    });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    if (value.length <= 10) {
      setPhone(value);
    }
  };

  const handleOtpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    if (value.length <= 6) {
      setOtp(value);
    }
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
      <Card className="w-full max-w-md bg-gradient-card shadow-card-electric border-border">
        <CardHeader className="text-center space-y-2">
          <div className="flex items-center justify-center mb-2">
            <Lock className="w-8 h-8 text-electric" />
          </div>
          <CardTitle className="text-xl font-bold flex items-center justify-center gap-2">
            🔑 Secure Login
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Choose your preferred authentication method
          </p>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <Tabs defaultValue="phone" className="w-full" onValueChange={(value) => setLoginMethod(value as "phone" | "email")}>
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="phone" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone
              </TabsTrigger>
              <TabsTrigger value="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="phone" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Phone Number
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter 10-digit number"
                    value={phone}
                    onChange={handlePhoneChange}
                    maxLength={10}
                    className="bg-background/50 border-border flex-1"
                  />
                  <Button 
                    variant="outline" 
                    onClick={handleSendOtp}
                    className="whitespace-nowrap"
                  >
                    Send OTP
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="otp" className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  OTP Code
                </Label>
                <Input
                  id="otp"
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={handleOtpChange}
                  maxLength={6}
                  className="bg-background/50 border-border"
                />
                <p className="text-xs text-muted-foreground">
                  OTP will be sent via SMS to your phone
                </p>
              </div>
            </TabsContent>
            
            <TabsContent value="email" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-background/50 border-border"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-background/50 border-border"
                />
                <p className="text-xs text-muted-foreground">
                  Password must be at least 6 characters
                </p>
              </div>
            </TabsContent>
          </Tabs>
          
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
          
          <div className="text-center">
            <p className="text-xs text-muted-foreground">
              🔒 Secure authentication with industry-standard encryption
            </p>
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
};