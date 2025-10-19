# Design Guidelines: Glider Pilots & Golfers Social PWAs

## Design Approach

**Framework:** Material Design principles adapted for mobile-first PWAs with sport-specific customization inspired by Strava and Nike Run Club's community-driven interfaces.

**Justification:** These apps balance social engagement with utility features (logging, scheduling, weather). Material Design provides excellent mobile patterns while allowing sport-specific personality through color and imagery.

---

## Color Palettes

### Glider Pilot App
**Light Mode:**
- Primary: 210 85% 45% (Sky blue - represents open skies)
- Primary Dark: 210 85% 35%
- Surface: 0 0% 98%
- Surface Variant: 210 20% 95%
- On Surface: 220 15% 15%
- Border: 210 20% 85%

**Dark Mode:**
- Primary: 210 75% 55%
- Surface: 220 15% 12%
- Surface Variant: 220 15% 18%
- On Surface: 210 20% 95%
- Border: 220 15% 22%

**Accent (used sparingly):** 195 85% 50% (Glider instrument teal)

### Golfer App
**Light Mode:**
- Primary: 140 60% 35% (Golf course green)
- Primary Dark: 140 60% 25%
- Surface: 0 0% 98%
- Surface Variant: 140 15% 95%
- On Surface: 140 10% 15%
- Border: 140 15% 85%

**Dark Mode:**
- Primary: 140 50% 45%
- Surface: 140 10% 12%
- Surface Variant: 140 10% 18%
- On Surface: 140 15% 95%
- Border: 140 10% 22%

**Accent (used sparingly):** 30 85% 55% (Flagstick orange)

---

## Typography

**Font Family:**
- Primary: Inter (Google Fonts) - Clean, modern, excellent mobile readability
- Headings: Inter, weights 600-700
- Body: Inter, weight 400-500
- Monospace: JetBrains Mono for data/times

**Scale:**
- Hero/Display: text-4xl (36px) - For onboarding screens
- H1: text-3xl (30px) - Page titles
- H2: text-2xl (24px) - Section headers
- H3: text-xl (20px) - Card titles
- Body: text-base (16px) - Default content
- Small: text-sm (14px) - Metadata, timestamps
- Tiny: text-xs (12px) - Labels, badges

---

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20 for consistent rhythm
- Touch targets: Minimum h-12 (48px) for buttons and interactive elements
- Card padding: p-4 to p-6
- Section spacing: space-y-6 to space-y-8
- Screen margins: px-4 on mobile, px-6 on tablet

**Container Strategy:**
- Max width: max-w-2xl for content on larger screens
- Full-width cards on mobile with rounded corners
- Safe area padding for iOS notch/home indicator

---

## Component Library

### Navigation
**Bottom Navigation Bar (Primary):**
- Fixed bottom position with 4-5 icons
- Glider: Home, Flights, Messages, Weather, Profile
- Golf: Home, Courses, Messages, Tee Times, Profile
- Active state: Primary color fill + label
- Height: h-16 with safe-area padding

**Top App Bar:**
- Sticky position with page title
- Back button (left) when nested
- Action buttons (right) - search, filter, settings
- Elevation shadow on scroll

### Authentication & Onboarding
**Login/Signup Screens:**
- Full-screen gradient background (subtle)
- Centered white card with form
- Sport-specific imagery overlay (30% opacity)
- Social login buttons (Google, GitHub, Apple) with Replit Auth
- Large touch-friendly input fields

### User Profiles
**Profile Header:**
- Avatar: Large circular photo (w-24 h-24)
- Name: text-2xl font-semibold
- Bio: text-sm text-gray-600 dark:text-gray-400
- Edit button (floating action button) for own profile

**Sport-Specific Fields (Cards):**
Glider Pilots:
- Certifications badges (horizontal scrollable chips)
- Flight hours counter (prominent text-3xl)
- Preferred glider type
- Home airfield with location icon

Golfers:
- Handicap badge (circular, prominent)
- Home course with pin icon
- Years playing
- Membership status chip

### Messaging Interface
**Conversation List:**
- Full-width cards with avatar (left), name, last message preview, timestamp
- Unread indicator: primary color dot + bold text
- Swipe actions: Archive, Delete
- Pull to refresh

