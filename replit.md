# GreenCity Landscaping Website

## Overview

GreenCity is a premium landscaping and floral design company website serving residential, corporate, and hospitality clients in New York City. The application is a full-stack web platform built with React and Express, featuring a sophisticated design system inspired by high-end design studios and luxury hospitality brands. The site showcases the company's services including floral arrangements, interior/exterior plant design, and maintenance programs, with an emphasis on elegant visual storytelling through large, immersive imagery and sophisticated minimalism.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type safety and modern component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing (alternatives considered: React Router - chosen for minimal bundle size)

**UI Component System**
- shadcn/ui component library built on Radix UI primitives for accessible, unstyled components
- Tailwind CSS for utility-first styling with custom design tokens
- Custom design system following "sophisticated minimalism" principles with generous spacing
- Component architecture using class-variance-authority for variant management

**State Management**
- TanStack Query (React Query) for server state management and API caching
- React Hook Form for form state with Zod validation integration
- Local component state with React hooks for UI interactions

**Design Principles**
- Typography: Cormorant Garamond (serif headlines), Inter (sans-serif body), Playfair Display (accent)
- Layout: Generous spacing (py-16 to py-32 desktop sections), max-w-7xl containers
- Color system: HSL-based with CSS custom properties for theme consistency
- Responsive breakpoint: 768px mobile threshold

### Backend Architecture

**Server Framework**
- Express.js running in ESM mode for modern JavaScript features
- TypeScript for end-to-end type safety
- HTTP server creation with native Node.js http module

**API Design**
- RESTful API endpoints under `/api` prefix
- JSON request/response format with proper content-type headers
- Zod schema validation for request bodies before processing
- Structured error responses with success/failure indicators

**Storage Layer**
- In-memory storage implementation (MemStorage class) for contact inquiries
- Interface-based design (IStorage) allowing future database implementations
- UUID generation for unique record identifiers
- Timestamp tracking for data creation

**Development vs Production**
- Vite middleware integration in development for HMR
- Static file serving in production from compiled dist directory
- Request logging with timing for API endpoints
- Environment-based configuration through process.env

### External Dependencies

**Database**
- Drizzle ORM configured for PostgreSQL (via @neondatabase/serverless)
- Schema definition using Drizzle's pg-core column types
- Migration support through drizzle-kit
- Note: Currently using in-memory storage; database integration is configured but not actively used

**Email Service**
- Nodemailer for SMTP email delivery
- Configurable SMTP credentials via environment variables (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS)
- Contact form notifications sent to business email (CONTACT_EMAIL env var)
- Fallback logging when SMTP is not configured

**Third-Party UI Libraries**
- Radix UI: Comprehensive collection of unstyled, accessible components (@radix-ui/react-*)
- Lucide React: Icon library for consistent iconography
- React Icons: Supplementary icons (social media icons via react-icons/si)
- CMDK: Command menu component
- Embla Carousel: Carousel/slider functionality
- Recharts: Data visualization (configured but not actively used)
- Vaul: Drawer component for mobile interactions

**Development Tools**
- Replit-specific plugins: vite-plugin-runtime-error-modal, vite-plugin-cartographer, vite-plugin-dev-banner
- PostCSS with Tailwind CSS and Autoprefixer
- ESBuild for production server bundling

**Fonts**
- Google Fonts CDN: Cormorant Garamond, Inter, Playfair Display
- Preconnected font loading for performance optimization

**Environment Configuration**
- DATABASE_URL: PostgreSQL connection string (required for Drizzle)
- SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS: Email service credentials
- CONTACT_EMAIL: Recipient for contact form submissions
- NODE_ENV: Environment indicator (development/production)