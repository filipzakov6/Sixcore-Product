# Full-Stack Web Application (NestJS + Next.js)

A simple full-stack web application inspired by Twitter, allowing users to create accounts, post short tweets and interact with content.  
The project focuses on clean architecture, clear separation between backend and frontend and straightforward local development.

---

## Tech Stack

### Backend
- NestJS
- Prisma ORM
- SQLite
- TypeScript

### Frontend
- Next.js
- React
- TypeScript

---

---

## Environment Variables

Create a `.env` file inside the `sixcore-product-api` folder:

```
DATABASE_URL=your_database_url_here
APP_KEY=your_secret_key_here
```

> The project uses a minimal environment setup.

---

## Running the Project Locally

### Backend

```
cd sixcore-product-api
npm install
npm run start:dev
```

Backend will be available at:

```
http://localhost:3001
```

---

### Frontend

```
cd sixcore-product-frontend
npm install
npm run dev
```

Frontend will be available at:

```
http://localhost:3000
```

---

## Features

- Clean backend structure with NestJS
- Prisma for database access
- Simple environment configuration
- Separate backend and frontend setup
- CORS enabled for local development

---

## Future Improvements

- User profiles with bio and avatar
- Improved authentication and authorization
- Pagination and infinite scroll for posts
- Better UI/UX and responsive design
- Deployment to production environment
