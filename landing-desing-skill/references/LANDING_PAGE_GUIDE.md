# Landing Page Design - Reference Guide

## Quick Start Checklist

When using this skill to design a landing page, follow this checklist:

### Information Gathering (5 min)
- [ ] Product name and type
- [ ] 1-3 sentence description
- [ ] 3-5 key features
- [ ] Primary color preference (or suggest one)
- [ ] Target audience / user personas
- [ ] (Optional) 2-3 testimonials
- [ ] (Optional) Competitor/inspiration links

### Design Selection (3 min)
- [ ] Choose design pattern (minimalista, dark mode, corporativo, startup)
- [ ] Confirm color palette
- [ ] Review typography scale
- [ ] Decide sections (hero, features, use cases, testimonials, pricing, CTA, footer)

### Development (10-30 min depending on complexity)
- [ ] Generate React component
- [ ] Implement responsive grid (mobile first)
- [ ] Add Tailwind CSS styling
- [ ] Ensure accessibility (WCAG AA)
- [ ] Test on mobile/tablet/desktop

### Testing & Refinement (5-10 min)
- [ ] Render without console errors
- [ ] Test mobile responsiveness (375px, 768px, 1280px)
- [ ] Verify all CTAs are functional
- [ ] Check color contrast ratios
- [ ] Validate keyboard navigation
- [ ] Ask user for feedback

### Delivery (2 min)
- [ ] Save .jsx file to outputs
- [ ] Provide setup instructions
- [ ] Include color guide
- [ ] Include customization tips
- [ ] Ask about iteration needs

---

## Design Pattern Deep Dive

### Pattern 1: Minimalista + Energía (RECOMMENDED FOR MOST)

**When to use:**
- Tech startups, AI tools, SaaS products
- Modern consumer-facing products
- When you want to stand out with bold color
- For young, innovative brands

**Visual characteristics:**
- Light/white background (98-99% visibility)
- One vibrant accent color (neon green, electric blue, hot pink)
- Generous whitespace (40%+ empty space)
- Modern sans-serif typography (Inter, Poppins)
- Clean, minimal icons
- Subtle shadows (not bold drop shadows)
- High contrast text (dark on light or light on dark)

