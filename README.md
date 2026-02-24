# Helpdesk Backend API

This is a Support Ticket Management System built with NestJS.

## Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Setup**:
   - Copy `.env.example` to `.env`
   - Update your database credentials and `JWT_SECRET` in `.env`.

3. **Run the Server**:
   ```bash
   npm run start:dev
   ```

## Documentation

Once the server is running, interactive API documentation is available at:
`http://localhost:3000/api`

## Core Endpoints

- `POST /auth/login` — Login
- `POST /users` — Create User (Manager Only)
- `GET /tickets` — List Tickets
- `POST /tickets` — Create Ticket
- `PATCH /tickets/:id/assign` — Assign Ticket
- `PATCH /tickets/:id/status` — Update Status
- `POST /tickets/:id/comments` — Add Comment
