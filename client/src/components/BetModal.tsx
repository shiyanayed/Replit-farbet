import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";

export interface BetModalProps {
  isOpen: boolean;
  onClose: () => void;
  market: {
    question: string;
    username: string;
    odds: number;
    position: "yes" | "no";
  };
  onConfirm?: (amount: number) => void;
}

export function BetModal({ isOpen, onClose, market, onConfirm }: BetModalProps) {
  const [betAmount, setBetAmount] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const baseFee = 0.2;
  const amount = parseFloat(betAmount) || 0;
  const potentialWin = amount * market.odds;
  const withdrawalFee = potentialWin * 0.015;
  const netWin = potentialWin - withdrawalFee;
  const totalCost = amount + baseFee;

  const handleConfirm = async () => {
    if (amount <= 0) return;
    
    setIsProcessing(true);
    console.log(`Confirming bet: ${market.position.toUpperCase()} - $${amount}`);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    onConfirm?.(amount);
    setIsProcessing(false);
    setBetAmount("");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Place Your Bet</DialogTitle>
          <DialogDescription>{market.question}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Target User</span>
            <span className="font-semibold">@{market.username}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Your Position</span>
            <Badge variant={market.position === "yes" ? "default" : "secondary"}>
              {market.position.toUpperCase()}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Odds</span>
            <span className="font-mono font-bold text-lg">{market.odds.toFixed(2)}x</span>
          </div>

          <Separator />

          <div className="space-y-2">
            <Label htmlFor="bet-amount">Bet Amount (USD)</Label>
            <Input
              id="bet-amount"
              type="number"
              placeholder="0.00"
              value={betAmount}
              onChange={(e) => setBetAmount(e.target.value)}
              min="0"
              step="0.01"
              data-testid="input-bet-amount"
            />
            <p className="text-xs text-muted-foreground">
              Wallet Balance: <span className="font-mono">$500.00</span>
            </p>
          </div>

          <Separator />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Bet Amount</span>
              <span className="font-mono">${amount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Base Fee</span>
              <span className="font-mono">${baseFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Total Cost</span>
              <span className="font-mono">${totalCost.toFixed(2)}</span>
            </div>

            <Separator className="my-2" />

            <div className="flex justify-between text-muted-foreground">
              <span>Potential Win</span>
              <span className="font-mono">${potentialWin.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Withdrawal Fee (1.5%)</span>
              <span className="font-mono">-${withdrawalFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-semibold text-primary">
              <span>Net Win</span>
              <span className="font-mono">${netWin.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isProcessing}
            data-testid="button-cancel-bet"
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={amount <= 0 || isProcessing}
            data-testid="button-confirm-bet"
          >
            {isProcessing ? "Processing..." : "Confirm Bet"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
