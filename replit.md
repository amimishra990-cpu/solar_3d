# Solar System Explorer - Interactive 3D Planetary Simulation

## Overview

This is an interactive 3D solar system visualization application that allows users to explore planets and exoplanets in a scientifically-inspired virtual environment. The application features a realistic rendering of celestial bodies, their orbits, and a habitable zone indicator, with detailed information panels for each planet. Built as a full-stack web application, it combines immersive 3D graphics with educational planetary data.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **React 18** with TypeScript for UI components
- **Three.js** via `@react-three/fiber` and `@react-three/drei` for 3D rendering
- **Vite** as the build tool and development server
- **TailwindCSS** for styling with a custom dark theme
- **Radix UI** components for accessible UI elements

**Design Patterns:**
- Component-based architecture with clear separation between 3D scene components and UI overlays
- State management using Zustand for global application state (solar system controls, game phase, audio)
- Custom hooks pattern for reusable logic (mobile detection)
- The 3D scene is rendered in a full-viewport Canvas with absolutely-positioned UI overlays

**Key Architectural Decisions:**
1. **Logarithmic Orbit Scaling:** Uses logarithmic distance calculations (`Math.log10(distance + 1) * 8 + 2`) to make orbital spacing visually comprehensible while maintaining accurate relative data
2. **Pointer Events Management:** UI overlays use `pointer-events-none` on containers with `pointer-events-auto` on interactive elements to allow 3D interaction underneath
3. **Animation Frame Loop:** Uses `useFrame` from react-three/fiber for smooth 60fps animations synchronized with the browser's rendering
4. **Client-Only Rendering:** All 3D rendering happens client-side with no server-side rendering requirements

### Backend Architecture

**Technology Stack:**
- **Express.js** server with TypeScript
- **Node.js** runtime (ESM modules)
- **Vite middleware** for development with HMR (Hot Module Replacement)

**Design Patterns:**
- Minimal REST API structure (routes prefixed with `/api`)
- In-memory storage implementation with interface-based design for future database integration
- Separation of concerns: routing, storage, and server setup in distinct modules
- Development/production environment handling with conditional Vite setup

**Key Architectural Decisions:**
1. **Development vs Production:** Uses Vite middleware in development for HMR; serves static files in production
2. **Storage Interface:** Implements `IStorage` interface with `MemStorage` class, allowing easy swap to database-backed storage
3. **Error Handling:** Centralized error handler middleware for consistent API responses
4. **Request Logging:** Custom middleware logs API requests with timing information (truncated to 80 characters)

### Data Architecture

**Database Schema (Drizzle ORM):**
- **PostgreSQL** dialect configured via Neon serverless driver
- **Users table:** Basic schema with id, username, password (prepared for authentication)
- Schema defined in shared directory for use across client/server
- Migration files generated in `/migrations` directory

**Planetary Data Model:**
- Static data structure defining planets with scientific properties (mass, radius, temperature, habitability)
- Mixed dataset of solar system planets and exoplanets with boolean flags
- Star data model for central celestial body
- Habitable zone defined by inner/outer radius boundaries

**State Management:**
- **useSolarSystem:** Controls planet selection, orbit visibility, simulation speed, pause state
- **useGame:** Manages game phases (ready/playing/ended) - appears to be legacy from template
- **useAudio:** Controls background music and sound effects with mute functionality

### External Dependencies

**3D Graphics & Animation:**
- `three.js` - Core 3D rendering engine
- `@react-three/fiber` - React renderer for Three.js
- `@react-three/drei` - Helper components for Three.js
- `@react-three/postprocessing` - Visual effects pipeline
- `vite-plugin-glsl` - GLSL shader support

**Database & ORM:**
- `@neondatabase/serverless` - Neon PostgreSQL serverless driver
- `drizzle-orm` with PostgreSQL dialect
- `drizzle-kit` - Database migration tools
- `drizzle-zod` - Schema validation with Zod

**UI Component Libraries:**
- `@radix-ui/*` - Accessible headless UI components (20+ components)
- `lucide-react` - Icon library
- `class-variance-authority` - Component variant styling
- `tailwindcss` - Utility-first CSS framework

**State & Data Management:**
- `zustand` - Lightweight state management (with selector subscription middleware)
- `@tanstack/react-query` - Server state management and caching

**Development Tools:**
- `tsx` - TypeScript execution for Node.js
- `esbuild` - Fast bundler for server code
- `@replit/vite-plugin-runtime-error-modal` - Development error overlay

**Session Management:**
- `express-session` - Session middleware (likely for future authentication)
- `connect-pg-simple` - PostgreSQL session store

**Build Pipeline:**
- Frontend: Vite bundles React app to `/dist/public`
- Backend: esbuild bundles Express server to `/dist/index.js`
- Assets: Support for 3D models (`.gltf`, `.glb`) and audio files (`.mp3`, `.ogg`, `.wav`)