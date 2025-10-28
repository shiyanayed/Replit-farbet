import { BetModal } from "../BetModal";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function BetModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setIsOpen(true)}>Open Bet Modal</Button>
      <BetModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        market={{
          question: "Will @dwr make more than 50 casts today?",
          username: "dwr",
          odds: 1.85,
          position: "yes",
        }}
        onConfirm={(amount) => console.log(`Confirmed bet: $${amount}`)}
      />
    </div>
  );
}
