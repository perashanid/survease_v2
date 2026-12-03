# SurvEase - Clean Professional Structure

This project follows a **clean, professional architecture** with clearly separated concerns and minimal clutter at the root level.

## 📁 Root Directory Structure

```
survease_v2/
├── 📄 Configuration Files (Root Level)
│   ├── package.json              # Dependencies
│   ├── tsconfig.json             # TypeScript project references
│   ├── vercel.json               # Deployment configuration
│   ├── .gitignore                # Git ignore rules
│   ├── .vercelignore             # Vercel ignore rules
│   ├── .env.example              # Environment variables template
│   └── README.md                 # Project documentation
│
├── 📂 api/                       # Serverless Entry Point
│   └── index.ts                  # Vercel serverless handler
│
├── 📂 src/                       # Backend (Node.js/Express)
│   ├── config/                   # Database & app configuration
│   ├── constants/                # Backend constants
│   ├── middleware/               # Express middleware
│   ├── models/                   # Mongoose database models
│   ├── routes/                   # API route handlers
│   ├── scripts/                  # Utility scripts
│   ├── services/                 # Business logic services
│   ├── utils/                    # Backend utilities
│   ├── validation/               # Request validation schemas
│   └── app.ts                    # Express application entry
│
├── 📂 client/                    # Frontend (React/Vite)
│   ├── components/               # React components
│   │   ├── admin/               # Admin panel components
│   │   ├── analytics/           # Analytics dashboards & charts
│   │   ├── auth/                # Authentication UI
│   │   ├── reciprocal/          # Points/rewards system
│   │   ├── shared/              # Shared UI components
│   │   ├── survey/              # Survey-specific components
│   │   └── ui/                  # Base UI components
│   ├── pages/                   # React page components
│   ├── contexts/                # React Context providers
│   ├── services/                # API service layer (Axios)
│   ├── utils/                   # Frontend utilities
│   ├── constants/               # Frontend constants
│   ├── styles/                  # Global CSS files
│   ├── assets/                  # Images, logos, etc.
│   ├── App.tsx                  # Root React component
│   ├── main.tsx                 # React entry point
│   ├── index.html               # HTML template
│   ├── App.css                  # App-level styles
│   ├── index.css                # Global styles
│   └── vite-env.d.ts           # Vite type definitions
│
├── 📂 config/                   # Build & Tool Configuration
│   ├── vite.config.ts          # Vite bundler config
│   ├── tailwind.config.js      # Tailwind CSS config
│   ├── postcss.config.js       # PostCSS config
│   ├── tsconfig.api.json       # Backend TypeScript config
│   ├── tsconfig.frontend.json  # Frontend TypeScript config
│   └── tsconfig.node.json      # Node.js TypeScript config
│
├── 📂 public/                   # Static Public Files
│   ├── favicon.png             # Site icon
│   ├── logo.png                # Logo
│   ├── 404.html                # Custom 404 page
│   └── _redirects              # Netlify redirects
│
└── 📂 dist/                     # Build Output (Generated)
    ├── app.js                  # Compiled backend
    ├── ...                     # Other backend files
    └── client/                 # Compiled frontend (static files)
```

## 🎯 Key Benefits

### Clean Root Directory
- ✅ Only 8 essential files at root level
- ✅ All configuration organized in `config/`
- ✅ Clear separation: `src/` (backend), `client/` (frontend)
- ✅ Professional, maintainable structure

### Organized Configuration
- All build configs in `config/` folder
- Separate TypeScript configs for backend/frontend
- Easy to find and update settings

### Clear Separation of Concerns
- **Backend**: Everything in `src/`
- **Frontend**: Everything in `client/`
- **Deployment**: Single `api/` entry point
- **Static Assets**: In `public/`

## 🚀 Development Commands

```bash
# Install dependencies
npm install

# Development (runs both backend & frontend)
npm run dev

# Run backend only (port 8000)
npm run dev:api

# Run frontend only (port 3000)
npm run dev:client

# Build everything
npm run build

# Build backend only
npm run build:api

# Build frontend only
npm run build:client

# Preview production build
npm run preview
```

## 🏗️ Build Process

### Backend Build
```bash
npm run build:api
```
- Compiles `src/` → `dist/` using TypeScript
- Uses `config/tsconfig.api.json`
- Output: Node.js compatible JavaScript

### Frontend Build
```bash
npm run build:client
```
- Compiles `client/` → `dist/client/` using Vite
- Uses `config/tsconfig.frontend.json`
- Output: Optimized static files (HTML, JS, CSS)
- Code splitting, minification, tree-shaking applied

## 📦 Deployment (Vercel)

The app deploys as a traditional monolithic application:

1. **Vercel runs**: `npm run build` (builds both backend & frontend)
2. **API Routes** (`/api/*`, `/health`): Handled by `api/index.ts` serverless function
3. **Frontend Routes** (all others): Served as static files from `dist/client/`
4. **Routing**: Configured in `vercel.json`

### Environment Variables
Configure these in Vercel dashboard:
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret
- `FRONTEND_URL` - Your Vercel app URL
- `GOOGLE_CLIENT_ID` - Google OAuth client ID
- `GOOGLE_CLIENT_SECRET` - Google OAuth secret
- Other optional variables in `.env.example`

## 🔧 Import Conventions

### Backend (src/)
```typescript
// Relative imports
import { User } from './models/User';
import { authMiddleware } from './middleware/auth';
import { connectDatabase } from './config/database';
```

### Frontend (client/)
```typescript
// Relative imports
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/shared/Navbar';
import { apiClient } from '../services/api';

// Absolute imports (@ alias)
import { useAuth } from '@/contexts/AuthContext';
import Navbar from '@/components/shared/Navbar';
```

## 📐 Architecture Principles

1. **Monolithic Simplicity**: One codebase, one deployment
2. **Clear Boundaries**: Backend and frontend are separate but connected
3. **Configuration Isolation**: All configs in dedicated folder
4. **Professional Structure**: Follows industry best practices
5. **Easy Navigation**: Flat, organized hierarchy
6. **Scalable**: Can easily split into microservices if needed

## 🔄 Migration Notes

This structure was reorganized from a flat root structure to improve organization:
- Moved all frontend files into `client/`
- Moved all configuration into `config/`
- Kept backend in clean `src/` folder
- Root directory now has only essential files

---

**Last Updated**: December 2026  
**Architecture**: Monolithic Full-Stack (Express + React + Vite)  
**Deployment**: Vercel Serverless
