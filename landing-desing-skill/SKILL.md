---
name: landing-page-design
description: Design and build modern, professional landing pages and dashboards for SaaS, AI tools, and digital products. Use this skill whenever the user wants to create a landing page, homepage, product showcase, or dashboard interface. Includes: hero sections, feature showcases, testimonials, pricing tables, and CTAs. Generates fully functional React components with Tailwind CSS, responsive design (mobile-first), and modern design patterns based on industry best practices (Nexocube, modern SaaS). Triggers on requests like "design a landing page for...", "create a modern landing for...", "build a dashboard landing...", "I need a professional homepage for...", or any request for website/product interface design. Always use this skill when visual design + interactive code is needed for product-facing interfaces.
---

# Landing Page Design Skill

Professional landing page and dashboard design generator. Creates fully functional, responsive React components with modern design patterns inspired by premium SaaS and AI platforms.

## What This Skill Does

This skill transforms a product brief into a **production-ready React landing page** that includes:

- **Hero Section**: Attention-grabbing headline, subheading, CTA buttons, and optional visual
- **Features Section**: Grid showcase of product capabilities with icons and descriptions
- **Use Cases / Solutions**: Personalized workflows for different user personas
- **Social Proof**: Testimonials, user stories, or client logos with avatars
- **Pricing**: Optional pricing tiers with toggle (annual/monthly)
- **CTA Sections**: Multiple conversion opportunities strategically placed
- **Footer**: Links, newsletter signup, social media, legal info
- **Responsive Design**: Mobile-first approach, works perfectly on all devices
- **Modern Styling**: Tailwind CSS, clean animations, consistent typography

## When to Use This Skill

✅ **Use this skill when:**
- User requests a landing page or homepage for any product/service
- Need to design a dashboard interface or product showcase
- Building SaaS, AI tools, apps, digital products, services
- Creating internal tools, portfolios, or project pages
- Need modern, professional visual design + working code
- User provides a product brief and wants interactive output

❌ **Don't use this skill when:**
- User only wants static HTML/CSS (no React needed)
- Task is pure UX research or design thinking (no code output)
- User wants design advice only (no implementation)

## How to Use This Skill

### Step 1: Gather Product Information

Ask the user for these details (if not provided):

```
Essential:
- Product name
- Product description (1-3 sentences)
- Product type (SaaS, AI tool, Automation, App, Service, etc.)
- Main value proposition (what problem does it solve?)
- 3-5 key features/capabilities

Optional but valuable:
- Color preference (primary color for brand)
- Design style (minimalista+energía, dark, corporativo, startup, etc.)
- 2-3 example testimonials or user quotes
- Pricing tiers (if applicable)
- Target audience
- Competitors or design inspiration
```

### Step 2: Choose Design Pattern

Based on product type, recommend one of these proven patterns:

**Pattern A: Minimalista + Energía** (Recommended for: AI tools, startups, tech products)
- Light background (white/light gray)
- Vibrant accent color (neon green, electric blue, vibrant purple)
- Modern sans-serif typography (Inter, Poppins, Montserrat)
- 3D isometric illustrations or clean mockups
- High whitespace, generous spacing
- Dark text on light background
- **Similar to**: Nexocube, Vercel, Linear

