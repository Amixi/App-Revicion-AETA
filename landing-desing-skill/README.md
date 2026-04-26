# Landing Page Design Skill

🎨 **Professional landing page and dashboard design generator for SaaS, AI tools, and digital products.**

This skill generates fully functional React components with modern design patterns, responsive layouts, and production-ready code.

## What You Get

✅ **Production-ready React components** (JSX)
✅ **Responsive design** (mobile-first, Tailwind CSS)
✅ **Modern design patterns** (inspired by Nexocube, Vercel, Linear)
✅ **4 design patterns** (minimalista, dark mode, corporate, startup)
✅ **Professional color palettes** with accessibility built-in
✅ **Customizable components** (buttons, cards, testimonials, etc.)
✅ **Complete guide documentation** with best practices
✅ **Test cases and examples** for reference

## Quick Start

### For Claude AI Users

Simply tell Claude:

```
"Design a landing page for [your product]"
```

Or more detailed:

```
"Create a modern landing page for SAFI, my Spanish tax validation tool.
- Target: Individual filers and tax advisors
- Design: Modern but trustworthy
- Color: Green
- Features: Legal validation, AEAT parsing, risk analysis, guided interview
- Include: Hero, features, use cases, testimonials, CTAs, footer"
```

Claude will:
1. Ask clarifying questions if needed
2. Recommend a design pattern
3. Generate a complete React component
4. Test for responsiveness and accessibility
5. Provide customization guidance

### Output You Receive

A `.jsx` file containing:
- Complete React component
- Tailwind CSS styling (no external CSS files)
- All sections ready to use
- Comments for customization
- Instructions for setup

## Design Patterns

### 1. Minimalista + Energía (Recommended for Most)
Light background + vibrant accent color. Modern, energetic, perfect for startups and AI tools.
- **Example brands:** Nexocube, Vercel, Linear
- **Best for:** SaaS, AI tools, tech startups
- **Colors:** White + neon green/blue/purple

