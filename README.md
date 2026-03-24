# PR ProTemplates

A production-ready web application for browsing, filtering, and saving professional Premiere Pro templates. Built with Next.js, TypeScript, Tailwind CSS, and a comprehensive design system.

## Features

- 🎨 **Design System**: Custom color tokens, typography, spacing, and radius scales
- 🔍 **Advanced Filtering**: Search, category filters, tag-based filtering
- ❤️ **Save Templates**: localStorage-based template favoriting (ready for DB upgrade)
- 🎭 **Dark Mode**: Full dark mode support with persistent preferences
- 📱 **Responsive Design**: Mobile-first responsive layout
- ♿ **Accessible**: Proper semantic HTML, ARIA labels, focus states
- 🔐 **Production-Ready**: HTTPS, security headers, CSP
- 🐳 **Docker Ready**: Docker and docker-compose setup included

## Tech Stack

- **Framework**: Next.js 16+ (App Router, TypeScript)
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom CVA-based components
- **Forms**: react-hook-form + Zod validation
- **Icons**: lucide-react
- **Utilities**: class-variance-authority, clsx, tailwind-merge
- **Animations**: framer-motion (for future use)
- **Reverse Proxy**: Caddy (HTTPS)

## Project Structure

```
src/
  app/                    # Next.js app directory
    page.tsx             # Home landing page
    templates/
      page.tsx           # Templates listing with filters
      [id]/page.tsx      # Template detail page
    auth/
      sign-in/page.tsx   # Login form
      sign-up/page.tsx   # Registration form
    dashboard/page.tsx   # User dashboard with saved templates
  components/
    ui/                  # Reusable UI components
      Button.tsx
      Card.tsx
      Badge.tsx
      Alert.tsx
      Input.tsx
      Textarea.tsx
      Select.tsx
      Checkbox.tsx
      Slider.tsx
      Skeleton.tsx
    layout/
      Navbar.tsx         # Main navigation with search & dark mode
      Footer.tsx         # Footer with links
    templates/
      TemplateCard.tsx   # Template preview card
      Filters.tsx        # Filter sidebar
  data/
    templates.ts         # Mock template data (18 templates)
  lib/
    utils.ts             # Utility functions (cn, clsx, tailwind-merge)
    storage.ts           # localStorage wrapper
    validation.ts        # Zod schemas for forms
  styles/
    theme.css            # Design system tokens (colors, radius)
public/
  templates/             # Template thumbnail images (placeholder)
```

## Getting Started

### Architecture Overview

This repository now contains a **three-tier architecture**:

1. **Frontend** – Next.js application running on port `3000`.
2. **Backend** – Express.js REST API serving `/api` endpoints on port `4000`.
3. **Reverse Proxy** – Caddy handles HTTPS and routes traffic to either service.

The frontend communicates with the backend via relative `/api` calls. In development, Caddy (or Next.js in dev mode) proxies those requests to `http://localhost:4000`.

The backend is located in the `/backend` directory and uses an in-memory mock store. It is structured to make a future migration to a database straightforward.

### Prerequisites

