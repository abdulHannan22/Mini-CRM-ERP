# Mini ERP + CRM

A full-stack ERP/CRM application with a Node.js/Express backend and a React/Vite frontend.

## Features
- User authentication and authorization
- Customer management
- Product and inventory management
- Challan creation and tracking
- Dashboard analytics
- Responsive UI

## Project Structure
- backend/ - Express + TypeScript API server
- frontend/ - React + Vite client app
- prisma/ - Prisma schema and seed files

## Tech Stack
### Backend
- Node.js
- Express
- TypeScript
- Prisma ORM
- JWT authentication
- CORS

### Frontend
- React
- Vite
- TypeScript
- React Router
- Axios
- TanStack React Query

## Prerequisites
Make sure you have installed:
- Node.js (v18 or newer recommended)
- npm
- PostgreSQL or another supported database for Prisma

## Environment Setup
Create a .env file in the backend folder with the following variables:

```env
PORT=6000
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/mini_erp_crm"
JWT_SECRET="your_jwt_secret"
CLIENT_URL="http://localhost:3000"
```

## Installation
From the project root, install dependencies for both apps:

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Database Setup
From the backend folder, run:

```bash
npx prisma generate
npx prisma db push
npm run seed
```

## Running the Project
### Start the backend
```bash
cd backend
npm run dev
```
The API will run on:
- http://localhost:6000

### Start the frontend
```bash
cd frontend
npm run dev
```
The frontend will run on:
- http://localhost:3000

## API Health Check
You can verify the backend is running at:

```bash
http://localhost:6000/health
```

## Default Login
If seeded data is available, you can log in with the seeded credentials from the backend seed file.

## Build for Production
```bash
cd backend
npm run build

cd ../frontend
npm run build
```

## Notes
- The frontend uses Vite proxying so requests to /api are forwarded to the backend during development.
- If you change the backend port, update the Vite proxy target in frontend/vite.config.ts.