### 2. Dark Mode Moderno
Dark background + bright accent. Sleek, premium, developer-friendly.
- **Example brands:** OpenAI, GitHub (dark mode), Stripe
- **Best for:** Developer tools, enterprise SaaS, AI platforms
- **Colors:** Dark (#0F0F0F) + neon accent

### 3. Corporativo Profesional
Conservative colors, professional tone. Trust-building for B2B.
- **Example brands:** McKinsey, Goldman Sachs, enterprise software
- **Best for:** B2B, consulting, finance, established brands
- **Colors:** Navy + gray + teal

### 4. Startup/Creative
Bold colors, playful design, strong personality.
- **Example brands:** Figma, Notion, Framer
- **Best for:** Design agencies, creative tools, indie makers
- **Colors:** Custom bold combinations

## Standard Sections Included

Every landing page includes:

- **Navbar** - Logo, navigation, CTA button, sticky on scroll
- **Hero** - Attention-grabbing headline, subheading, CTAs, visual
- **Features** - 3-5 key features in grid with icons
- **Solutions/Use Cases** - Personalized workflows for different personas
- **Social Proof** - Testimonials with avatars and company info
- **CTA Section** - Additional conversion opportunity
- **Footer** - Links, newsletter signup, social media, legal

Optional additions:
- Pricing section (with annual/monthly toggle)
- Video demonstrations
- FAQ sections
- Partner logos
- Team showcase

## Customization Guide

### Quick Changes (Copy-Paste)

**1. Change primary color:**
```jsx
// At top of file:
const colors = {
  primary: "#007AFF",  // Change this to your color
  // ...
}
```

**2. Update text content:**
Find any text in quotation marks and edit directly:
```jsx
<h1>Your New Headline Here</h1>
```

**3. Add a new section:**
Copy-paste an existing section component and modify content.

**4. Change spacing:**
Update Tailwind classes:
- `py-8` → `py-16` (increases padding)
- `gap-4` → `gap-6` (increases spacing between items)

### Advanced Customization

Need more complex changes? Claude can help with:
- Adding new sections
- Implementing animations
- Dark mode toggle
- Form integration
- Backend connectivity
- SEO optimization

## Requirements

To use the generated landing page:

- **React** (built with hooks)
- **Tailwind CSS** (utility-first styling)
- **lucide-react** (optional: for icons)
- No backend required (fully static)

### Setup

```bash
# 1. Create a React project
npm create vite@latest my-landing -- --template react
cd my-landing

# 2. Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 3. Copy the landing component
# Paste your landing-page.jsx file here

# 4. Add to your main App.jsx
import Landing from './landing-page'
export default Landing

# 5. Run development server
npm run dev
```

## File Structure

```
landing-design-skill/
├── SKILL.md                          # Main skill definition
├── README.md                         # This file
├── scripts/
│   └── design_generator.py          # Helper script
└── references/
    ├── LANDING_PAGE_GUIDE.md        # Comprehensive design guide
    ├── COLOR_TYPOGRAPHY_GUIDE.md    # Color & type reference
    └── TEST_CASES.md                # Example test cases
```

## Key Features

### Responsive Design
✅ Mobile-first approach (375px → 1280px)
✅ Touch-friendly buttons (≥48px height)
✅ Readable text on all devices
✅ Images scale properly

### Accessibility (WCAG AA)
✅ Color contrast ≥4.5:1 for text
✅ Semantic HTML structure
✅ Keyboard navigation
✅ Focus states visible
✅ ARIA labels where needed

### Performance
✅ No heavy dependencies
✅ Smooth animations (<300ms)
✅ Optimized for SEO
✅ Fast load times

### Best Practices
✅ Clean component structure
✅ Reusable components
✅ Easy to customize
✅ Well-commented code
✅ Production-ready

## Common Use Cases

### SaaS Product
- 🎯 Pattern: Minimalista + Energía
- 📝 Sections: Hero, Features, Pricing, Testimonials
- 🎨 Color: Green or Blue

### AI Tool
- 🎯 Pattern: Minimalista + Energía or Dark Mode
- 📝 Sections: Hero, Capabilities, Use Cases, Social Proof, CTA
- 🎨 Color: Neon Green, Electric Blue, or Purple

### B2B Service
- 🎯 Pattern: Corporativo
- 📝 Sections: Hero, Solutions, Case Studies, Testimonials, Contact
- 🎨 Color: Navy, Gray, or Teal

### Creative Agency
- 🎯 Pattern: Startup/Creative
- 📝 Sections: Hero, Portfolio, Services, Team, Contact
- 🎨 Color: Bold custom combinations

### Developer Tool
- 🎯 Pattern: Dark Mode Moderno
- 📝 Sections: Hero, Features, Documentation, Community, Pricing
- 🎨 Color: Dark + Neon Green or Blue

## Examples in This Skill

### Test Cases Included

1. **SAFI** - Spanish tax declaration tool (B2C/B2B hybrid)
2. **CodeFlow** - AI automation tool for developers (SaaS)
3. **Strategic Growth Partners** - B2B consulting firm
4. **Creative Agency** - Design and branding services

Each test case includes:
- User request example
- Expected outputs
- Success criteria
- Design pattern recommendation

See `references/TEST_CASES.md` for full details.

## Color Palettes Quick Reference

### Minimalista + Energía
```
Primary: #CCFF00 (Neon Green)
Secondary: #2D2D2D (Dark)
Background: #FFFFFF (White)
```

### Dark Mode
```
Primary: #CCFF00 (Neon Green)
Background: #0F0F0F (Very Dark)
Text: #FFFFFF (White)
```

### Corporativo
```
Primary: #003366 (Navy)
Secondary: #004080
Accent: #009999 (Teal)
```

For detailed color palettes, see `references/COLOR_TYPOGRAPHY_GUIDE.md`

## Typography

All landing pages use professional sans-serif typography:
- **Font families:** Inter, Poppins, Montserrat, Roboto
- **H1:** 56-64px (desktop), 32-36px (mobile)
- **Body:** 16px (desktop), 14-16px (mobile)
- **Line-height:** 1.6 for body, 1.2-1.3 for headings

For detailed typography scale, see `references/COLOR_TYPOGRAPHY_GUIDE.md`

## Troubleshooting

### Component doesn't render
- Check for missing imports
- Verify Tailwind CSS is installed
- Look for syntax errors in JSX

### Styling looks wrong
- Ensure Tailwind CSS is configured correctly
- Check that all classes are valid Tailwind
- Clear browser cache

### Mobile layout broken
- Test at actual mobile width (375px)
- Check responsive Tailwind classes (sm:, md:, lg:)
- Verify images have proper sizing

### Accessibility issues
- Use WebAIM Contrast Checker for colors
- Test keyboard navigation (Tab key)
- Check alt text on images

## Support & Questions

This skill is designed to be self-contained and comprehensive.

**Need to:**
- **Change colors?** → See COLOR_TYPOGRAPHY_GUIDE.md
- **Add sections?** → See LANDING_PAGE_GUIDE.md
- **Understand patterns?** → See LANDING_PAGE_GUIDE.md
- **Customize components?** → See comments in generated code

**For complex requests,** tell Claude what you need and it will help!

## Best Practices

### Before You Start
1. Define your product clearly
2. Know your target audience
3. List 3-5 key features
4. Choose 1-2 colors (or let Claude suggest)
5. Have 2-3 testimonials ready (optional)

### During Design
1. Review mobile layout
2. Check color contrast
3. Test all buttons/links
4. Ensure text is readable
5. Verify no content is cut off

### After Deployment
1. Monitor page load time
2. Track conversion rates
3. Gather user feedback
4. Iterate and improve
5. Keep content fresh

## Version History

**v1.0** - Initial release
- 4 design patterns
- Complete landing page generation
- Full documentation
- Accessibility built-in
- Production-ready code

## License & Usage

This skill is designed to generate unlimited custom landing pages for your projects. Each generated landing page is yours to customize, deploy, and monetize.

---

**Ready to create amazing landing pages?** Tell Claude what you need!

Example prompts:
- "Design a landing page for my SaaS product..."
- "Create a modern homepage for my AI tool..."
- "Build a professional landing for my consulting business..."
- "I need a landing page for a developer tool..."

Claude will take it from there! 🚀