**Chat View:**
- Messages bubble design (sender: primary color, receiver: gray)
- Input bar: Fixed bottom with rounded text area, send button
- Typing indicators (animated dots)
- Timestamp every 5 minutes
- Avatar thumbnails for received messages

### User Directory
**Search & Filter:**
- Sticky search bar with icon
- Filter chips: Location, Certification/Handicap, Availability
- Sort dropdown: Recent, Alphabetical, Nearby

**User Cards:**
- Horizontal layout: Avatar (left) + Info (center) + Message button (right)
- Two lines: Name (bold), Key stat (flight hours/handicap)
- Subtle divider between cards

### Sport-Specific Features

**Glider Pilot - Flight Logging:**
- Card-based form layout
- Date/time pickers (native mobile inputs)
- Duration input with increment buttons
- Location autocomplete
- Glider type dropdown
- Rich text notes area
- Save as draft capability
- Recent flights list (chronological cards)

**Glider Pilot - Weather Display:**
- Current conditions card with icon, temp, wind
- Hourly forecast (horizontal scroll)
- METAR data toggle (monospace font)
- Refresh button with last updated timestamp
- Location selector for different airfields

**Golfer - Course Reviews:**
- Star rating selector (large, touch-friendly)
- Course search/autocomplete
- Image upload (optional gallery)
- Text review area with character counter
- Tag selector: Difficulty, Condition, Value
- Reviews feed: Cards with course name, rating, preview text

**Golfer - Tee Time Scheduler:**
- Calendar date picker (native or custom)
- Time slots grid (touch-friendly buttons)
- Course selector with autocomplete
- Party size selector
- Notes field
- Confirmation card with all details
- Upcoming tee times list

---

## Visual Enhancements

### Cards
- Rounded corners: rounded-xl (12px)
- Subtle shadow: shadow-sm in light mode
- Border in dark mode: border border-gray-800
- Hover state: slight scale (scale-[1.02]) on desktop
- Active state: opacity-90 on touch

### Buttons
**Primary:** 
- Full primary color fill, white text
- Rounded: rounded-lg
- Height: h-12 for standard, h-10 for compact
- Font: font-medium

**Outline (on images):**
- Border with primary color
- Blurred background: backdrop-blur-sm bg-white/20 dark:bg-black/20
- White text with slight shadow for readability

### Badges & Chips
- Small rounded badges: rounded-full px-3 py-1 text-xs
- Sport-specific color coding
- Icon + text combinations

### Empty States
- Centered illustration (simple line art)
- Encouraging message: text-lg font-medium
- Call-to-action button below
- Generous spacing: py-16

---

## Images

### Hero Images
**Onboarding/Login:**
- Glider App: Glider soaring against blue sky with clouds (wide aspect ratio, 16:9)
- Golf App: Pristine golf course fairway at sunrise/golden hour (wide aspect ratio, 16:9)
- Placement: Full-screen background with gradient overlay
- Opacity: 40% for readability

**Profile Headers:**
- User-uploaded photos (optional)
- Placeholder: Subtle gradient in primary color with initials

**Content Images:**
- Flight logs: Optional photo uploads (landscape orientation)
- Course reviews: Multiple images in horizontal scroll gallery
- Aspect ratio: 4:3 for consistency

---

## Animations

**Use Sparingly:**
- Page transitions: Slide animations (horizontal for navigation depth)
- Loading states: Subtle pulse on skeleton screens
- Success actions: Quick check mark animation + haptic feedback
- Pull-to-refresh: Elastic bounce
- Message send: Smooth slide-up with fade

**Avoid:**
- Decorative animations
- Scroll-triggered effects
- Continuous motion

---

## Accessibility & Responsive Design

- Touch targets: Minimum 44x44px (iOS HIG standard)
- Color contrast: WCAG AA minimum (4.5:1 for text)
- Focus indicators: 2px ring in primary color
- Dark mode: Consistent implementation across all screens
- Responsive breakpoints: Mobile-first, enhance for tablet (640px+)
- Font scaling: Support system font size preferences