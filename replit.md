# ExpertConnect Platform

## Overview

ExpertConnect is a professional marketplace web application that connects clients with world-class experts across various domains. The platform allows users to browse, search, and filter experts by category, skills, price range, and other criteria. It features a modern React frontend with a Node.js/Express backend and uses PostgreSQL for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives for accessibility
- **Styling**: TailwindCSS with custom dark theme configuration
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API endpoints with JSON responses
- **Request Handling**: Express middleware for JSON parsing, CORS, and request logging
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development Server**: Vite integration for hot module replacement in development

### Data Layer
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema**: Centralized schema definition in `shared/schema.ts` using Drizzle with Zod validation
- **Storage Pattern**: Repository pattern with interface-based storage abstraction (`IStorage`)
- **Data Models**: Expert entities with categories, skills, pricing, ratings, and availability status
- **Migrations**: Drizzle Kit for database schema management and migrations

### Authentication & Security
- **Session Management**: Connect-pg-simple for PostgreSQL-backed session storage
- **Input Validation**: Zod schemas for runtime type validation on both client and server
- **CORS**: Configured for cross-origin requests with credential support

### Development & Build System
- **TypeScript**: Strict configuration with path mapping for clean imports
- **Build Process**: Vite for frontend bundling and esbuild for server-side bundling
- **Development Tools**: Hot reload, runtime error overlay, and Replit integration
- **Code Organization**: Monorepo structure with shared types and utilities

## External Dependencies

### Database & Storage
- **Neon Database**: Serverless PostgreSQL database hosting via `@neondatabase/serverless`
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect support

### UI & Component Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives including dialogs, dropdowns, navigation menus, and form controls
- **Lucide React**: Modern icon library for consistent iconography
- **TailwindCSS**: Utility-first CSS framework with PostCSS processing

### Development & Build Tools
- **Vite**: Fast build tool and development server with React plugin
- **ESBuild**: JavaScript bundler for production server builds
- **TypeScript**: Static type checking and enhanced developer experience

### State Management & Data Fetching
- **TanStack Query**: Server state management with caching, background updates, and optimistic updates
- **React Hook Form**: Performant form library with minimal re-renders

### Additional Utilities
- **Date-fns**: Modern date utility library for date formatting and manipulation
- **Class Variance Authority**: Type-safe variant API for component styling
- **CLSX & Tailwind Merge**: Utility functions for conditional CSS class management