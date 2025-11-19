import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lock } from "lucide-react";
import { toast } from "sonner";

interface PinModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (pin: string) => void;
  mode: "set" | "verify";
  title: string;
}

export const PinModal = ({ open, onOpenChange, onSubmit, mode, title }: PinModalProps) => {
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");

  const handleSubmit = () => {
    if (mode === "set") {
      if (pin.length !== 6 || !/^\d+$/.test(pin)) {
        toast.error("PIN must be exactly 6 digits");
        return;
      }
      if (pin !== confirmPin) {
        toast.error("PINs do not match");
        return;
      }
    } else {
      if (pin.length !== 6) {
        toast.error("Please enter a 6-digit PIN");
        return;
      }
    }
    
    onSubmit(pin);
    setPin("");
    setConfirmPin("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-primary" />
            {title}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">
              {mode === "set" ? "Enter 6-digit PIN" : "Enter PIN"}
            </label>
            <Input
              type="password"
              maxLength={6}
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
              placeholder="000000"
              className="text-center text-2xl tracking-widest"
              autoFocus
            />
          </div>
          
          {mode === "set" && (
            <div className="space-y-2">
              <label className="text-sm font-medium">Confirm PIN</label>
              <Input
                type="password"
                maxLength={6}
                value={confirmPin}
                onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ""))}
                placeholder="000000"
                className="text-center text-2xl tracking-widest"
              />
            </div>
          )}
          
          <Button onClick={handleSubmit} className="w-full">
            {mode === "set" ? "Set PIN" : "Unlock"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
