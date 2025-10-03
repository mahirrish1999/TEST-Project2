# WeRank Crypto Ranking App - Design Guidelines

## Design Approach

**Reference-Based Design** drawing inspiration from:
- **IMDB/Douban**: Rating systems, user review interfaces, and content discovery patterns
- **CoinGecko/RootData**: Crypto data visualization and market metrics display
- **Reddit/Discord**: Community forum and discussion layouts
- **Wikipedia**: Clean, informative content structure for educational sections

This creates a unique hybrid that balances data-driven crypto insights with engaging community features.

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**
- Background: 222 15% 8% (deep charcoal base)
- Surface: 222 15% 12% (elevated cards/panels)
- Primary: 265 80% 60% (vibrant purple for CTAs and highlights)
- Accent: 160 75% 45% (crypto-green for positive metrics/gains)
- Danger: 0 70% 55% (red for negative metrics/losses)
- Text Primary: 0 0% 95%
- Text Secondary: 0 0% 65%

**Light Mode**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Primary: 265 75% 50%
- Accent: 160 70% 40%

### B. Typography

**Font Stack**: Google Fonts via CDN
- **Display/Headings**: 'Space Grotesk' (700 weight) - modern, tech-forward
- **Body/Interface**: 'Inter' (400, 500, 600 weights) - highly readable
- **Data/Numbers**: 'JetBrains Mono' (500 weight) - for prices, market caps, ratings

**Scale**:
- Hero: text-5xl to text-7xl
- Section Headings: text-3xl to text-4xl
- Card Titles: text-xl to text-2xl
- Body: text-base
- Captions/Meta: text-sm

### C. Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16, 20
- Micro spacing: p-2, gap-2 (buttons, tags)
- Component internal: p-4, p-6 (cards, inputs)
- Section spacing: py-12, py-16, py-20 (vertical rhythm)
- Container max-widths: max-w-7xl (main content), max-w-6xl (reading content)

### D. Component Library

**Navigation**
- Fixed top navbar with glass morphism effect (backdrop-blur-xl bg-surface/80)
- Bottom navigation for mobile (Home/Ranks/Forum/Wiki/Search icons)
- Left sidebar for user profile (slide-out on mobile, fixed on desktop)

**Coin Cards** (Ranks Section)
- Rounded-2xl cards with subtle shadow and border
- Profile image (circular, 64px) with crypto logo
- Star rating display (large, prominent - Heroicons star icons)
- Price ticker with real-time updates (green/red color coding)
- Market cap and 24h change badges
- Top comment preview with truncation

**Rating Interface**
- Large interactive star system (1-5 stars, 48px size on desktop)
- Instant visual feedback on hover/selection
- Rating distribution bar chart below
- Recent ratings timeline

**Forum Components**
- Post cards with user avatar, timestamp, engagement metrics
- Topic tags (rounded-full pills with crypto colors)
- Thread view with nested comments (indented with border-l)
- Rich text editor for posting (minimal toolbar)

**Wiki Articles**
- Clean, Wikipedia-inspired layout with table of contents sidebar
- Inline term definitions (dotted underline, tooltip on hover)
- Embedded charts and infographics
- Related articles grid at bottom

**Search**
- Prominent search bar with autocomplete dropdown
- Filter chips for content type (Coins/Posts/Articles)
- Recent searches and trending terms

### E. Images

**Hero Section** (Home Page)
- Large, dynamic hero banner (h-96 on desktop) featuring:
  - Abstract crypto/blockchain visualization or network graph background
  - Gradient overlay (from 265 80% 60% to transparent) for text legibility
  - Centered headline: "Community-Powered Crypto Rankings"
  - Subheading and primary CTA with blurred background (backdrop-blur-md)

**Coin Profile Images**
- Circular crypto logos (64px in cards, 120px in detail pages)
- Fallback gradient backgrounds with ticker symbol

**Forum & Wiki**
- User avatars throughout (40px in comments, 32px in lists)
- Optional inline images in forum posts (max-w-full rounded-lg)
- Infographic placeholders in wiki (<!-- INFOGRAPHIC: Bitcoin halving timeline -->)

**Image Placement Strategy**:
- Home: Hero image + trending coins grid with logos
- Ranks: Coin logos everywhere, comparison charts
- Forum: User avatars, optional post images
- Wiki: Diagrams, charts, educational illustrations

## Page-Specific Guidelines

### Home Page
- Dynamic hero with gradient overlay and glass-effect CTA
- "Trending Rankings" section (3-column grid, lg:grid-cols-3)
- "Recent Reviews" feed (2-column on desktop)
- "Popular Forum Discussions" preview (single column, max-w-4xl)
- Stats bar (Total Coins Ranked, Active Users, Reviews Today)

### Ranks Page
- Filter bar (All/Top 100/Gainers/Losers/New) with pill-style buttons
- Masonry or grid layout for coin cards (2-3 columns)
- Comparison mode: Side-by-side cards with metric highlighting
- Detail page: Split layout (40% info/60% reviews and charts)

### Forum Page
- Topic sidebar (fixed on desktop, drawer on mobile)
- Feed with infinite scroll
- Post composer (modal or inline with toggle)
- Upvote/downvote system with crypto-themed icons

### Wikipedia Page
- Two-column layout (sidebar TOC + content)
- Breadcrumb navigation
- "Beginner" vs "Advanced" content toggle
- Code snippets with syntax highlighting (for technical articles)

## Interaction Patterns

**Micro-interactions** (Use sparingly):
- Star rating hover effect (scale-110 transform)
- Price ticker animated updates (subtle pulse on change)
- Card hover lift (translate-y-1 shadow-lg)
- Button press feedback (scale-95 active state)

**Loading States**:
- Skeleton screens for coin cards and forum posts
- Shimmer effect on loading bars
- Spinner for data fetches (simple ring animation)

**Responsive Breakpoints**:
- Mobile: Single column, bottom nav, drawer sidebar
- Tablet (md:): Two columns for cards, top nav + bottom nav
- Desktop (lg:): Full layout with fixed sidebar, multi-column grids

## Accessibility & Quality

- Minimum contrast ratio: 4.5:1 for all text
- Focus rings: 2px solid primary color with offset
- Keyboard navigation: Tab order follows visual hierarchy
- Screen reader labels for all interactive elements
- Dark mode as default with seamless toggle
- Consistent form input styling across light/dark modes