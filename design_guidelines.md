# Farcaster Prediction Market Design Guidelines

## Design Approach: Function-First Trading Platform

**Selected Approach:** Design System with Web3/Trading Platform Inspiration
**References:** Polymarket (betting interface), Coinbase (trust/clarity), Linear (clean data display)
**Key Principle:** Information clarity and transaction confidence over decorative elements

---

## Core Design Elements

### Typography
- **Primary Font:** Inter or DM Sans via Google Fonts CDN
- **Headings:** 
  - H1: text-4xl md:text-5xl, font-bold (market titles, hero)
  - H2: text-2xl md:text-3xl, font-semibold (section headers)
  - H3: text-xl font-semibold (card headers, market names)
- **Body Text:** text-base leading-relaxed (descriptions, rules)
- **Data Display:** font-mono text-sm (odds, amounts, addresses)
- **Micro Text:** text-xs (timestamps, footnotes, disclaimers)

### Layout System
**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Consistent card padding: p-6
- Section spacing: py-16 or py-20
- Element gaps: gap-4 or gap-6
- Icon spacing: mr-2 or ml-2

**Container Strategy:**
- Max width: max-w-7xl for main content
- Markets grid: max-w-6xl
- Forms/modals: max-w-md to max-w-lg

---

## Component Library

### Navigation
- Fixed header with logo, market stats ticker, wallet connection
- Navigation items: Active Markets, My Bets, History, How It Works
- Wallet address display with truncation (0x1234...5678)
- Connection status indicator

### Market Cards (Core Component)
Each market card displays:
- User avatar and username (betting target)
- Market question (e.g., "Will @user make >50 casts today?")
- Current stats (real-time cast count, likes)
- Bet options: "YES" and "NO" buttons with current odds
- Odds display: font-mono, prominent (e.g., "1.8x" or "55%")
- Time remaining: countdown timer
- Total pool size
- Number of participants

Card Layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 with gap-6

### Bet Placement Modal
- Market summary recap
- Bet amount input with wallet balance display
- Fee breakdown:
  - Base fee: $0.20 (clearly labeled)
  - Potential winnings calculation
  - Withdrawal fee notice: 1.5% on wins
- Total cost display (bet + fees)
- Confirm button with wallet signature prompt
- Transaction status feedback

### Data Tables
**Active Bets Table:**
- Columns: Market, Position, Amount, Odds, Status, Time Left
- Row hover states
- Status badges (Active, Winning, Losing, Resolved)

**History Table:**
- Columns: Market, Outcome, Position, Bet Amount, Result, Profit/Loss
- Filterable by result (Won/Lost)
- Profit/loss with color coding

### Stats Dashboard
User stats panel showing:
- Total bets placed
- Win rate percentage
- Total profit/loss
- Active positions count
Display as metric cards in grid-cols-2 md:grid-cols-4

### Market Creation (Admin/Featured)
Form with fields:
- Target Farcaster user
- Metric type (cast count, like count)
- Threshold value
- Duration (24hr default)
- Market end time

---

## Page Structures

### Landing Page (Marketing)
1. **Hero Section:** (h-screen with centered content)
   - Large headline: "Predict. Bet. Win on Farcaster"
   - Subheadline explaining the concept
   - Primary CTA: "Explore Markets"
   - Visual: Abstract visualization of betting/predictions (not full background)

2. **How It Works** (3-column grid)
   - Step 1: Choose a market
   - Step 2: Place your bet from Farcaster wallet
   - Step 3: Win based on outcome
   - Icons for each step

3. **Sample Markets Showcase**
   - 3-6 example market cards
   - Shows the variety of bet types

4. **Fee Structure** (2-column or centered)
   - Base fee: $0.20 per bet
   - Win fee: 1.5% on withdrawals
   - Transparent pricing table

5. **Trust Section**
   - How bets are resolved
   - Farcaster API verification
   - Transaction transparency

6. **CTA Section**
   - "Start Betting" button
   - Link to connect wallet

**Footer:**
- Navigation links
- Farcaster integration info
- Terms and responsible betting notice
- Social links if applicable

### Markets Page (App Dashboard)
- Filter bar: All, Active, Ending Soon, Resolved
- Search by username
- Markets grid (responsive columns)
- Load more or pagination

### My Bets Page
- Summary stats cards at top
- Tabs: Active Bets, Bet History
- Respective data tables
- Withdraw winnings button (if applicable)

---

## Interaction Patterns

### Bet Flow
1. Browse markets → Click market card → Modal opens
2. Enter amount → Review fees → Confirm
3. Wallet signature → Transaction processing → Confirmation
4. Return to dashboard with bet visible

### Real-time Updates
- Countdown timers tick down
- Current stats update (cast count, likes)
- Odds adjust based on bet pool
- Live status badges update

---

## Visual Hierarchy

**Emphasis Priority:**
1. Odds and potential returns (largest, bold, monospace)
2. Market questions (clear, scannable)
3. Time remaining (urgent when <1hr)
4. Bet amount and fees (transparent, upfront)
5. User stats (secondary prominence)

---

## Responsive Behavior

**Mobile (base):**
- Single column market cards
- Simplified navigation (hamburger)
- Stacked bet modal
- Horizontal scroll for tables

**Tablet (md):**
- 2-column market grid
- Expanded navigation
- Side-by-side bet modal sections

**Desktop (lg):**
- 3-column market grid
- Full navigation
- Optimized table layouts

---

## Trust & Transparency Elements

- Fee disclosure on every bet interface
- Transaction hash links (Farcaster/blockchain)
- Market resolution criteria clearly stated
- Your wallet address display for fee collection
- Timestamp for all bets and resolutions

---

## Icons
**Library:** Heroicons via CDN
**Usage:**
- TrendingUp/TrendingDown for predictions
- Clock for countdowns
- Wallet for balance/transactions
- CheckCircle/XCircle for win/loss
- Users for participant count
- ChartBar for statistics

---

## Accessibility
- Clear labels for all form inputs
- Sufficient contrast for odds/amounts
- Keyboard navigation for bet placement
- Focus states on interactive elements
- Screen reader text for countdowns and live updates
- Error messages for failed transactions

---

## Images

**Hero Section:** 
Abstract geometric illustration representing prediction/betting concept - interconnected nodes, trend lines, or data visualization. Not photo-realistic. Position: centered or slightly offset, moderate opacity if behind text.

**How It Works Icons:**
Simple illustrative icons for each step - no photographic images needed.

**No other images required** - the focus is on data, markets, and transactions.