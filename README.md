# Online Library Prototype (Frontend + Backend)

Prototype implementation inspired by your design screenshot, now upgraded with a cleaner production-style interface and full frontend-backend integration.

## Structure

- `backend/` Express API with in-memory data
- `frontend/` Modern HTML/CSS/JS UI that consumes the API

## Backend API

Key endpoints:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/books?q=searchTerm`
- `POST /api/books/:bookId/borrow`
- `POST /api/books/:bookId/return`
- `GET /api/dashboard/:userId`
- `GET /api/admin/summary`

## Run

1. Install Node.js (LTS), which includes npm.
2. Start backend (this also serves frontend):

```bash
cd backend
npm install
npm start
```

Backend runs at `http://localhost:4000`.
Open `http://localhost:4000` in browser.

## Demo login

- Email: `john@example.com`
- Password: `123456`

## Notes

- This is a prototype: data is in-memory and resets on backend restart.
- No JWT/session persistence yet (kept intentionally simple for prototype stage).
