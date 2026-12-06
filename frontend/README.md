# Teagan Couto - Portfolio
 
A full-stack portfolio application built for **COMP229 - Web Application Development** (Fall 2026, Centennial College).
 
The public site presents my projects, services, and references. A separate admin area lets me create, edit, and delete that content. Every entry is stored in MongoDB through a REST API, and every page reads its data back from that database.
 
## Live Site
 
| | Link |
|---|---|
| Frontend | https://teagancouto-portfolio.onrender.com/ |
| Backend API | https://teagancouto-portfolio-backend.onrender.com/ |
 
> **Note:** The backend runs on a free hosting tier and goes to sleep when idle. The first request after a quiet period can take 30 to 60 seconds. Pages will fill in once it wakes up.
 
## Features
 
**Public pages**
- Home with featured projects loaded from the database
- About
- Projects, Services, and Reviews (references), all loaded from the database
- Contact form
**Admin area** (`/admin`, linked from the navbar and footer)
- Dashboard linking to every management page
- Full CRUD (create, read, update, delete) for:
  - Users
  - Projects
  - Services
  - References
- List pages with delete confirmation, plus add and edit forms
- Loading, error, and empty states on every page
## Tech Stack
 
| Layer | Technology |
|---|---|
| Frontend | React 19, React Router, Vite |
| State management | React hooks (`useState`, `useEffect`) |
| Backend | Node.js, Express 5 |
| Database | MongoDB Atlas with Mongoose |
| Hosting | Render |
 
## Project Structure
 
```
frontend/
  src/
    components/      Header, footer, layout
    pages/           Public pages and the admin dashboard
      admin/         List and form pages for each resource
    services/        API layer (api.js plus one file per resource)
    assets/          Images and files
    css/             Styles
backend/
  config/            Express and database setup
  app/
    models/          Mongoose schemas
    controllers/     Request handlers
    routes/          API routes
  server.js
```
 
## Running Locally
 
### Prerequisites
- Node.js (v18 or newer)
- A MongoDB Atlas database (or a local MongoDB instance)
### 1. Backend
 
```bash
cd backend
npm install
```
 
Create a `.env` file in `backend/`:
 
```
ATLASDB=your_mongodb_connection_string
PORT=3000
```
 
Start the server:
 
```bash
npm run dev
```
 
The API runs at `http://localhost:3000`.
 
### 2. Frontend
 
```bash
cd frontend
npm install
```
 
Create a `.env` file in `frontend/` (see `.env.example`):
 
```
VITE_API_URL=http://localhost:3000
```
 
Start the dev server:
 
```bash
npm run dev
```
 
The app runs at `http://localhost:5173`.
 
> Restart the dev server after changing `.env`. Vite only reads it at startup.
 
## Environment Variables
 
| Variable | Where | Purpose |
|---|---|---|
| `ATLASDB` | Backend | MongoDB connection string |
| `JWT_SECRET` | Backend | Secret used to sign and verify two-hour authentication tokens |
| `PORT` | Backend | Port the server listens on (defaults to 3000) |
| `VITE_API_URL` | Frontend | Base URL of the backend API, with no trailing slash |
 
On Render, `VITE_API_URL` is set to the deployed backend URL. It is read at build time, so the frontend must be redeployed after changing it. Keep `.env` files local; do not commit or include them in submission archives.

## Authentication

Users can sign up and sign in from the public pages. Passwords are hashed with bcrypt before storage, and sign-in returns a JWT that expires after two hours. The frontend stores the token in local storage and sends it as a bearer token for protected requests.

Project, service, and reference create, update, and delete routes require authentication. User update and delete routes also require authentication; user signup and sign-in are public. User API responses omit the password field.

## End-to-End Tests

Cypress tests live in `cypress/e2e/portfolioTests.cy.js`. Run the Vite frontend and backend locally, then run `npx cypress run` from `frontend/` against `http://localhost:5173`. The suite deletes the unique test project and user it creates.
 
## API Endpoints
 
Each resource supports the same five operations.
 
| Method | Path | Description |
|---|---|---|
| GET | `/api/<resource>` | List all records |
| GET | `/api/<resource>/:id` | Get one record |
| POST | `/api/<resource>` | Create a record |
| PUT | `/api/<resource>/:id` | Update a record |
| DELETE | `/api/<resource>/:id` | Delete a record |
 
Where `<resource>` is one of `projects`, `services`, `references`, or `users`.
 
Successful responses look like this:
 
```json
{
  "success": true,
  "message": "Projects retrieved successfully",
  "data": []
}
```
 
Errors return `success: false` with a `message`, which the frontend displays.
 
### Data models
 
| Resource | Fields |
|---|---|
| Projects | `title`, `description`, `completion` (date), `image` |
| Services | `title`, `description` |
| References | `name`, `testimonial`, `position`, `company` |
| Users | `firstname`, `lastname`, `email`, `password` (stored as a bcrypt hash; omitted from API responses) |
 
## Deployment
 
Both services are deployed on Render from this repository.
 
- **Backend:** web service running `npm start`, with `ATLASDB` and `JWT_SECRET` set in the environment settings.
- **Frontend:** static site built with `npm run build`, with `VITE_API_URL` set and a rewrite rule from `/*` to `/index.html` so deep links work on refresh.
## Author
 
**Teagan Couto**
COMP229 - Fall 2026 - Student ID 301543678
GitHub: https://github.com/absoluit
