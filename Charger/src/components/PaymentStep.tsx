import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";
import { useToast } from "@/hooks/use-toast";
import QRCode from "qrcode";

interface PaymentStepProps {
  onFinishPayment: () => void;
  onBack: () => void;
}

export const PaymentStep = ({ onFinishPayment, onBack }: PaymentStepProps) => {
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null);
  const [qrCode, setQrCode] = useState<string>("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    if (paymentMethod === "UPI") {
      // Generate random UPI ID for QR code
      const randomUpiId = `merchant${Math.floor(Math.random() * 10000)}@upi`;
      const amount = (Math.random() * 500 + 100).toFixed(2);
      const upiString = `upi://pay?pa=${randomUpiId}&pn=EV%20Charging&am=${amount}&cu=INR`;
      
      QRCode.toDataURL(upiString, { width: 300 })
        .then(url => setQrCode(url))
        .catch(err => console.error(err));
    }
  }, [paymentMethod]);

  const handlePaymentSelection = (method: string) => {
    setPaymentMethod(method);
  };

  const handleCompletePayment = () => {
    if (paymentMethod === "Card") {
      if (!cardNumber || !expiry || !cvv) {
        toast({
          title: "Error",
          description: "Please fill in all card details",
          variant: "destructive",
        });
        return;
      }
    }

    toast({
      title: "Payment Successful ✅",
      description: `Payment completed via ${paymentMethod}`,
    });
    onFinishPayment();
  };

  if (paymentMethod === "UPI") {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center p-6 relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setPaymentMethod(null)}
            className="absolute top-4 left-4 z-10 hover:bg-background/80"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <CardTitle className="text-xl font-bold mb-4">📲 Scan QR Code to Pay</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <p className="text-muted-foreground">
                Open your UPI app (Google Pay, PhonePe, Paytm) and scan the QR code below
              </p>
              
              {qrCode && (
                <div className="flex justify-center">
                  <img src={qrCode} alt="UPI QR Code" className="border-4 border-primary/20 rounded-lg" />
                </div>
              )}

              <Button 
                onClick={handleCompletePayment}
                className="w-full"
              >
                I have completed the payment
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (paymentMethod === "Card") {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center p-6 relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setPaymentMethod(null)}
            className="absolute top-4 left-4 z-10 hover:bg-background/80"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <CardTitle className="text-xl font-bold mb-4">💳 Enter Card Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cardNumber">Card Number</Label>
                <Input
                  id="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  maxLength={19}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input
                    id="expiry"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    maxLength={5}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    type="password"
                    placeholder="123"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    maxLength={3}
                  />
                </div>
              </div>

              <Button 
                onClick={handleCompletePayment}
                className="w-full mt-6"
              >
                Complete Payment
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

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
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-xl font-bold mb-4">💳 Complete Payment</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-6 text-muted-foreground">
            Charging session has ended. Please choose a payment method to continue.
          </p>
          
          <div className="flex flex-col gap-3">
            <Button 
              onClick={() => handlePaymentSelection('UPI')}
              className="px-6 py-3 font-semibold"
            >
              📲 UPI (Google Pay / PhonePe / Paytm)
            </Button>
            <Button 
              onClick={() => handlePaymentSelection('Card')}
              className="px-6 py-3 font-semibold"
            >
              💳 Credit / Debit Card
            </Button>
            <Button 
              onClick={handleCompletePayment}
              className="px-6 py-3 font-semibold"
            >
              👛 Wallet
            </Button>
            <Button 
              onClick={handleCompletePayment}
              className="px-6 py-3 font-semibold"
            >
              💵 Cash
            </Button>
            <Button 
              variant="outline" 
              onClick={onBack}
              className="px-6 py-3"
            >
              ← Back to Dashboard
            </Button>
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
};