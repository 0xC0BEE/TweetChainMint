# TweetChain Design Guidelines

## Design Approach

**Selected Approach:** Hybrid - Design System + Crypto Industry References

**Primary References:**
- Phantom Wallet (clean crypto UI, trust-building design)
- Linear (modern productivity aesthetics, crisp typography)
- Twitter/X (familiar patterns for tweet displays)
- Solana Explorer (blockchain data presentation)

**Design Principles:**
1. **Trust Through Clarity** - Blockchain transactions are permanent; UI must be crystal clear
2. **Speed & Efficiency** - Dashboard-first design for power users
3. **Familiar + Elevated** - Twitter patterns users know, elevated with modern polish
4. **Data Transparency** - Blockchain data visible but not overwhelming

## Core Design Elements

### A. Color Palette

**Dark Mode Primary (Default):**
- Background: 220 15% 8% (deep slate, not pure black)
- Surface: 220 12% 12% (elevated cards/panels)
- Border: 220 10% 20% (subtle separation)
- Accent Primary: 260 75% 65% (Solana purple - blockchain identity)
- Accent Secondary: 195 85% 55% (cyan for success states, transactions)
- Text Primary: 0 0% 98% (high contrast)
- Text Secondary: 220 10% 65% (muted for metadata)
- Warning: 35 90% 60% (reminder alerts)
- Error: 0 80% 60% (transaction failures)

**Light Mode (Alternative):**
- Background: 0 0% 100%
- Surface: 220 15% 97%
- Border: 220 15% 88%
- Maintain same accent hues, adjust lightness to 50-55%

### B. Typography

**Font Stack:**
- Primary: 'Inter' (Google Fonts) - clean, readable for data-heavy UI
- Monospace: 'JetBrains Mono' - for wallet addresses, transaction hashes, timestamps

**Scale:**
- Display: 600 weight, 2.5rem (dashboard headers)
- Heading 1: 600 weight, 2rem (section titles)
- Heading 2: 600 weight, 1.5rem (card headers)
- Body: 400 weight, 0.875rem (default text)
- Caption: 400 weight, 0.75rem (metadata, timestamps)
- Mono: 400 weight, 0.8125rem (addresses, hashes - truncated with ellipsis)

### C. Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Micro spacing: p-2, gap-2 (within components)
- Standard spacing: p-4, gap-4 (between elements)
- Section spacing: p-8, gap-8 (between major blocks)
- Large spacing: py-16 (page sections)

**Grid System:**
- Dashboard: 3-column layout on desktop (sidebar 280px, main content flex-1, activity feed 320px)
- Tablet: 2-column (collapsible sidebar, main content)
- Mobile: Single column with bottom tab navigation

**Container Strategy:**
- Dashboard: Full bleed with max-w-screen-2xl center constraint
- Cards: Consistent border-radius of rounded-xl
- Modals: max-w-2xl centered with backdrop blur

### D. Component Library

**Navigation:**
- Sidebar: Fixed left, icons + labels, active state with accent gradient bg
- Mobile: Bottom tab bar, 4 primary actions (Dashboard, Saved, Reminders, Wallet)
- Header: Wallet connection button (right), user avatar/handle (right of center)

**Tweet Display Cards:**
- White/elevated surface with subtle shadow
- Author avatar (40px circle), handle, timestamp in header
- Tweet text with proper line-height (1.6)
- Embedded media preview if present
- Footer: Solana tx link (monospace hash truncated), NFT badge if minted, share action
- Hover state: Subtle lift with shadow increase

**Blockchain Transaction Display:**
- Inline badges for tx status (confirmed/pending) with color coding
- Monospace font for all hashes/addresses with copy-to-clipboard icon
- Explorer link styled as subtle underline on hover
- Transaction fee display in SOL with USD equivalent in muted text

**Wallet Connection:**
- Prominent "Connect Wallet" button (gradient bg: purple to cyan)
- Modal showing Phantom, Solflare wallet options as large clickable cards
- Connected state: Address display (truncated) + balance in header
- Disconnect option in dropdown menu

**Reminder Cards:**
- Compact list view with time remaining (e.g., "in 2 days" or "Oct 15, 2pm")
- Edit (inline date picker) and Cancel actions
- Past due reminders highlighted with warning color border

**Data Tables:**
- Zebra striping for rows (very subtle, 2% opacity difference)
- Sortable columns with arrow indicators
- Fixed header on scroll
- Row hover highlights entire row

**Forms & Inputs:**
- Input fields: Dark surface bg, accent border on focus, rounded-lg
- Date/time picker: Custom styled to match theme (avoid browser defaults)
- Validation: Inline error messages below fields in error color
- Submit buttons: Full accent gradient with white text

**Social Feed:**
- Infinite scroll with skeleton loaders
- Filter chips at top (All, Following, NFTs only)
- Empty states with call-to-action illustrations

**Modals & Overlays:**
- Backdrop: 80% opacity dark overlay with blur
- Modal: Centered card with close button (top right)
- Confirmation modals for blockchain actions with fee preview

### E. Animation Strategy

**Minimal, Purposeful Animations:**
- Page transitions: Subtle fade-in (150ms)
- Wallet connection: Success checkmark animation (500ms)
- New tweet save: Card slides in from right (300ms)
- Hover states: 150ms ease-out transforms
- Loading states: Solana logo pulse for blockchain queries
- **Avoid:** Page-scroll animations, parallax, excessive micro-interactions

## Page-Specific Layouts

### Login/Landing Page
- Split screen: Left half (60%) - animated Solana network visualization (particles/nodes), Right half - Login card
- Twitter OAuth button: Large, blue, with X logo
- Tagline: "Save Tweets Forever on Solana" in display typography
- Feature bullets below: Blockchain permanence, NFT minting, Smart reminders

### Dashboard (Post-Login)
- 3-column layout as described
- Hero stats bar: Total saved tweets, Total reminders, SOL spent (all time)
- Main content: Recent activity feed (mixed saved tweets + reminders)
- Right sidebar: Quick actions (Save Tweet by URL input), Wallet balance, Recent transactions

### Saved Tweets Tab
- Grid view option (3 columns) or List view toggle
- Filter bar: Date range, NFT only, Search by author
- Each card shows tweet + blockchain proof badge

### Reminders Tab
- Calendar view option + List view
- Today/Upcoming/Past sections
- Bulk actions (Cancel all past due)

### Social/Following Feed
- Twitter-like infinite scroll
- User suggestion sidebar (accounts to follow)
- Engagement metrics (views of saved tweets by others)

## Critical Implementation Notes

- **All blockchain data displayed with tooltips** explaining terms (PDA, memo, mint)
- **Consistent loading states** using Solana's brand colors for spinners
- **Error boundaries** for wallet connection failures with helpful retry messages
- **Responsive breakpoints**: Mobile (<768px), Tablet (768-1024px), Desktop (1024px+)
- **Images**: Solana logo/branding in hero, user avatars from Twitter, tweet media previews
- **Accessibility**: All wallet actions keyboard navigable, screen reader labels for tx hashes

**Hero Image Strategy:** No large hero image on dashboard (utility-focused). Landing page uses animated visualization instead of static image for modern crypto aesthetic.