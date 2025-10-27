# GreenCity Landscaping Website - Design Guidelines

## Design Approach

**Selected Approach:** Reference-Based (Experience-Focused)

**Primary References:**
- High-end design studios (Studio McGee, Homepolish) for sophisticated elegance
- Luxury hospitality websites (Four Seasons, Aman) for premium feel and visual storytelling
- Boutique plant shops (The Sill, Terrain) for nature-inspired modern aesthetic
- Portfolio platforms (Adobe Portfolio, Format) for gallery presentation excellence

**Core Principles:**
- Sophisticated minimalism with generous breathing room
- Nature as the hero through large, immersive imagery
- Elegant restraint in typography and layout
- Premium feel through quality over quantity

---

## Typography System

**Font Stack:**
- Primary: Cormorant Garamond (serif) - Elegant headlines and section titles
- Secondary: Inter (sans-serif) - Body text, buttons, navigation
- Accent: Playfair Display (serif) - Hero statements, featured quotes

**Hierarchy:**
- Hero Headlines: 3xl to 6xl (48-60px desktop)
- Section Titles: 2xl to 4xl (32-48px desktop)
- Subsections: xl to 2xl (24-32px desktop)
- Body Text: base to lg (16-18px desktop)
- Captions/Metadata: sm (14px)

**Weights:**
- Headings: 300-400 (light to regular for elegance)
- Body: 400-500 (regular to medium for readability)
- Emphasis: 600 (semibold sparingly)

---

## Layout System

**Spacing Units:** Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32
- Component padding: p-6 to p-12
- Section spacing: py-16 to py-32 (desktop), py-12 to py-20 (mobile)
- Element gaps: gap-4 to gap-8

**Container Strategy:**
- Full-width hero sections: w-full with max-w-7xl inner content
- Content sections: max-w-6xl
- Text-focused areas: max-w-4xl
- Gallery grids: max-w-7xl for maximum visual impact

**Grid Patterns:**
- Services: 3-column grid (lg), 2-column (md), 1-column (mobile)
- Portfolio: Masonry-style 3-column (lg), 2-column (md), 1-column (mobile)
- Testimonials: 2-column (lg), 1-column (mobile)

---

## Page-Specific Layouts

### Home Page
**Hero Section (90vh):**
- Full-width immersive image showcasing signature landscape/floral work
- Centered overlay with brand name, tagline, and primary CTA
- Subtle dark overlay (20-30% opacity) for text legibility
- CTA buttons with blur backdrop

**Brand Introduction (py-24):**
- Two-column layout: Left - elegant typography introducing GreenCity's philosophy; Right - curated image of floral arrangement or landscape detail
- Centered max-w-4xl for text, asymmetric image placement

**Services Preview (py-20):**
- 3-column card grid with service icons/imagery
- Each card: Image top, service title, brief description, "Learn More" link
- Hover: Subtle lift effect

**Featured Portfolio Highlight (py-24):**
- 2-column grid showcasing 4-6 standout projects
- Large imagery with project type labels
- Link to full portfolio gallery

**Social Proof (py-16):**
- Single testimonial feature with client photo, quote, and company name
- Rotating carousel or static featured quote

**Contact CTA (py-20):**
- Centered section with elegant typography
- Dual CTA: "Schedule Consultation" + "WhatsApp Us Now"
- Background: Subtle texture or soft gradient

### About Us Page
**Hero (60vh):**
- Wide image of the GreenCity team or NYC landscape work
- Overlay with "Our Story" headline

**Mission Statement (py-20):**
- Centered max-w-3xl, elegant typography
- 2-3 paragraphs about family business, NYC roots, values

**Team Introduction (py-24):**
- Grid of team members with circular photos, names, roles
- Optional: Brief bio on hover or click

**Values/Approach (py-20):**
- 3-column icon + text cards
- Each representing core value (Sustainability, Craftsmanship, Client-Focused)

### Services Page
**Services Hero (50vh):**
- Image montage or single powerful service image
- Overlay headline "Our Services"

**Service Sections (py-24 each):**
- Alternating two-column layouts for each service
- Floral Arrangements: Image left, description right
- Interior/Exterior Design: Image right, description left
- Plant Installations: Image left, description right
- Maintenance Programs: Image right, description left

Each includes:
- Service name (2xl heading)
- Detailed description (2-3 paragraphs)
- Key features list
- "Request Quote" CTA

### Portfolio/Gallery Page
**Gallery Header (py-16):**
- Title and filter options (All, Residential, Corporate, Hospitality, Floral)