**Color combinations:**
1. White + Neon Green (#CCFF00) - Tech, energetic
2. White + Electric Blue (#007AFF) - Professional, modern
3. White + Purple (#8B5CF6) - Creative, premium
4. Off-white (#F9F9F9) + Orange (#FF6B35) - Friendly, startup

**Typography:**
- H1: 56-64px, bold (weight 700)
- H2: 40-48px, bold (weight 700)
- Body: 16px, regular (weight 400)
- Line-height: 1.6 for body, 1.2-1.3 for headings

**Layout spacing:**
- Hero padding: 64px vertical, 40px horizontal
- Section spacing: 80-120px between sections
- Card padding: 24-32px
- Element gap: 16-24px

**Examples:**
- Nexocube (white + neon green)
- Vercel (white + black + blue)
- Linear (white + purple)
- Anthropic (white + black + subtle accent)

---

### Pattern 2: Dark Mode Moderno

**When to use:**
- Developer tools, coding platforms
- AI/ML products for technical audiences
- Enterprise SaaS tools
- Brands wanting premium, sleek aesthetic
- Products used at night (reduce eye strain)

**Visual characteristics:**
- Very dark background (#0F0F0F to #1A1A1A)
- Bright accent color (neon green, electric blue, gold)
- Light text (#FFFFFF or near-white)
- Glassmorphism effects (optional: semi-transparent cards)
- Gradient accents or subtle pattern overlays
- Sophisticated color combinations
- Smooth transitions and animations

**Color combinations:**
1. Dark (#0F0F0F) + Neon Green (#CCFF00) - High contrast, tech-forward
2. Dark + Electric Blue + Cyan - Development, cutting-edge
3. Dark + Gold (#FFD700) - Premium, luxury
4. Dark + Purple + Pink - Modern, creative

**Typography:**
- H1: 56-64px, bold
- Body: 16px, regular
- Line-height: 1.6-1.8 (slightly higher for contrast)
- Use light-weight fonts (400) for body (not 300 = too thin)

**Layout spacing:**
- Similar to Pattern 1, but with more breathing room
- Sections: 100-120px vertical spacing
- Cards have subtle border (not shadow)

**Examples:**
- OpenAI.com (dark + subtle accents)
- GitHub (dark mode for developers)
- Stripe (sophisticated dark sections)

---

### Pattern 3: Corporativo Profesional

**When to use:**
- B2B products, enterprise software
- Financial services, banking, insurance
- Professional consulting, law firms
- Established, trusted brands
- Government or institutional services

**Visual characteristics:**
- Light background with professional photos
- Conservative color palette (blues, grays, navy)
- Traditional hierarchy
- Professional photography or illustrations
- Classic serif OR modern sans-serif
- Formal tone, trust-building messaging
- Clear CTAs and conversion funnels

**Color combinations:**
1. Navy (#003366) + Light Blue (#0051BA) - Corporate, trustworthy
2. Gray (#555555) + Teal (#008080) - Professional, modern
3. Dark Blue + Gold (#FFB700) - Premium, established
4. Green (#059669) + Slate (#475569) - Growth, stability

**Typography:**
- H1: 48px, bold (weight 700)
- Body: 16px, regular (weight 400)
- Consider: Georgia or Garamond for serif sophistication
- Line-height: 1.7 for body (more readable)

**Layout spacing:**
- Conservative, structured spacing
- Sections: 60-80px
- Cards: 24px padding
- Forms: clear labels, good spacing

**Examples:**
- McKinsey (professional, authoritative)
- Goldman Sachs (sophisticated, established)
- Stripe (modern corporate)

---

## Section-by-Section Best Practices

### Hero Section

**Primary goal:** Communicate value in 3-5 seconds

**Essential elements:**
```
┌────────────────────────────────────┐
│  Logo | Nav Links | CTA Button     │  ← Navbar
├────────────────────────────────────┤
│                                    │
│  Large Headline (Problem-aware)    │  ← H1: 56-64px
│  Subheading (Solution)             │  ← Body: 18-20px
│                                    │
│  [Primary CTA] [Secondary CTA]     │  ← Buttons
│                                    │
├────────────────────────────────────┤
│           Hero Visual              │  ← Image/Illustration
│                                    │
└────────────────────────────────────┘
```

**Content guidelines:**
- Headline: Action word + benefit (e.g., "Validate Your IRPF in Minutes")
- Subheading: Expand on the benefit (e.g., "Our AI analyzes your tax situation and optimizes deductions")
- Primary CTA: "Get Started Free", "Try It Now", "See Demo"
- Secondary CTA: "Learn More", "Watch Video", "View Docs"

**Visual options:**
1. Product screenshot/mockup (most common)
2. 3D isometric illustration (modern, engaging)
3. Abstract illustration (brand-aligned)
4. Video background (engaging but risky)
5. Solid gradient (minimalist)

**Mobile considerations:**
- Stack text and visual vertically
- Keep headline readable (not cut off)
- Touch-friendly CTA buttons (≥48px height)
- Optimize hero image for mobile (use srcset)

---

### Features Section

**Primary goal:** Show core value propositions clearly

**Structure:**
```
Features Crafted for Intelligence
Each feature enhances a different part of your workflow

┌──────────────┬──────────────┬──────────────┐
│ Icon         │ Icon         │ Icon         │
│              │              │              │
│ Smart        │ High-Fidelity│ Automated    │
│ Understanding│ Reasoning    │ Execution    │
│              │              │              │
│ Understands  │ Thinks       │ Handles      │
│ your docs    │ through info │ tasks auto   │
└──────────────┴──────────────┴──────────────┘
```

**Content guidelines:**
- 3-5 features (not more - cognitive overload)
- Title: 1-3 words max (e.g., "Smart Understanding")
- Description: 1-2 sentences, benefit-focused
- Icons: 32-48px, simple, recognizable

**Design tips:**
- Use consistent icon style (all outline, or all filled)
- Color icons with primary color for accent
- Optional: subtle background cards (#F5F5F5)
- Optional: hover animation (scale or color change)

**Layout:**
- Desktop: 3-4 columns in grid
- Tablet: 2 columns
- Mobile: 1 column, full width

---

### Use Cases / Solutions Section

**Primary goal:** Show product relevance to different user segments

**Example structure (for SAFI):**
```
Designed for Every Workflow, Across Every Team

┌─────────────────────────┐
│ For Individual Citizens  │
│ ─────────────────────── │
│ • Self-employed? Complex│
│ • Multiple income       │
│   sources? We handle it │
└─────────────────────────┘

┌─────────────────────────┐
│ For Tax Advisors        │
│ ─────────────────────── │
│ • Streamline client     │
│ • Batch processing      │
│ • Compliance reporting  │
└─────────────────────────┘
```

**Content structure:**
- Persona name + icon
- 2-3 pain points or use cases
- 2-3 benefits specific to that persona
- Optional: CTA specific to persona

**Layout options:**
1. 2 columns (persona | benefits)
2. 3-4 persona cards in grid
3. Carousel (for many personas)
4. Tabs (click to switch)

---

### Social Proof / Testimonials

**Primary goal:** Build trust through authentic user stories

**What works:**
- Real quotes from real users (not AI-generated!)
- Specific results (e.g., "Saved 10 hours/week" not "Saved time")
- Diverse personas (different industries, roles, sizes)
- Good quality avatar photos (not stock photos if possible)
- Company/role context (builds credibility)

**What doesn't work:**
- Generic praise ("This is amazing!")
- Stock photo avatars
- All similar testimonials
- Too many (max 6-8)

**Testimonial card structure:**
```
┌──────────────────────────────┐
│ "Managing projects used to    │ ← Quote
│  feel chaotic. Now everything │
│  is organized and we don't    │
│  lose information anymore."   │
│                              │
│ ○ Daniel Rhicard              │ ← Avatar + Name
│   Senior Business Analyst     │ ← Role
│   at Acme Corp               │ ← Company
│                              │
│ ★★★★★ (5.0)                  │ ← Rating (optional)
└──────────────────────────────┘
```

**Layout:**
- Desktop: 2-3 testimonials visible at once
- Mobile: 1 testimonial
- Optional: carousel with arrow buttons
- Alternative: 4-6 cards in grid

---

### Pricing Section (if applicable)

**Primary goal:** Clear comparison, facilitate purchasing decision

**Standard structure:**
```
┌──────────┐  ┌──────────┐  ┌──────────┐
│ Starter  │  │ Popular* │  │ Premium  │
│          │  │(Highlight)│  │          │
│ $29/mo   │  │ $79/mo   │  │$199/mo   │
│          │  │(Save 20%)│  │          │
│ ✓ Feature│  │ ✓ Feature│  │ ✓ Feature│
│ ✓ Feature│  │ ✓ Feature│  │ ✓ Feature│
│ ✗ Feature│  │ ✓ Feature│  │ ✓ Feature│
│          │  │ ✓ Feature│  │ ✓ Feature│
│   [CTA]  │  │  [CTA]   │  │   [CTA]  │
└──────────┘  └──────────┘  └──────────┘
```

**Best practices:**
- 3 tiers maximum (not overwhelming)
- Middle tier as "Popular" (visual prominence)
- Highlight annual vs. monthly toggle
- Show annual discount (e.g., "Save 20%")
- Annual billing on by default
- Checkmarks for included features
- X marks for missing features (clear comparison)
- CTA button text consistent ("Get Started", not different per tier)

**Content guidelines:**
- Tier names: Starter/Standard, Professional/Popular, Enterprise/Premium
- Price: Show currency, billing period ($/month or $/year)
- Description: 1 line, target audience (e.g., "For Solo Creators")
- Features: 4-6 key features, accurate comparisons
- Optional: Contact sales link for Enterprise

---

### CTA Sections (Beyond Footer)

**Purpose:** Multiple conversion opportunities throughout page

**Placement strategy:**
- After Hero: "Experience the Platform"
- After Features: "Start Free Trial"
- After Testimonials: "Join 1,000+ Teams"
- Before Footer: "Ready to Get Started?"

**Content formula:**
```
Headline: Problem-aware or benefit statement
"Ready to Streamline Your Tax Filing?"

Description: Reinforce value + low friction
"Get started in minutes. No credit card required."

CTA Button: Action-oriented
"Start Free Validation" → "Schedule Demo"
```

**Design:**
- Use contrasting background color
- Make button very visible
- 2 columns optional: left (text), right (visual/form)

---

### Footer

**Essential content:**
1. **Logo + tagline** (left side)
2. **Link columns:**
   - Product (Overview, Features, Pricing, FAQ)
   - Company (About, Blog, Careers, Contact)
   - Resources (Docs, API, Community, Support)
   - Legal (Privacy, Terms, Security, Compliance)
3. **Newsletter signup** (optional but recommended)
4. **Social media icons** (Twitter, LinkedIn, GitHub, etc.)
5. **Copyright** © 2024 Company Name. All rights reserved.

**Layout:**
- Desktop: 4-5 columns of links + newsletter + socials
- Mobile: Simplified, 2 columns, newsletter at top, links in sections

**Design:**
- Background: Light gray or very dark (contrast with main content)
- Text: Smaller (14px), gray secondary color
- Links: Hover state (color change or underline)
- Newsletter: Email input + subscribe button

---

## Common Mistakes to Avoid

❌ **Too many features** (keep to 3-5)
❌ **Overwhelming with text** (use whitespace)
❌ **Poor color contrast** (test WCAG AA)
❌ **Slow to load** (optimize images)
❌ **Not mobile responsive** (test on real phones)
❌ **Unclear CTAs** (make them obvious)
❌ **Fake testimonials** (use real users only)
❌ **Cluttered navbar** (max 4-5 menu items)
❌ **Auto-playing video** (annoying for users)
❌ **Too many animations** (keep it subtle)

---

## Testing Checklist

Before declaring a landing page "done":

### Functionality
- [ ] All links are clickable
- [ ] All buttons work (or link to correct page)
- [ ] Forms submit (if applicable)
- [ ] No JavaScript errors in console
- [ ] No broken images

### Responsiveness
- [ ] Mobile (375px): readable, not squished
- [ ] Tablet (768px): good layout
- [ ] Desktop (1280px): full experience
- [ ] Images scale correctly
- [ ] Text is readable at all sizes
- [ ] Touch targets ≥48px on mobile

### Accessibility
- [ ] Keyboard navigation works (Tab through all elements)
- [ ] Focus states are visible (blue outline on buttons)
- [ ] Color contrast ≥4.5:1 for text (check with tools)
- [ ] Images have alt text
- [ ] Semantic HTML (<nav>, <section>, <article>)
- [ ] No placeholder text in inputs

### Performance
- [ ] Page loads in <3 seconds
- [ ] Animations are smooth (no jank)
- [ ] Hover effects are responsive
- [ ] Images are optimized (use WebP with fallback)

### Brand & Content
- [ ] Colors match brand guidelines
- [ ] Typography is consistent
- [ ] Messaging is clear and concise
- [ ] No typos or grammatical errors
- [ ] CTAs are compelling and clear
- [ ] Social proof is authentic and relevant

---

## Customization Quick Reference

### Change Primary Color

In the color config at top of file:
```jsx
const colors = {
  primary: "#CCFF00",      // Change this
  // rest of colors...
}
```

Then update all references:
- `bg-[#CCFF00]` → your color
- `hover:bg-[#B8E600]` → slightly darker shade
- Update border colors and accents

### Add a New Section

Copy an existing section component:
```jsx
function Features() {
  return (
    <section className="py-20 px-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        {/* Copy-paste here, modify content */}
      </div>
    </section>
  );
}
```

Then add to main component:
```jsx
<Hero />
<Features />
<NewSection />      {/* Add here */}
<Testimonials />
<Footer />
```

### Change Spacing

Tailwind classes reference:
- `py-8` = padding 32px vertical
- `py-16` = padding 64px vertical
- `gap-4` = 16px gap between items
- `mb-6` = 24px margin bottom

To increase spacing: py-8 → py-16, gap-4 → gap-6

### Update Content

Most content is in string literals - just find and replace:
```jsx
<h1 className="text-5xl font-bold">
  Precision AI, Designed to Elevate Your Workflow
  {/* Change text here */}
</h1>
```

---

This reference guide should cover 80% of landing page design needs. For specific questions, consult the main SKILL.md or ask for a custom implementation.
