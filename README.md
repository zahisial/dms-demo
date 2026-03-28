# Document Management System (DMS)

A full‑stack document management application with user authentication, document creation, and section management.

## Tech Stack

- **Backend**: Node.js, Express, TypeScript, Prisma ORM, PostgreSQL, JWT, bcrypt
- **Frontend**: React (Vite), TypeScript, Tailwind CSS, custom hooks, Axios
- **Deployment**: Backend on Railway, frontend on Vercel

---

## Project Structure
dms/
├── backend/
│ ├── src/
│ │ ├── config/ # Configuration files
│ │ ├── controllers/ # Route handlers
│ │ ├── generated/prisma/ # Prisma client (auto‑generated)
│ │ ├── lib/ # Prisma client singleton
│ │ ├── middleware/ # Auth, error handling
│ │ ├── models/ # (Optional – not used with Prisma)
│ │ ├── routes/ # API endpoints
│ │ ├── services/ # Business logic
│ │ ├── utils/ # Helper functions
│ │ ├── app.ts # Express app setup
│ │ └── server.ts # Entry point
│ ├── prisma/
│ │ ├── schema.prisma # Database schema
│ │ └── migrations/ # Migration files
│ ├── .env
│ ├── package.json
│ └── tsconfig.json
└── frontend/ # Vite + React + TypeScript frontend
├── public/
├── src/
│ ├── api/ # API client functions
│ ├── assets/
│ ├── components/ # Reusable components
│ ├── contexts/ # React contexts (auth, theme)
│ ├── hooks/ # Custom hooks (useAuth, useDocuments, etc.)
│ ├── pages/ # Page components
│ ├── types/ # TypeScript type definitions
│ ├── utils/ # Helper utilities
│ ├── App.tsx
│ ├── main.tsx
│ └── index.css
├── .env
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts


---

## Prerequisites

- Node.js (v18 or later)
- PostgreSQL (local or remote)
- npm or yarn

---

## Backend Setup

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd dms/backend

   Install dependencies

bash
npm install
Configure environment variables

Copy .env.example to .env and fill in the values:

env
DATABASE_URL="postgresql://user:password@localhost:5432/dms"
JWT_SECRET="your-secret-key"
PORT=5000
Generate a strong JWT_SECRET:

bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
Run database migrations

bash
npx prisma migrate dev --name init
Start the development server

bash
npm run dev
The API will be available at http://localhost:5000.

Frontend Setup
Navigate to the frontend directory

bash
cd ../frontend
Install dependencies

bash
npm install
Configure environment variables

Create a .env file in the frontend root with the backend API URL.
Important: Vite requires environment variables to be prefixed with VITE_.

env
VITE_API_URL=http://localhost:5000/api
Start the development server

bash
npm run dev
The frontend will be available at http://localhost:5173 (or another port shown in the terminal).

API Documentation
All API endpoints are prefixed with /api.

Method	Endpoint	Description	Auth
POST	/auth/register	Register a new user	No
POST	/auth/login	Log in and get a JWT token	No
GET	/users/profile	Get current user profile	Bearer
GET	/documents	List all documents (user)	Bearer
POST	/documents	Create a new document	Bearer
GET	/documents/:id	Get a specific document	Bearer
PUT	/documents/:id	Update a document	Owner only
DELETE	/documents/:id	Delete a document	Owner/admin
POST	/documents/:id/sections	Add a section to a document	Bearer
PUT	/documents/:id/approve	Approve a document (admin)	Admin
More endpoints can be added as needed.

Deployment
Backend on Railway
Push your code to GitHub – make sure your repository contains the backend/ folder.

Create a Railway account at railway.app (sign in with GitHub).

Create a new project → Deploy from GitHub repo → select your repository.

Add a PostgreSQL database – click New → Database → PostgreSQL.

Configure the backend service:

Set Root Directory to backend.

Set Build Command: npm install && npm run build

Set Start Command: npm start

Add environment variables:

JWT_SECRET (generate a strong secret)

PORT (optional, Railway will override)

Deploy – Railway will start the deployment automatically. Check logs for any errors.

Run database migrations:

After the first successful deployment, open the Railway shell for your backend service.

Run: npx prisma migrate deploy

(If you haven’t created migrations yet, use npx prisma db push instead.)

Get your backend URL – it will be something like https://backend.up.railway.app.

Test – visit https://your-service.up.railway.app/api/health – you should see {"status":"ok"}.

Frontend on Vercel
Ensure your frontend is ready – the build output for Vite is dist. The environment variable for the API URL must be VITE_API_URL.

Push your code to GitHub (the same repository).

Create a Vercel account at vercel.com (sign in with GitHub).

Import your repository:

Click Add New → Project.

Select your repository.

Configure the project:

Root Directory: frontend

Build Command: npm run build (Vite’s default)

Output Directory: dist

Environment Variables: Add VITE_API_URL with the value of your live backend URL (e.g., https://backend.up.railway.app/api).

Deploy – Vercel will build and deploy the frontend.

Get your frontend URL – it will be something like https://your-project.vercel.app.

Test – open the URL and try to register/login. The frontend should communicate with the live backend.

Development Tips
Backend: Use npm run dev to restart on changes.

Database: Run npx prisma studio to view and edit data.

TypeScript: All backend code is type‑checked. Run npm run build to compile.

Frontend: Use npm run dev for hot‑reload; build with npm run build for production.

License
[Your chosen license, e.g., MIT]

text

---

## Step‑by‑Step Deployment Recap

### 1. Push to GitHub
Make sure your repository contains both `backend/` and `frontend/` folders, with the `.gitignore` we discussed earlier.

### 2. Deploy Backend on Railway
- New project → Deploy from GitHub.
- Add PostgreSQL database (auto‑sets `DATABASE_URL`).
- Set **Root Directory**: `backend`
- Build Command: `npm install && npm run build`
- Start Command: `npm start`
- Add `JWT_SECRET` env var.
- Deploy.
- After deploy, open Railway shell and run `npx prisma migrate deploy`.

### 3. Deploy Frontend on Vercel
- Import repository.
- Set **Root Directory**: `frontend`
- Build Command: `npm run build`
- Output Directory: `dist`
- Add `VITE_API_URL` env var (value = your Railway backend URL + `/api`).
- Deploy.

Both will auto‑redeploy on new pushes to the main branch.

---

You can now copy the full README content above and replace your existing `README.md` file. Then commit and push to GitHub.
