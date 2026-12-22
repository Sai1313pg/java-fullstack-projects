# NESTORA — Real Estate Discovery Platform

NESTORA is a React + Vite frontend with a Java 17 / Spring Boot REST API. The backend uses H2 by default for an easy local start and can be configured for PostgreSQL.

## Included working features

- Responsive luxury-style real-estate discovery interface
- Search by city and filter by property type
- Property detail view and image gallery
- Saved properties stored in the browser (localStorage)
- Compare up to three properties side by side
- Property enquiry form saved through the Java API
- Seller property submission saved through the Java API
- Conceptual interactive floor plan and room photo previews
- Development enquiry inbox
- Sample listings seeded into the backend database
- Frontend automatically falls back to sample preview data if the API is not running

## Run locally on Windows

Requirements: Node.js 22.12+ (Node 26 is fine), Java 17+, and Apache Maven 3.9+.

### 1. Start the backend

Open a terminal in `nestora-backend` and run:

```powershell
mvn spring-boot:run
```

The API starts at `http://localhost:8080`. H2 in-memory database is used by default, so PostgreSQL is not required for a local demo. Data in H2 memory resets when the backend stops.

### 2. Start the frontend

Open a second terminal in `nestora-frontend` and run:

```powershell
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:5173`.

The Vite development server proxies `/api` requests to the backend on port 8080.

## PostgreSQL configuration

Set these environment variables before starting the backend:

```powershell
$env:DB_URL="jdbc:postgresql://localhost:5432/nestora"
$env:DB_USERNAME="postgres"
$env:DB_PASSWORD="your-password"
mvn spring-boot:run
```

Create the `nestora` database first. Do not commit real passwords to source control.

## API endpoints

- `GET /api/properties?city=&type=` — search listings
- `GET /api/properties/{id}` — property detail
- `POST /api/properties` — create listing
- `PUT /api/properties/{id}` — update listing
- `DELETE /api/properties/{id}` — delete listing
- `POST /api/enquiries` — submit enquiry
- `GET /api/enquiries` — development inbox

## Important deployment/security notes

This is a functional local portfolio/demo foundation, not a production-ready property marketplace yet. The current seller submission and enquiry inbox do not have authentication or role-based authorization. The enquiry inbox endpoint must be secured before deployment. Add proper user registration/login, seller/admin roles, server-side ownership checks, rate limiting, spam protection, file/image upload storage, privacy/consent handling, automated tests, and production database backups before handling real customers or personal data.

The interior section currently shows ordinary room photographs and a conceptual clickable floor plan. It is **not** a true 360-degree panorama viewer. A real 360 tour needs property-specific equirectangular panorama photos supplied by the property owner/photographer and should only be labelled as a 360 tour once those assets are available.

Property photos in the demo use remote Unsplash image URLs. Replace them with licensed property-specific assets before commercial use.