**Pattern B: Dark Mode Modern** (Recommended for: Developer tools, SaaS, enterprise)
- Dark background (#0f0f0f, #1a1a1a)
- Accent colors (green, blue, gold)
- Gradient backgrounds with subtle animations
- Sleek modern aesthetic
- High contrast text
- Glassmorphism effects optional
- **Similar to**: OpenAI, Anthropic, high-end tech brands

**Pattern C: Corporativo Profesional** (Recommended for: B2B, consulting, established brands)
- Light/neutral backgrounds
- Conservative color palette (blue, navy, gray)
- Professional photography or illustrations
- Traditional hierarchy
- Formal typography choices
- Clear structure and organization

**Pattern D: Startup/Creative** (Recommended for: Agencies, creative tools, indie makers)
- Playful color combinations
- Bold typography choices
- Custom illustrations
- Asymmetric layouts
- Energetic animations
- Personality-driven messaging

### Step 3: Generate React Component

Create a fully functional React landing page with:

1. **Smart Component Structure**
   - Reusable components (Button, Card, Feature, Testimonial, etc.)
   - Clean separation of concerns
   - Easy to customize and extend

2. **Responsive Grid System**
   - Mobile: 1 column, optimized spacing
   - Tablet (md): 2 columns where appropriate
   - Desktop (lg): 3-4 columns, full layouts

3. **Tailwind CSS Styling**
   - No custom CSS needed
   - Consistent spacing (8px grid)
   - Semantic color naming
   - Smooth transitions and hover states

4. **Accessibility (WCAG AA)**
   - Semantic HTML (nav, section, article, etc.)
   - Color contrast ≥4.5:1 for text
   - ARIA labels where needed
   - Keyboard navigable
   - Focus states visible

5. **Modern Features**
   - Smooth scroll animations (fade-in, slide-up)
   - Interactive hover effects
   - CTA buttons with multiple states
   - Responsive images/mockups
   - Mobile menu (hamburger nav if needed)

### Step 4: Customize and Iterate

Ask user for feedback on:
- Color choices and overall feel
- Section order and content
- Typography and sizing
- Animations and interactions
- Mobile responsiveness

Iterate until satisfied, then:
- Export as `.jsx` file
- Provide Tailwind CDN link for quick testing
- Include setup instructions for local development

## Design System Reference

### Color Palette (Nexocube-Inspired)

**Light Mode (Default):**
```
Primary: #CCFF00 (Neon Green - accent/CTA)
Secondary: #2D2D2D (Dark Charcoal - text/headings)
Background: #FFFFFF (White)
Surface: #F5F5F5 (Light Gray)
Text Primary: #2D2D2D
Text Secondary: #666666
Borders: #E0E0E0
```

**Dark Mode:**
```
Primary: #CCFF00 (Same accent)
Secondary: #FFFFFF (White text)
Background: #0F0F0F (Very dark)
Surface: #1A1A1A
Text Primary: #FFFFFF
Text Secondary: #CCCCCC
Borders: #333333
```

**Alternative Color Options:**
- Tech Blue: Primary #007AFF, Secondary #0051BA
- Corporate Navy: Primary #003366, Secondary #004080
- Modern Purple: Primary #8B5CF6, Secondary #6D28D9
- Professional Green: Primary #059669, Secondary #047857

### Typography

**Font Family**: Inter, Poppins, or Montserrat (sans-serif)

**Scale (Desktop):**
- H1: 56-64px, bold, line-height 1.2
- H2: 40-48px, bold, line-height 1.3
- H3: 28-32px, semibold, line-height 1.4
- H4: 20-24px, semibold, line-height 1.5
- Body: 16px, regular, line-height 1.6
- Small: 14px, regular, line-height 1.5

**Scale (Mobile):**
- H1: 32-36px
- H2: 24-28px
- H3: 20-24px
- Body: 14-16px

### Spacing System (8px grid)

```
8px   (xs) - small gaps, inline spacing
16px  (sm) - section padding, small gaps
24px  (md) - standard padding
32px  (lg) - section spacing
48px  (xl) - large section spacing
64px (2xl) - hero padding, major sections
```

### Components Reference

All landing pages include these reusable components:

1. **Navigation Bar**
   - Logo, menu links, CTA button
   - Sticky on scroll
   - Mobile hamburger menu
   - Active state indication

2. **Hero Section**
   - Large headline (H1)
   - Supporting subheading
   - Primary + Secondary CTAs
   - Hero visual (image, illustration, 3D visual)
   - Background pattern or gradient (optional)

3. **Feature Card**
   - Icon (24-32px)
   - Title (H4)
   - Description (body text)
   - Optional: badge, arrow, link

4. **Testimonial Card**
   - Avatar image (48-64px, rounded)
   - Quote/testimonial text
   - Author name + role + company
   - Star rating (optional)
   - Optional: company logo

5. **CTA Section**
   - Headline + description
   - Primary button
   - Optional: secondary button or link
   - Background color or gradient

6. **Pricing Card**
   - Tier name
   - Price (with currency)
   - Description
   - Feature list with checkmarks
   - CTA button
   - "Popular/Recommended" badge (optional)

7. **Footer**
   - Logo area
   - Link columns (Product, Company, Resources, Legal)
   - Newsletter signup
   - Social media icons
   - Copyright info

## Code Generation Guidelines

### File Structure Output

```
landing-page.jsx
├── Imports (React, Icons from lucide-react, etc.)
├── Color Configuration (object at top)
├── Component definitions (reusable components)
└── Main export (App/Landing component)
```

### Required Libraries

- **React** (hooks: useState, useEffect for animations)
- **Tailwind CSS** (utility classes for styling)
- **lucide-react** (icons: `npm install lucide-react`)
- **Optional**: framer-motion (animations), react-icons (more icons)

### Code Quality Standards

✅ **Must have:**
- Functional components with hooks
- Clear prop interfaces/JSDoc comments
- Consistent indentation and formatting
- Mobile-responsive (tested at 375px, 768px, 1280px)
- No console errors or warnings
- Semantic HTML structure

✅ **Nice to have:**
- Smooth scroll animations (Intersection Observer)
- Active nav state on scroll
- Interactive hover effects
- Loading states for forms
- Dark mode toggle (optional)
- Accessibility features (focus states, ARIA labels)

### Testing Checklist

Before delivering, verify:

- [ ] Renders without errors in browser
- [ ] Mobile responsive (use browser devtools)
- [ ] All buttons are clickable and styled
- [ ] Text is readable on all backgrounds
- [ ] Images/mockups scale properly
- [ ] Navigation works (internal anchors)
- [ ] CTA links go to correct destinations
- [ ] Forms are functional (if included)
- [ ] Animations are smooth (no jank)
- [ ] Accessibility: keyboard navigation works
- [ ] Color contrast meets WCAG standards

## Section-by-Section Best Practices

### Hero Section
- **Goal**: Immediate value communication + drive action
- **Content**: Headline (problem-aware), subheading (solution), 2 CTAs
- **Visual**: Large, compelling image or 3D visualization
- **Layout**: 50/50 (text/visual) on desktop, stacked on mobile
- **Timing**: Users decide to continue in 3-5 seconds

### Features Section
- **Goal**: Show core value propositions
- **Format**: 3-4 features in grid (3 columns on desktop, 1 on mobile)
- **Content**: Icon + title + 1-2 line description
- **Icons**: Simple, monochrome, 32-48px
- **Optional**: Short demo video or animated icon

### Use Cases / Solutions
- **Goal**: Show relevance to specific user personas
- **Format**: Persona + their pain point + solution
- **Content**: Icon + persona name + challenge + benefits
- **Layout**: 2 columns (persona | benefits) or carousel on mobile

### Social Proof
- **Goal**: Build trust and credibility
- **Content**: Real testimonials, specific results, authentic quotes
- **Format**: Avatar + quote + name/role/company
- **Layout**: Carousel (2-3 visible) or grid (max 6 testimonials)
- **Real data**: Always use real user quotes, not AI-generated

### Pricing
- **Goal**: Clear value tiers for decision-making
- **Format**: 3 tiers side-by-side (simple, popular, premium)
- **Content**: Tier name, price, description, features list
- **Highlight**: Recommend "Popular" tier with visual distinction
- **Toggle**: Annual/Monthly with discount indicator
- **CTA**: Clear button per tier

### Footer
- **Goal**: Navigation + conversion + legal compliance
- **Content**: Logo, links, newsletter, social, copyright
- **Structure**: 4-5 columns on desktop, simplified mobile
- **CTA**: Newsletter signup or secondary CTA prominent
- **Legal**: Privacy Policy, Terms of Service links

## Workflow Example

**User says:** "Design a landing page for SAFI, my Spanish tax declaration validation tool"

**You respond:**

1. **Ask clarifying questions:**
   - "Is SAFI B2C (for individual citizens) or B2B (for tax advisors)? Both?"
   - "What's your primary color preference? (Or suggest green for tax authority connection, blue for trust)"
   - "Do you have any testimonials or case studies from beta users?"
   - "Should we include a pricing section, or keep it simple for now?"

2. **Recommend design pattern:**
   - "For a tax/compliance tool, I'd suggest Pattern A (Minimalista + Energía) with a professional green accent. Clean, trustworthy, modern."

3. **Generate the component:**
   - Create React landing.jsx with SAFI-specific sections
   - Hero: "Validates and optimizes your IRPF declaration"
   - Features: Marco Legal, Parser AEAT, Análisis, etc.
   - Use Cases: Individual filer vs. Tax Advisor
   - Social Proof: Testimonials from users
   - CTA: "Start Free Validation" + "Schedule Demo"

4. **Deliver:**
   - Save to `/mnt/user-data/outputs/safi-landing.jsx`
   - Include setup instructions
   - Ask for feedback for iteration

## Customization Guide

### Quick Tweaks (User Can Do)

1. **Change colors**: Update color config object at top of file
2. **Update text**: Find relevant sections and edit strings
3. **Swap images**: Replace `src` attributes
4. **Add sections**: Copy-paste existing section components
5. **Modify spacing**: Adjust Tailwind classes (p-8 → p-12, etc.)

### Advanced Customization (Skill Intervention)

- Add new sections (roadmap, partnerships, FAQ)
- Implement dark mode toggle
- Add animations (scroll parallax, morphing shapes)
- Integrate with forms or backend
- Create multiple color variants
- Build from Figma designs

## References and Inspiration

**Design benchmarks:**
- Nexocube (AI automation platform)
- Vercel (developer platform)
- Linear (issue tracking)
- Anthropic (AI company)
- Stripe (payments)

**Color psychology for tech:**
- Green: Trust, growth, nature (good for SaaS, health, energy)
- Blue: Stability, trust, professionalism (banking, software)
- Purple: Creativity, innovation, premium (AI, design tools)
- Orange: Energy, creativity, fun (social, consumer apps)

**Modern landing page trends:**
- Generous whitespace (not cramped)
- Large, readable typography
- Authentic testimonials with real people
- Clear value proposition in hero
- Multiple CTAs (not just one)
- Mobile-first responsive design
- Micro animations and hover states
- Glassmorphism or soft shadows
- Data visualization (charts, graphs)
- Interactive elements (demos, calculators, etc.)

---

## Output Checklist

When delivering a landing page design, ensure:

- ✅ **Code Quality**: Runs without errors, clean structure
- ✅ **Design**: Modern, professional, brand-aligned
- ✅ **Responsive**: Tested mobile/tablet/desktop
- ✅ **Accessibility**: WCAG AA compliant, keyboard navigable
- ✅ **Performance**: Fast load, smooth animations
- ✅ **Documentation**: Comments, setup instructions, customization guide
- ✅ **Deliverables**: .jsx file + color guide + typography guide
- ✅ **Ready to Deploy**: Can go live with minimal changes

---
**This skill is designed for production-ready landing pages that convert, with modern design patterns and fully functional React code.**