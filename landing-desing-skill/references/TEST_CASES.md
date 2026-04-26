# Test Cases for Landing Page Design Skill

## Test Case 1: SAFI (Spanish Tax Declaration Tool)

**User Request:**
"Design a landing page for SAFI, my Spanish IRPF tax declaration validation and optimization tool. It has two modes: Ciudadano (for individual filers) and Asesor (for tax advisors). I want it to feel modern but trustworthy. Green would be good since it connects to tax authority. Include features like legal framework validation, AEAT file parsing, interview-guided process, and risk analysis."

**Expected Outputs:**
- ✅ React component with professional structure
- ✅ Hero section highlighting "Validate and Optimize Your IRPF"
- ✅ Features grid with 4-5 features (Marco Legal, Parser, etc.)
- ✅ Section for Ciudadano vs. Asesor use cases
- ✅ Testimonials section (can be placeholder)
- ✅ Multiple CTAs: "Start Free Validation", "Schedule Demo"
- ✅ Green color scheme (primary: #059669 or similar)
- ✅ Mobile responsive
- ✅ Professional, trustworthy design

**Success Criteria:**
- [ ] Component renders without errors
- [ ] Mobile responsive (tested at 375px)
- [ ] All CTAs are clickable
- [ ] Proper Tailwind CSS usage
- [ ] Good color contrast
- [ ] Clear hierarchy and messaging
- [ ] Professional tone

---

## Test Case 2: TechStartup Product Landing

**User Request:**
"Create a landing page for my new AI automation tool for developers. It's called 'CodeFlow'. The tool helps developers automate repetitive coding tasks. I want the design to be modern, energetic, with a tech-forward feel. Blue or green would work. Target audience is indie developers and small teams."

**Expected Outputs:**
- ✅ Minimalista + Energía pattern (white + accent color)
- ✅ Hero with bold headline about automation
- ✅ 3-4 key features in grid
- ✅ Personas/use cases section (Solo dev vs. Team)
- ✅ Testimonials from beta users
- ✅ Pricing section (Free, Pro, Enterprise)
- ✅ Multiple CTAs
- ✅ Developer-focused design (code snippets optional)
- ✅ Mobile responsive

**Success Criteria:**
- [ ] Energetic, modern aesthetic
- [ ] Clear value proposition for developers
- [ ] Good information hierarchy
- [ ] Accessible color choices
- [ ] Smooth interactions
- [ ] Professional quality code

---

## Test Case 3: B2B Consulting Service

**User Request:**
"Design a professional landing page for my consulting firm, 'Strategic Growth Partners'. We help mid-size companies with digital transformation. I need something that feels established, trustworthy, and professional. Navy blue and gray. Target: C-level executives and decision makers."

**Expected Outputs:**
- ✅ Corporativo Profesional pattern
- ✅ Professional hero with clear value prop
- ✅ Services/solutions grid (not features)
- ✅ Case studies or success metrics
- ✅ Team member showcase (optional)
- ✅ Testimonials from client executives
- ✅ Clear contact CTA
- ✅ Professional photography aesthetic
- ✅ Formal, trustworthy tone

**Success Criteria:**
- [ ] Professional, established appearance
- [ ] Clear B2B messaging
- [ ] Good use of whitespace
- [ ] Traditional layout but modern styling
- [ ] Mobile responsive
- [ ] Trust-building elements

---

## Test Case 4: Creative Agency

**User Request:**
"I need a landing page for my design agency. We do branding, UI/UX design, and web development. I want something that shows our creative side - bold, colorful, a bit playful. Target: startups and small businesses looking for design help."

**Expected Outputs:**
- ✅ Creative pattern (bold colors, asymmetric)
- ✅ Portfolio/work showcase section
- ✅ Services clearly listed
- ✅ Team introduction
- ✅ Client testimonials
- ✅ Simple pricing or "Let's Talk" CTA
- ✅ Modern, personality-driven design
- ✅ Mobile responsive

**Success Criteria:**
- [ ] Creative, personality-driven design
- [ ] Portfolio integration
- [ ] Mobile responsive
- [ ] Brand personality comes through
- [ ] Clear conversion paths

---

## Evaluation Criteria

For each test case, evaluate:

### Code Quality
- [ ] No JavaScript errors or warnings
- [ ] Clean, readable component structure
- [ ] Proper use of React hooks and state
- [ ] Comments where needed
- [ ] Consistent formatting and indentation

### Design Quality
- [ ] Modern, professional appearance
- [ ] Appropriate pattern for product type
- [ ] Color choices are harmonious
- [ ] Typography is readable and hierarchical
- [ ] Whitespace is well-used

### Responsiveness
- [ ] Mobile (375px): No overflow, readable text, touch-friendly
- [ ] Tablet (768px): Good layout balance
- [ ] Desktop (1280px): Full experience, not too wide
- [ ] Images scale properly
- [ ] No content shifts between breakpoints

### Accessibility
- [ ] Text contrast ≥4.5:1
- [ ] Keyboard navigation works
- [ ] Focus states visible
- [ ] Semantic HTML structure
- [ ] Alt text on images
- [ ] Form labels if applicable

### User Experience
- [ ] Clear value proposition
- [ ] Multiple CTAs placed strategically
- [ ] Logical section order
- [ ] Information architecture makes sense
- [ ] No cognitive overload
- [ ] Easy to scan

### Customizability
- [ ] Color config easy to change
- [ ] Content is in easy-to-find strings
- [ ] Component structure allows extensions
- [ ] Comments guide customization
- [ ] Instructions provided

### Performance
- [ ] Loads quickly (no heavy dependencies)
- [ ] Animations are smooth
- [ ] No unnecessary re-renders
- [ ] Optimized for production

---

## Test Feedback Template

After running test cases, provide feedback:

```
TEST CASE: [Name]
───────────────────────────────

OVERALL RATING: ⭐⭐⭐⭐⭐ (5/5)

STRENGTHS:
- [List 2-3 things that work well]

AREAS FOR IMPROVEMENT:
- [List any issues or opportunities]

CODE QUALITY: ✅ Good
DESIGN QUALITY: ✅ Professional
RESPONSIVENESS: ✅ Excellent
ACCESSIBILITY: ✅ WCAG AA compliant
UX: ✅ Clear and intuitive

ITERATION SUGGESTIONS:
1. [Suggestion]
2. [Suggestion]

READY FOR PRODUCTION: [YES/NO]
```

---

## Running Tests

For each test case:

1. Read the user request carefully
2. Use the SKILL.md to generate the landing page
3. Create a React component with all requested sections
4. Test rendering in browser (or browser devtools simulation)
5. Check mobile responsiveness
6. Evaluate against success criteria
7. Document findings
8. Iterate if needed

---

## Common Issues to Watch For

- **Colors too similar**: Check contrast, use tools like WebAIM
- **Mobile text too small**: Minimum 14px, ideally 16px
- **Sections too long**: Add visual breaks, consider splitting
- **Too many features**: Recommend limiting to 3-5
- **Weak CTAs**: Make sure they stand out visually
- **Poor mobile layout**: Always test at 375px width
- **Inaccessible forms**: Ensure proper labels and focus states
- **Slow animations**: Keep transitions under 300ms
- **Content overload**: Encourage whitespace usage
