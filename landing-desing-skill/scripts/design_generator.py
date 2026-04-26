#!/usr/bin/env python3
"""
Landing Page Design Generator Helper
Provides templates and color configurations for quick landing page generation
"""

DESIGN_PATTERNS = {
    "minimalista_energia": {
        "name": "Minimalista + Energía",
        "description": "Light background with vibrant accent color. Modern, startup-friendly.",
        "best_for": ["AI tools", "Startups", "Tech products", "SaaS"],
        "colors": {
            "primary": "#CCFF00",  # Neon Green
            "secondary": "#2D2D2D",  # Dark Charcoal
            "background": "#FFFFFF",
            "surface": "#F5F5F5",
            "text_primary": "#2D2D2D",
            "text_secondary": "#666666",
            "borders": "#E0E0E0"
        },
        "accent_options": [
            {"name": "Neon Green", "hex": "#CCFF00"},
            {"name": "Electric Blue", "hex": "#007AFF"},
            {"name": "Vibrant Purple", "hex": "#8B5CF6"},
            {"name": "Hot Pink", "hex": "#FF006E"}
        ]
    },
    "dark_mode_modern": {
        "name": "Dark Mode Moderno",
        "description": "Dark background with accent color. Sleek, high-tech aesthetic.",
        "best_for": ["Developer tools", "Enterprise SaaS", "AI platforms"],
        "colors": {
            "primary": "#CCFF00",
            "secondary": "#FFFFFF",
            "background": "#0F0F0F",
            "surface": "#1A1A1A",
            "text_primary": "#FFFFFF",
            "text_secondary": "#CCCCCC",
            "borders": "#333333"
        }
    },
    "corporativo": {
        "name": "Corporativo Profesional",
        "description": "Conservative colors, professional tone. Enterprise-ready.",
        "best_for": ["B2B", "Consulting", "Finance", "Established brands"],
        "colors": {
            "primary": "#003366",
            "secondary": "#004080",
            "background": "#FFFFFF",
            "surface": "#F9F9F9",
            "text_primary": "#003366",
            "text_secondary": "#555555",
            "borders": "#DDDDDD"
        }
    }
}

SECTION_TEMPLATES = {
    "hero": """
Hero Section Structure:
- H1 Headline (56-64px, bold)
- H2 Subheading (18-20px, regular)
- 2 CTA Buttons (primary + secondary)
- Hero Visual (image, illustration, or 3D)
- Optional: Background pattern or gradient
- Layout: 50/50 (text | visual) desktop, stacked mobile
""",
    "features": """
Features Section:
- Section title (H2)
- 3-4 feature cards in grid
- Each card: Icon + Title (H4) + Description (2 lines max)
- Icons: 32-48px, monochrome
- Layout: 3 columns desktop, 1 mobile
- Optional: Subtle background color for cards
""",
    "use_cases": """
Use Cases / Solutions:
- Section title (H2)
- 2-4 personas/use cases
- Per persona: Icon + Name + Challenge + Benefits
- Layout: 2 columns desktop, 1 mobile
- Optional: Icon visual on left, text on right
""",
    "testimonials": """
Testimonials/Social Proof:
- Section title: "What Teams Are Saying"
- 4-6 testimonial cards
- Each: Avatar + Quote + Name + Role + Company
- Layout: Carousel (2-3 visible) or grid
- Optional: Star rating
""",
    "pricing": """
Pricing Section:
- Section title (H2)
- Toggle: Annual vs Monthly
- 3 pricing tiers (simple, popular, premium)
- Per tier: Name + Price + Description + Features list + CTA button
- Highlight: "Popular" tier with visual distinction
- Layout: 3 columns desktop, 1 mobile, stacked
""",
    "cta": """
Call-to-Action Section:
- Headline (H2 or H3)
- Description (1-2 lines)
- Primary button
- Optional: Secondary button or link
- Background: Color or gradient for contrast
""",
    "footer": """
Footer:
- Logo + brief description
- Link columns: Product, Company, Resources, Legal
- Newsletter signup
- Social media icons
- Copyright info
- Layout: 5 columns desktop, simplified mobile
"""
}

COMPONENT_SNIPPETS = {
    "button_primary": """
<button className="bg-[#CCFF00] text-black px-6 py-3 rounded-full font-semibold hover:bg-[#B8E600] transition">
  Get Started
</button>
""",
    "feature_card": """
<div className="p-8 bg-white rounded-lg border border-gray-200">
  <div className="text-4xl mb-4">🚀</div>
  <h3 className="text-xl font-semibold mb-2">Feature Title</h3>
  <p className="text-gray-600">Feature description goes here</p>
</div>
""",
    "testimonial_card": """
<div className="p-8 bg-white rounded-lg border border-gray-200">
  <p className="text-gray-700 mb-6">Testimonial quote here</p>
  <div className="flex items-center gap-4">
    <img src="avatar.jpg" alt="Name" className="w-12 h-12 rounded-full" />
    <div>
      <p className="font-semibold text-gray-900">Person Name</p>
      <p className="text-sm text-gray-600">Role at Company</p>
    </div>
  </div>
</div>
"""
}

TYPOGRAPHY_SCALE = {
    "desktop": {
        "h1": {"size": "56px", "weight": "700", "line_height": "1.2"},
        "h2": {"size": "40px", "weight": "700", "line_height": "1.3"},
        "h3": {"size": "28px", "weight": "600", "line_height": "1.4"},
        "h4": {"size": "20px", "weight": "600", "line_height": "1.5"},
        "body": {"size": "16px", "weight": "400", "line_height": "1.6"},
        "small": {"size": "14px", "weight": "400", "line_height": "1.5"}
    },
    "mobile": {
        "h1": {"size": "32px", "weight": "700", "line_height": "1.2"},
        "h2": {"size": "24px", "weight": "700", "line_height": "1.3"},
        "h3": {"size": "20px", "weight": "600", "line_height": "1.4"},
        "body": {"size": "14px", "weight": "400", "line_height": "1.6"}
    }
}

def print_design_pattern(pattern_key):
    """Print design pattern details"""
    pattern = DESIGN_PATTERNS.get(pattern_key)
    if pattern:
        print(f"\n{pattern['name']}")
        print(f"Description: {pattern['description']}")
        print(f"Best for: {', '.join(pattern['best_for'])}")
        print(f"Colors: {pattern['colors']}")

def print_all_patterns():
    """Print all available design patterns"""
    print("=" * 60)
    print("AVAILABLE DESIGN PATTERNS")
    print("=" * 60)
    for key in DESIGN_PATTERNS:
        print_design_pattern(key)
        print()

if __name__ == "__main__":
    print_all_patterns()