**Masonry Grid:**
- 3-column masonry layout (desktop), 2-column (tablet), 1-column (mobile)
- Varying image heights for organic flow
- Hover: Overlay with project name and category
- Click: Lightbox with full image + project details

**Project Count:** Display 12-24 projects initially with "Load More" button

### Contact Page
**Contact Hero (40vh):**
- NYC landscape or office exterior image
- Overlay: "Let's Create Together"

**Contact Section (py-24):**
- Two-column layout:
  - Left: Contact form (Name, Email, Phone, Service Interest dropdown, Message)
  - Right: Contact information, office hours, WhatsApp quick link, social media icons

**Map Integration:**
- Google Maps embed showing NYC service area or office location

---

## Component Library

### Navigation
- Fixed header with transparent background on scroll
- Logo left, navigation links center/right
- Mobile: Hamburger menu with slide-out drawer
- Links: Home, About, Services, Portfolio, Contact
- "Get Quote" CTA button (always visible)

### Buttons
**Primary CTA:** 
- Medium-large size (px-8 py-3)
- Rounded corners (rounded-lg)
- Hover: Subtle lift + shadow

**Secondary CTA:**
- Outlined style
- Same size as primary
- Hover: Fill transition

**Blur Backdrop for Hero:**
- backdrop-blur-sm with semi-transparent background

### Cards
**Service Cards:**
- Image aspect ratio 4:3
- Padding p-6
- Shadow on hover
- Rounded-xl corners

**Portfolio Cards:**
- No fixed aspect ratio (masonry)
- Overlay on hover with opacity transition
- Rounded-lg corners

### Forms
- Input fields: Full-width, py-3 px-4, rounded-md
- Labels: Above inputs, text-sm, mb-2
- Textarea: min-height 150px
- Submit button: Primary CTA style, w-full

### Footer
**Multi-column layout (4 columns desktop, 1 column mobile):**
- Column 1: Logo + tagline
- Column 2: Quick Links (Services, Portfolio, About, Contact)
- Column 3: Contact info (Phone, Email, WhatsApp)
- Column 4: Social media icons + newsletter signup
- Bottom bar: Copyright, Terms, Privacy

---

## Images

**Critical Image Placements:**

1. **Home Hero:** Full-width, high-quality landscape or floral installation (1920x1080 minimum). Shows GreenCity's signature work - vibrant, professional, inspiring.

2. **Brand Introduction:** Elegant close-up of floral arrangement or plant detail (800x1000). Complements text, warm and inviting.

3. **Services Preview Cards:** Three images (600x400 each) - one for floral, one for landscape design, one for maintenance. Professional, diverse, showcase quality.

4. **Featured Portfolio:** 4-6 project images (varying sizes, 800x600 minimum). Mix of residential, corporate, hospitality work. High-resolution, professionally photographed.

5. **About Us Hero:** Team photo or NYC landscape work (1920x800). Humanizes brand, shows local connection.

6. **Services Page:** 4 large images (1200x800 each) for each service type. Detail-rich, professional photography.

7. **Portfolio Gallery:** 12-24 curated project images (varying dimensions for masonry). Best work showcased, diverse project types.

8. **Contact Page Hero:** NYC office exterior or elegant landscape (1920x600). Establishes local presence.

**Image Treatment:**
- All images professionally shot or high-quality stock
- Subtle overlays on heroes (15-30% opacity) for text contrast
- Natural, warm color grading reflecting nature-inspired brand
- No harsh filters, maintain organic feel

---

## Animations

**Minimal, Purposeful Motion:**
- Page load: Gentle fade-in for hero content (0.6s)
- Scroll: Subtle parallax on hero images (optional)
- Hover: Card lift (transform translateY -4px, 0.3s ease)
- Buttons: Scale 1.02 on hover
- Gallery lightbox: Smooth zoom-in transition

**No:**
- Auto-playing carousels
- Distracting scroll animations
- Excessive parallax effects
- Loading spinners (unless necessary)

---

## Accessibility & Responsiveness

- Minimum touch target: 44x44px for mobile
- Form labels always visible (not placeholder-only)
- Alt text for all images (descriptive, specific)
- Keyboard navigation support
- Focus states clearly visible
- Contrast ratios meet WCAG AA standards

**Breakpoints:**
- Mobile: base (< 640px)
- Tablet: md (768px)
- Desktop: lg (1024px)
- Large desktop: xl (1280px)