- Node.js 18+ and npm/yarn
- **Docker & Docker Compose** (required for containerized development)
  - Ensure the `docker` CLI is available in your PATH (`docker --version`).
  - On Windows install [Docker Desktop](https://www.docker.com/products/docker-desktop).
  - If you see `docker: command not found` or `docker-compose: command not
    recognized`, Docker isn't installed or not running; follow the platform
    instructions above before running `docker-compose up`.


### Local Development (HTTP)

#### Frontend

```bash
# Install frontend dependencies
npm install

# Run Next.js development server on http://localhost:3000
npm run dev
```

#### Backend

```bash
cd backend
npm install
# development mode with automatic TypeScript recompilation
npm run dev

# build for production
npm run build
# start production server
npm start
```

Both servers run independently; the frontend will call `http://localhost:4000/api` when the backend is running. You can also start Caddy to proxy both services if desired (see below).

```bash
# Build frontend for production
npm run build

# Start frontend production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

The frontend and backend each read configuration from environment files.

- **Frontend** (placed at project root):
  ```env
  NEXT_PUBLIC_API_URL=/api          # used by `src/lib/api.ts` (Caddy routes to backend)
  ```
  You can also set `NEXT_PUBLIC_API_URL` to the full backend URL when bypassing the proxy (e.g. `http://localhost:4000/api`).

- **Backend** (copy `backend/.env.example` to `backend/.env` and adjust):
  ```env
  PORT=4000
  NODE_ENV=development
  FRONTEND_URL=http://localhost:3000
  ALLOWED_ORIGINS=http://localhost:3000,https://localhost,http://protemplates.local,https://protemplates.local
  ```

## Backend API Endpoints

The backend exposes a simple REST API under `/api` (served by Express). Responses always follow the shape `{ success: boolean, data?: T, error?: string }`.

| Method | Path                    | Description                                    |
|--------|-------------------------|------------------------------------------------|
| GET    | `/api/templates`        | List all templates                             |
| GET    | `/api/templates/:id`    | Fetch a single template by ID                  |
| POST   | `/api/auth/login`       | Authenticate user (body: `{ email, password }`)|
| POST   | `/api/auth/register`    | Create new user (body: `{ name, email, password }`)
| GET    | `/api/user/saved`       | Get templates saved by current user
| POST   | `/api/user/save`        | Save a template (body: `{ templateId }`)
| POST   | `/api/user/unsave`      | Remove saved template (body: `{ templateId }`)

Authentication is handled by a simple bearer token returned on login/registration. The token is just a UUID string representing a session and is valid until the server restarts. Store it in `localStorage` (key `token`) and the frontend API client (`src/lib/api.ts`) will include it automatically on requests to `/api/user/*`.

> **Note:** This is a demo implementation without any real password hashing or database.  The backend checks for any non-empty email/password and creates a new user if the email is not already registered.  Feel free to replace `backend/src/data/mock.ts` with database logic and swap the session handling with JWTs or another system.

The mock storage lives in `backend/src/data/mock.ts` and can be swapped for a real database by replacing the class methods.

## Run with Caddy HTTPS

### Option 1: Docker Compose (Recommended)

This setup runs Next.js and Caddy as separate containers with automatic HTTPS using Caddy's internal CA.

#### Prerequisites:
- Docker and Docker Compose installed
- Windows: Add `127.0.0.1 protemplates.local` to `C:\Windows\System32\drivers\etc\hosts`
- macOS/Linux: Add `127.0.0.1 protemplates.local` to `/etc/hosts`

#### Steps:

```bash
# Start the services
docker-compose up

# The app will be available at https://protemplates.local
```

**How it works:**
- Caddy listens on `https://protemplates.local` and acts as a reverse proxy
- All requests are forwarded to Next.js running inside a separate container
- Caddy uses an internal CA to generate a self-signed certificate
- The certificate is automatically trusted by modern browsers on localhost

#### Certificate Trust (First Time):
When you first visit `https://protemplates.local`, your browser will show a certificate warning. This is safe because:
- The certificate is generated by Caddy's internal CA
- It's only valid for local development
- You can proceed past the warning or (optional) install Caddy's CA in your system trust store:

```bash
# On Windows
certutil -addstore -f "Root" "C:\path\to\caddy\root.crt"

# On macOS
sudo security add-trusted-cert -d -r trustRoot -k ~/Library/Keychains/login.keychain-db ~/Library/Application\ Support/Caddy/pki/authorities/local/root.crt

# On Linux
sudo cp ~/.local/share/caddy/pki/authorities/local/root.crt /etc/ssl/certs/
sudo update-ca-certificates
```

---

### Option 2: Manual Setup (HTTP + External Caddy)

If you prefer not to use Docker, run Caddy and Next.js separately:

#### Step 1: Install Caddy

```bash
# On Windows (via Chocolatey)
choco install caddy

# On macOS (via Homebrew)
brew install caddy

# On Linux
sudo apt install caddy  # Debian/Ubuntu
```

#### Step 2: Update hosts file

Add `127.0.0.1 protemplates.local` to your hosts file (same as Docker option).

#### Step 3: Start Next.js

```bash
npm run dev
# Runs on http://localhost:3000
```

#### Step 4: Start Caddy

```bash
caddy run -c Caddyfile.dev
# Listens on https://protemplates.local (port 443)
# Reverse proxies to localhost:3000
```

#### Step 5: Access the app

```
https://protemplates.local
```

---

## Production Deployment

### Using Caddyfile.prod

For production, use the provided `Caddyfile.prod`:

1. **Update your domain**: Replace `example.com` and `www.example.com` with your actual domain.

2. **Deploy Next.js**: Host your Next.js app on your server (port 3000).

3. **Install Caddy on production server**:

   ```bash
   wget https://github.com/caddyserver/caddy/releases/download/v2.x.x/caddy_x.x.x_linux_amd64.tar.gz
   tar xzf caddy_x.x.x_linux_amd64.tar.gz
   sudo mv caddy /usr/local/bin/
   ```

4. **Copy Caddyfile.prod** and configure:

   ```bash
   sudo caddy run -c Caddyfile.prod
   ```

5. **Features included**:
   - ✅ Automatic HTTPS with Let's Encrypt
   - ✅ Security headers (HSTS, X-Frame-Options, CSP, etc.)
   - ✅ Compression (gzip)
   - ✅ HTTP → HTTPS redirect

### Production Docker Setup

For containerized production, update `docker-compose.yml` with your production settings and domain, or use:

```bash
docker build -t protemplates:latest .
docker run -p 3000:3000 protemplates:latest
```

Then run Caddy separately pointing to your server's IP.

---

## Design System

All colors, spacing, and typography follow **strict design tokens**:

### Colors
- **Primary**: #3B82F6 (blue)
- **Secondary**: #94A3B8 (slate)
- **Accent**: #A855F7 (purple)
- **Semantic**: Success, Info, Warning, Destructive
- **Neutral**: Background, Foreground, Muted, Border, Card

### Spacing Scale (Tailwind)
Multiples of 4px: `1 (4px) → 2 (8px) → 3 (12px) → 4 (16px) → 6 (24px) → 8 (32px) ...`

### Border Radius
- `sm`: 6px
- `md`: 8px (default)
- `lg`: 10px (primary)
- `xl`: 14px

### Typography
- **H1**: 32px / 500 weight / 1.5 line-height
- **H2**: 24px / 500 / 1.5
- **H3**: 20px / 500 / 1.5
- **Body**: 16px / 400 / 1.5
- **Label**: 16px / 500 / 1.5

All tokens are defined in `src/styles/theme.css` as CSS variables and integrated with Tailwind.

---

## Dark Mode

Dark mode is supported out of the box:

- **Detection**: Uses `prefers-color-scheme` media query
- **Persistence**: Toggle button in navbar stores preference in localStorage
- **Implementation**: CSS variables switch colors automatically
- **Initialization**: Script in root layout checks localStorage on page load

```typescript
// Example usage
if (localStorage.getItem('darkMode') === 'true') {
  document.documentElement.classList.add('dark');
}
```

---

## Authentication & Data

### Demo Implementation
- Auth pages (`/auth/sign-in`, `/auth/sign-up`) accept any credentials
- User data stored in localStorage (development only)
- Dashboard (`/dashboard`) shows logged-in user's saved templates

### Upgrade Path
Replace localStorage with:
- Database (PostgreSQL, MongoDB, etc.)
- Auth service (NextAuth.js, Firebase, Supabase, etc.)
- API endpoints

Current structure is ready for these upgrades.

---

## Template Data

18 mock templates included in `src/data/templates.ts`:

```typescript
interface Template {
  id: string;
  title: string;
  category: string;
  tags: string[];
  isFree: boolean;
  price: number;
  downloads: number;
  thumbnail: string;
  description: string;
  author: string;
  rating: number;
}
```

**Categories**: Transitions, Color Grading, Titles, Social Media, Effects, Corporate, Wedding, YouTube, Gaming, Real Estate, Podcast, Music, News, Education, Fashion, Vlog, Documentary

Replace with real data by updating `src/data/templates.ts` or connecting to an API.

---

## Available Scripts

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Production
npm run build        # Build for production
npm start            # Start production server

# Linting
npm run lint         # Run ESLint

# Docker
docker-compose up    # Start with Caddy
docker-compose down  # Stop services
```

---

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (responsive design)

---

## Security

- ✅ Content Security Policy headers
- ✅ HSTS (Strict-Transport-Security)
- ✅ X-Frame-Options (clickjacking prevention)
- ✅ X-Content-Type-Options (MIME sniffing prevention)
- ✅ Referrer-Policy
- ✅ HTTPS only (via Caddy)
- ✅ No server identification headers

---

## Performance

- ✅ Image optimization (Next.js Image)
- ✅ Gzip compression via Caddy
- ✅ CSS-in-JS with Tailwind (minimal bundle)
- ✅ Code splitting (App Router)
- ✅ Dark mode without flash (script in head)

---

## Contributing

This project follows Next.js best practices:
- TypeScript for type safety
- ESLint for code quality
- Tailwind for consistent styling
- Component-driven development

---

## License

This project is open source and available under the MIT License.

---

## Support & Troubleshooting

### Caddy Certificate Issues
If you see SSL errors:
1. Clear browser cache
2. Restart Caddy: `docker-compose down && docker-compose up`
3. On manual setup, remove `~/.caddy` folder and restart

### Dark Mode Not Working
- Check browser console for localStorage errors
- Clear localStorage: `localStorage.clear()`
- Reload page

### Templates Not Showing
- Check `src/data/templates.ts` exists
- Ensure images path is correct in `public/templates/`

### Docker Build Issues
- Clear images: `docker-compose down --rmi all`
- Rebuild: `docker-compose up --build`

---

**Built with ❤️ for creators**
