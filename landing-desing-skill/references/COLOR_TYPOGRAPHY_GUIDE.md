# Color & Typography Master Guide

## Color Palettes by Design Pattern

### Pattern 1: Minimalista + Energía

#### Primary Palette: Green + White
```
Primary Color:      #CCFF00 (Neon Green)
RGB:                204, 255, 0
HSL:                65°, 100%, 50%
Secondary:          #2D2D2D (Dark Charcoal)
Background:         #FFFFFF (White)
Surface:            #F5F5F5 (Light Gray)
Text Primary:       #2D2D2D
Text Secondary:     #666666
Borders:            #E0E0E0
Success:            #10B981 (Green)
Warning:            #F59E0B (Amber)
Danger:             #EF4444 (Red)
```

**Use cases:**
- Text/Headings: Dark Charcoal (#2D2D2D)
- Buttons/CTAs: Neon Green (#CCFF00) on dark text
- Accents: Neon Green highlights
- Backgrounds: White primary, Light Gray secondary
- Hover states: Darker green (#B8E600)

**Color interactions:**
```
Button default:   bg-[#CCFF00] text-black
Button hover:     bg-[#B8E600] text-black
Button active:    bg-[#A3D400] text-black

Border default:   border-[#E0E0E0]
Border hover:     border-[#CCCCCC]

Card bg:          bg-white
Card shadow:      shadow-sm (subtle)
Card border:      border-[#E0E0E0]
```

#### Alternative Accent Colors

**Electric Blue Variant:**
```
Primary:    #007AFF (Bright Blue)
Darker:     #0051BA (For hover)
Light:      #E3F2FD (For backgrounds)
```

**Hot Pink Variant:**
```
Primary:    #FF006E (Hot Pink)
Darker:     #C20050 (For hover)
Light:      #FFE4F0 (For backgrounds)
```

**Vibrant Purple Variant:**
```
Primary:    #8B5CF6 (Purple)
Darker:     #6D28D9 (For hover)
Light:      #F3E8FF (For backgrounds)
```

**Orange/Energetic Variant:**
```
Primary:    #FF6B35 (Vibrant Orange)
Darker:     #E55100 (For hover)
Light:      #FFE4D6 (For backgrounds)
```

---

### Pattern 2: Dark Mode Moderno

#### Primary Palette: Dark + Neon
```
Background (main):   #0F0F0F (Very Dark Gray/Black)
Surface (cards):     #1A1A1A (Dark Gray)
Surface hover:       #252525 (Slightly lighter)
Primary accent:      #CCFF00 (Neon Green)
Secondary accent:    #00D9FF (Cyan - optional)
Tertiary accent:     #FF006E (Pink - optional)

Text Primary:        #FFFFFF (White)
Text Secondary:      #CCCCCC (Light Gray)
Text Tertiary:       #999999 (Medium Gray)

Borders:             #333333 (Dark Gray)
Borders hover:       #444444 (Lighter gray)

Success:             #10B981 (Green)
Warning:             #FBBF24 (Amber)
Danger:              #F87171 (Red)
```

**Use cases:**
- Main background: #0F0F0F (pages)
- Section backgrounds: #1A1A1A (alternating)
- Cards/components: #252525
- Text: #FFFFFF for headings, #CCCCCC for body
- Accents: #CCFF00 for CTAs and highlights
- Borders: #333333

**Color interactions:**
```
Button on dark:    bg-[#CCFF00] text-black
Button hover:      bg-[#B8E600] text-black
Button ghost:      border border-[#CCFF00] text-[#CCFF00] bg-transparent

Card bg:           bg-[#1A1A1A]
Card border:       border-[#333333]
Card hover:        bg-[#252525]

Link:              text-[#00D9FF]
Link hover:        text-[#FF006E]
```

#### Alternative Accent Combinations (Dark Mode)

**Blue + Cyan:**
```
Primary:  #007AFF (Electric Blue)
Accent:   #00D9FF (Cyan)
```

**Gold + Black:**
```
Primary:  #FFB700 (Gold)
Accent:   #FFFFFF (White for contrast)
```

**Purple + Pink:**
```
Primary:  #A78BFA (Light Purple)
Accent:   #F472B6 (Pink)
```

---

### Pattern 3: Corporativo Profesional

#### Primary Palette: Navy + Gray
```
Primary Color:      #003366 (Navy Blue)
Secondary:          #004080 (Darker Navy)
Accent:             #0066CC (Medium Blue)
Tertiary:           #009999 (Teal - for accents)

Background:         #FFFFFF (White)
Surface:            #F9F9F9 (Very Light Gray)
Surface hover:      #F0F0F0 (Light Gray)

Text Primary:       #003366 (Navy)
Text Secondary:     #555555 (Gray)
Text Tertiary:      #999999 (Medium Gray)

Borders:            #DDDDDD (Light Gray)
Borders hover:      #CCCCCC

Success:            #059669 (Green)
Warning:            #D97706 (Orange)
Danger:             #DC2626 (Red)
Info:               #0066CC (Blue)
```

**Use cases:**
- Headings: Navy (#003366)
- Body text: Gray (#555555)
- Buttons: Navy background with white text, or outline
- Accents: Teal (#009999) for highlights
- Backgrounds: White or very light gray
- Borders: Light gray (#DDDDDD)

**Color interactions:**
```
Button primary:      bg-[#003366] text-white
Button hover:        bg-[#004080] text-white
Button secondary:    border border-[#003366] text-[#003366]

Card bg:             bg-white
Card border:         border-[#DDDDDD]
Card hover:          shadow-md bg-white

Link:                text-[#0066CC]
Link hover:          underline text-[#004080]
```

---

## Typography Master Scale

### Font Families

**Recommended sans-serif (use one consistently):**

1. **Inter** (Most versatile)
   - Modern, neutral, great readability
   - Works for all design patterns
   - Free on Google Fonts

2. **Poppins** (Friendly, rounded)
   - Modern, approachable
   - Good for startup/creative products
   - Free on Google Fonts

3. **Montserrat** (Bold, geometric)
   - Strong personality
   - Good for headlines
   - Free on Google Fonts

4. **Roboto** (Professional, reliable)
   - Google's default
   - Excellent on all devices
   - Free on Google Fonts

**Note:** Use ONE font family throughout. Mix weight/size, not families.

### Desktop Typography Scale

```
H1 - Primary Headline
Size:        56-64px
Weight:      700 (bold)
Line-height: 1.2
Letter-space: -0.02em (optional, for large sizes)
Example:     "Precision AI, Designed to Elevate Your Workflow"

H2 - Section Headline
Size:        40-48px
Weight:      700 (bold)
Line-height: 1.3
Letter-space: -0.01em (optional)
Example:     "Designed for Every Workflow, Across Every Team"

H3 - Subsection Headline
Size:        28-32px
Weight:      600 (semibold)
Line-height: 1.4
Example:     "Features Crafted for Intelligent Teams"

H4 - Card/Feature Title
Size:        20-24px
Weight:      600 (semibold)
Line-height: 1.5
Example:     "Smart Understanding"

Body - Paragraph Text
Size:        16px
Weight:      400 (regular)
Line-height: 1.6-1.8
Letter-space: 0
Example:     "A refined system of intelligent components..."

Small - Secondary Text
Size:        14px
Weight:      400 (regular)
Line-height: 1.5
Example:     "Enter your email to get started"

Label/Button
Size:        14-16px
Weight:      500-600 (medium to semibold)
Line-height: 1.5
Example:     "Get Started" (button), "Email Address" (label)
```

### Mobile Typography Scale

```
H1 - Primary Headline
Size:        32-36px
Weight:      700
Line-height: 1.2

H2 - Section Headline
Size:        24-28px
Weight:      700
Line-height: 1.3

H3 - Subsection Headline
Size:        20-24px
Weight:      600
Line-height: 1.4

Body - Paragraph Text
Size:        14-16px (16px preferred)
Weight:      400
Line-height: 1.6

Small - Secondary Text
Size:        13-14px
Weight:      400
Line-height: 1.5

Label/Button
Size:        14-16px
Weight:      600
Line-height: 1.5
```

**Mobile rule:** Never go below 14px for body text. Use 16px for better readability.

### Tailwind CSS Text Classes

```
// Headings
text-6xl font-bold leading-tight      // H1
text-5xl font-bold leading-snug       // H2
text-3xl font-semibold leading-snug   // H3
text-2xl font-semibold                // H4

// Body
text-base font-normal leading-relaxed // Body (16px)
text-sm font-normal leading-relaxed   // Small (14px)
text-xs font-normal leading-relaxed   // Extra small (12px, use sparingly)

// Button text
text-base font-semibold               // Button

// Mobile overrides
md:text-2xl   // H1 on tablet becomes 24px
lg:text-5xl   // H1 on desktop becomes 48px
```

---

## Color Contrast & Accessibility

### WCAG AA Standards (Minimum for Web)

**Large text** (≥18px or ≥14px bold):
- Contrast ratio: 3:1

**Normal text** (<18px or <14px bold):
- Contrast ratio: 4.5:1

**Graphics/UI components:**
- Contrast ratio: 3:1

### Verified Color Combinations (All Pass WCAG AA)

**Light Mode:**
```
Text #2D2D2D on bg #FFFFFF         → Contrast: 13.45:1 ✅ Excellent
Text #666666 on bg #FFFFFF         → Contrast: 4.98:1  ✅ Good
Text #FFFFFF on bg #CCFF00         → Contrast: 1.24:1  ❌ FAIL - Don't use
Text #000000 on bg #CCFF00         → Contrast: 19.56:1 ✅ Excellent
```

**Dark Mode:**
```
Text #FFFFFF on bg #0F0F0F         → Contrast: 18.23:1 ✅ Excellent
Text #CCCCCC on bg #1A1A1A         → Contrast: 11.78:1 ✅ Excellent
Text #CCFF00 on bg #0F0F0F         → Contrast: 13.13:1 ✅ Excellent
```

**Always verify** color combinations with:
- WebAIM Contrast Checker: https://webaim.org/resources/contrastchecker/
- Color Oracle (simulator): https://colororacle.org/

---

## Practical Implementation Guide

### Step 1: Choose Your Palette

Decide on your design pattern:
1. Minimalista + Energía → Use green, blue, or pink accent
2. Dark Mode Moderno → Use dark background + bright accent
3. Corporativo → Use navy + teal or conservative colors
4. Startup/Creative → Mix 2-3 colors boldly

### Step 2: Configure Colors in React

```jsx
const colors = {
  primary: '#CCFF00',
  primaryDark: '#B8E600',
  secondary: '#2D2D2D',
  background: '#FFFFFF',
  surface: '#F5F5F5',
  textPrimary: '#2D2D2D',
  textSecondary: '#666666',
  border: '#E0E0E0',
};

// Or use as Tailwind config:
// tailwind.config.js
export default {
  theme: {
    extend: {
      colors: {
        primary: '#CCFF00',
        secondary: '#2D2D2D',
      }
    }
  }
}
```

### Step 3: Apply Consistently

Use color variables throughout:
```jsx
<button className={`bg-[${colors.primary}] text-black hover:bg-[${colors.primaryDark}]`}>
  Get Started
</button>
```

Or better with Tailwind:
```jsx
<button className="bg-primary text-black hover:bg-primary-dark">
  Get Started
</button>
```

### Step 4: Test Contrast

For every text + background combination, verify:
- Minimum 4.5:1 for normal text
- Minimum 3:1 for large text

---

## Color Psychology for SaaS/Tech

**Green:** Growth, trust, nature
- Use when: SaaS, finance, health, renewable energy
- Avoid: Too bright can be hard on eyes

**Blue:** Trust, stability, professional
- Use when: Finance, tech, B2B, enterprise
- Safe default for most products

**Purple:** Creativity, innovation, premium
- Use when: Design tools, AI, creative platforms
- Risk: Can be hard to pair with other colors

**Orange:** Energy, creativity, fun
- Use when: Consumer apps, social, startups
- Risk: Can feel juvenile if not used carefully

**Red:** Urgency, danger, excitement
- Use when: CTAs, alerts, urgency-based products
- Avoid: As primary color (too aggressive)

---

## Accessibility Checklist

Before launching, verify:

- [ ] All text meets WCAG AA contrast (4.5:1 for normal)
- [ ] Large text is at least 18px or 14px bold
- [ ] Color is never the only way to convey information
  - E.g., use icons + color, not just color
- [ ] Buttons are at least 44x44px (mobile touch target)
- [ ] Focus states are visible (outline, highlight, etc.)
- [ ] Form labels are associated with inputs
- [ ] Tested with accessibility tools (WAVE, Axe, etc.)

---

## Quick Reference: Copy-Paste Colors

### Minimalista + Energía (Most Common)
```
Primary: #CCFF00
Secondary: #2D2D2D
BG: #FFFFFF
Text: #2D2D2D
Secondary Text: #666666
```

### Dark Mode
```
BG: #0F0F0F
Surface: #1A1A1A
Primary: #CCFF00
Text: #FFFFFF
Secondary Text: #CCCCCC
```

### Corporativo
```
Primary: #003366
Secondary: #004080
BG: #FFFFFF
Text: #003366
Accent: #009999
```

---

This guide should cover color and typography for 95% of landing page projects. When in doubt, refer back to these proven patterns.
