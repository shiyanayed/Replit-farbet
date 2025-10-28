# Wallet Integration Guide for FarBet

This document explains how to integrate Farcaster wallets and Base blockchain for bet placement and withdrawals.

## Overview

FarBet requires wallet integration for:
1. **User Authentication** - Connect via Farcaster wallet
2. **Bet Placement** - Transfer funds from user wallet to escrow
3. **Fee Collection** - Send base fees to platform wallet
4. **Withdrawals** - Distribute winnings to winners

## Required Packages

```bash
npm install wagmi viem @tanstack/react-query
npm install @rainbow-me/rainbowkit # Optional: For better wallet UX
```

## Environment Variables

Add to `.env`:
```
VITE_PLATFORM_FEE_WALLET=0x... # Platform wallet address for collecting fees
PLATFORM_FEE_WALLET=0x...      # Same, for backend validation
```

## Implementation Steps

### 1. Configure Wagmi (Frontend)

Create `client/src/lib/wagmi.ts`:

```typescript
import { createConfig, http } from 'wagmi'
import { base } from 'wagmi/chains'
import { injected, walletConnect } from 'wagmi/connectors'

export const wagmiConfig = createConfig({
  chains: [base],
  connectors: [
    injected(),
    walletConnect({ projectId: 'YOUR_WALLETCONNECT_PROJECT_ID' }),
  ],
  transports: {
    [base.id]: http(),
  },
})
```

### 2. Wrap App with Wagmi Provider

Update `client/src/App.tsx`:

```typescript
import { WagmiProvider } from 'wagmi'
import { wagmiConfig } from './lib/wagmi'

function App() {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        {/* Rest of app */}
      </QueryClientProvider>
    </WagmiProvider>
  )
}
```

### 3. Update Header Component

Modify `client/src/components/Header.tsx`:

```typescript
import { useAccount, useConnect, useDisconnect } from 'wagmi'

export function Header() {
  const { address, isConnected } = useAccount()
  const { connect, connectors } = useConnect()
  const { disconnect } = useDisconnect()

  return (
    <header>
      {/* ... */}
      <div className="flex items-center gap-2">
        <ThemeToggle />
        {isConnected ? (
          <div className="flex items-center gap-2">
            <span className="text-sm font-mono">
              {address?.slice(0, 6)}...{address?.slice(-4)}
            </span>
            <Button variant="outline" onClick={() => disconnect()}>
              Disconnect
            </Button>
          </div>
        ) : (
          <Button onClick={() => connect({ connector: connectors[0] })}>
            <Wallet className="h-4 w-4 mr-2" />
            Connect Wallet
          </Button>
        )}
      </div>
    </header>
  )
}
```

### 4. Create User on Connect

When a wallet connects, create/fetch the user:

```typescript
import { useEffect } from 'react'
import { useAccount } from 'wagmi'
import { createUser, getUserByWallet } from '@/lib/api'

export function useAuthenticatedUser() {
  const { address } = useAccount()
  const [user, setUser] = useState(null)

  useEffect(() => {
    if (address) {
      getUserByWallet(address).then(existingUser => {
        if (existingUser) {
          setUser(existingUser)
        } else {
          // Prompt for Farcaster username, then:
          createUser(farcasterUsername, address).then(setUser)
        }
      })
    }
  }, [address])

  return user
}
```

### 5. Implement Bet Placement with Wallet

Update `client/src/components/BetModal.tsx`:

```typescript
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { parseEther } from 'viem'

export function BetModal({ market, onConfirm }: BetModalProps) {
  const { writeContract, data: hash } = useWriteContract()
  const { isSuccess } = useWaitForTransactionReceipt({ hash })

  const handleConfirm = async () => {
    const baseFee = 0.2
    const totalCost = amount + baseFee

    // 1. Transfer bet amount to escrow contract
    writeContract({
      address: ESCROW_CONTRACT_ADDRESS,
      abi: escrowABI,
      functionName: 'placeBet',
      args: [marketId, position === 'yes'],
      value: parseEther(amount.toString()),
    })

    // 2. Transfer base fee to platform wallet
    // This can be done in the same transaction or separately
    writeContract({
      address: import.meta.env.VITE_PLATFORM_FEE_WALLET,
      value: parseEther(baseFee.toString()),
    })

    // 3. After transaction succeeds, call backend API
    if (isSuccess && hash) {
      await placeBet({
        marketId,
        userId,
        position,
        amount: amount.toString(),
        transactionHash: hash,
      })
      
      onConfirm(amount)
    }
  }

  return (
    // ... modal UI
  )
}
```

### 6. Smart Contract for Escrow (Optional)

Create a simple escrow contract on Base:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract PredictionMarketEscrow {
    mapping(bytes32 => uint256) public marketPools;
    
    function placeBet(bytes32 marketId, bool position) external payable {
        require(msg.value > 0, "Bet amount must be > 0");
        marketPools[marketId] += msg.value;
        
        emit BetPlaced(marketId, msg.sender, msg.value, position);
    }
    
    function resolveMar ket(bytes32 marketId, bool outcome, address[] calldata winners, uint256[] calldata amounts) external onlyOwner {
        for (uint i = 0; i < winners.length; i++) {
            payable(winners[i]).transfer(amounts[i]);
        }
        
        emit MarketResolved(marketId, outcome);
    }
}
```

### 7. Handle Withdrawals

When a market is resolved and user wins:

```typescript
async function withdrawWinnings(betId: string) {
  const bet = await getBet(betId)
  
  if (!bet.settled || !bet.payout) {
    throw new Error('Bet not ready for withdrawal')
  }

  // Call escrow contract to release funds
  const { hash } = await writeContract({
    address: ESCROW_CONTRACT_ADDRESS,
    abi: escrowABI,
    functionName: 'withdraw',
    args: [betId],
  })

  // Wait for transaction
  await waitForTransactionReceipt({ hash })

  // Update bet status in backend
  await markBetWithdrawn(betId)
}
```

## Testing Without Real Wallets

During development, you can:
1. Use mock wallet provider for testing
2. Hardcode a test wallet address
3. Use Base Sepolia testnet for real transactions without real money

## Security Considerations

1. **Validate on Backend** - Always verify transaction hashes and amounts on the backend
2. **Gas Estimation** - Provide gas estimates before transactions
3. **Slippage Protection** - Account for network delays in market end times
4. **Re-entrancy Guards** - Use OpenZeppelin's ReentrancyGuard in smart contracts
5. **Fee Limits** - Validate that fees don't exceed expected amounts

## Production Checklist

- [ ] Deploy escrow contract to Base mainnet
- [ ] Set up platform fee wallet with multi-sig
- [ ] Add transaction monitoring and alerts
- [ ] Implement automatic retry for failed transactions
- [ ] Add user-friendly error messages for all transaction states
- [ ] Test with small amounts first
- [ ] Set up proper key management (never commit private keys)
- [ ] Audit smart contracts before mainnet deployment

## Resources

- [Wagmi Documentation](https://wagmi.sh)
- [Viem Documentation](https://viem.sh)
- [Base Documentation](https://docs.base.org)
- [Farcaster Documentation](https://docs.farcaster.xyz)
