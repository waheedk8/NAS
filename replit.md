# MEP Dubai - Construction Services Website

## Overview

This is a full-stack web application for MEP Dubai, a mechanical, electrical, and plumbing contractor based in Dubai. The application serves as a professional showcase and lead generation platform, featuring company information, service portfolios, project galleries, and a contact form system. Built with modern web technologies, it provides a responsive and professional online presence for the construction company.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, professional design
- **State Management**: TanStack Query (React Query) for server state management and API caching
- **Build Tool**: Vite for fast development and optimized production builds
- **Component Structure**: Modular component architecture with UI components, page components, and feature-specific sections

### Backend Architecture
- **Framework**: Express.js with TypeScript for the API server
- **API Design**: RESTful endpoints following standard HTTP conventions
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Request Processing**: JSON body parsing and URL-encoded form handling
- **Development Integration**: Hot module replacement and development server integration with Vite

### Data Storage Solutions
- **Primary Database**: PostgreSQL configured through Drizzle ORM
- **Schema Management**: Drizzle Kit for database migrations and schema synchronization
- **Development Storage**: In-memory storage implementation for development/testing
- **Schema Definition**: Centralized schema definitions in shared directory for type safety across frontend and backend

### Authentication and Authorization
- **Current Implementation**: No authentication system implemented
- **Session Handling**: Basic session configuration present (connect-pg-simple) but not actively used
- **Security**: Basic CORS and request validation through Zod schemas

### External Dependencies
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **UI Components**: Radix UI primitives with shadcn/ui styling
- **Form Handling**: React Hook Form with Zod validation resolvers
- **Email Integration**: Prepared for Nodemailer integration (commented placeholder)
- **Development Tools**: Replit-specific development plugins and error overlay
- **Font Services**: Google Fonts integration for typography
- **Image Hosting**: Unsplash for high-quality stock photography

### Key Architectural Decisions

**Monorepo Structure**: The application uses a monorepo approach with separate client, server, and shared directories, enabling code sharing between frontend and backend while maintaining clear separation of concerns.

**Type-Safe API Communication**: Shared TypeScript schemas ensure type safety across the full stack, with Zod providing runtime validation and TypeScript compile-time checking.

**Component-First Frontend**: The UI is built using a component-first approach with shadcn/ui providing a consistent design system and Radix UI ensuring accessibility compliance.

**Database-First Backend**: The backend is designed around a PostgreSQL database with Drizzle ORM providing type-safe database operations and automatic schema generation.

**Development-Optimized Setup**: The configuration prioritizes developer experience with hot reloading, error overlays, and integrated development tools while maintaining production readiness.