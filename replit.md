# Startup GPS - AI-Powered Startup Platform

## Overview

Startup GPS is a full-stack web application designed to help entrepreneurs navigate their startup journey with AI-powered tools. The platform provides three core features: idea validation, team building assistance, and roadmap generation. Built as a modern React SPA with Express backend, it offers a comprehensive solution for early-stage startup founders to validate concepts, connect with potential co-founders, and generate actionable business roadmaps.

## User Preferences

Preferred communication style: Simple, everyday language.
UI preferences: Modern sidebar navigation with comprehensive menu options including Idea Validation, Research Advisor, Team Finder, Roadmap, Dashboard, Help, and Contact.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming (dark theme focused)
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation via @hookform/resolvers

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Session Management**: connect-pg-simple for PostgreSQL session store
- **Development**: tsx for TypeScript execution in development
- **Build**: esbuild for production bundling

### Data Storage Solutions
- **Primary Database**: PostgreSQL with Neon Database serverless driver
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Schema Management**: Shared schema definitions between client and server
- **Session Storage**: PostgreSQL-backed session management
- **Development Fallback**: In-memory storage implementation for development

### Authentication and Authorization
- **Session-based Authentication**: Express sessions with PostgreSQL storage
- **User Management**: Basic user model with username/password authentication
- **Type Safety**: Shared TypeScript types between frontend and backend
- **Validation**: Zod schemas for runtime type validation

### External Dependencies
- **Database**: Neon Database (PostgreSQL-compatible serverless database)
- **UI Components**: Radix UI primitives for accessible component foundation
- **Development Tools**: Replit-specific plugins for development environment integration
- **Form Validation**: Zod for schema validation across the application
- **Date Handling**: date-fns for date manipulation and formatting
- **Carousel**: Embla Carousel for interactive UI components

The application follows a monorepo structure with clear separation between client, server, and shared code. The architecture prioritizes type safety, developer experience, and scalability while maintaining a clean separation of concerns between presentation, business logic, and data persistence layers.