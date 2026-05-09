# 🏛️ Client-Server Architecture — Online Library System

---

## 📌 Overview

This project follows a **2-Tier Client-Server Architecture**:

- The **Client (Frontend)** is what the user sees and interacts with in the browser.
- The **Server (Backend)** handles all the business logic and data.
- They communicate over **HTTP using a REST API**.

```
┌─────────────────────┐          HTTP / REST API         ┌──────────────────────┐
│                     │  ──── fetch("/api/books") ──▶    │                      │
│   CLIENT            │                                  │   SERVER             │
│   (Browser)         │  ◀──── JSON Response ────        │   (Node.js/Express)  │
│   HTML + CSS + JS   │                                  │   localhost:4000     │
└─────────────────────┘                                  └──────────────────────┘
```

---

## 🖥️ CLIENT — The Frontend

**Location:** `frontend/` → `index.html`, `styles.css`, `app.js`

**Technology:** Pure Vanilla HTML, CSS, and JavaScript — no frameworks.

### What it does:
- Renders the UI: navigation, book lists, dashboard, modals
- Manages user **session state** in a `currentUser` variable (in memory)
- Sends HTTP requests to the backend using the native `fetch()` API
- Displays responses dynamically by updating the DOM

### How navigation works (SPA-style):
There is only **one HTML page**. Different "pages" are just `<section>` elements that get shown or hidden using a CSS `.active` class — no page reloads.

```
Home | Books | My Books | Dashboard
  ▲       ▲        ▲          ▲
  └───────┴────────┴──────────┘
     Only one is visible at a time
```

### Built-in Offline Fallback (Mock Mode):
If the backend is unreachable, the frontend **automatically switches** to a local mock dataset built into `app.js` — so the UI remains functional without a server.

```javascript
// On startup:
Promise.all([fetchBooks(), fetchDashboard(), fetchAdminSummary()])
  .catch(async () => {
    useMockData = true;   // ← flip to mock mode
    showMessage("Backend offline. Running with mock data.");
    await Promise.all([fetchBooks(), fetchDashboard(), fetchAdminSummary()]);
  });
```

### Built-in Multilingual Support (i18n):
All text in the UI is translated dynamically. The user can switch between **English, Spanish, and French** without reloading.

```
HTML element:  <button data-i18n="actionBorrow">Borrow</button>
JS translates: button.textContent = translations["es"]["actionBorrow"] → "Prestar"
```

---

## ⚙️ SERVER — The Backend

**Location:** `backend/` → `server.js`, `package.json`

**Technology:** Node.js + Express.js, running on **port 4000**.

**Data Storage:** In-memory JavaScript arrays (no database — data resets on server restart).

### What it does:
- Exposes a **REST API** that the frontend calls
- Handles authentication (register/login)
- Manages book borrowing and returning logic
- Returns all responses as **JSON**
- Also **serves the frontend files** as static assets

### API Endpoints at a Glance:

| Method | Endpoint | What it does |
|--------|----------|--------------|
| `POST` | `/api/auth/register` | Create a new user account |
| `POST` | `/api/auth/login` | Authenticate a user |
| `GET`  | `/api/books?q=` | Get all books (with optional search) |
| `POST` | `/api/books/:id/borrow` | Mark a book as borrowed |
| `POST` | `/api/books/:id/return` | Mark a book as returned |
| `GET`  | `/api/dashboard/:userId` | Get user stats + history |
| `GET`  | `/api/admin/summary` | Get library-wide statistics |

---

## 🔄 Communication Flow (Step by Step)

Here is what happens when a user **borrows a book**:

```
1. User clicks "Borrow" button in the browser
        │
2. Frontend calls:
   fetch("http://localhost:4000/api/books/3/borrow", {
     method: "POST",
     body: JSON.stringify({ userId: 1 })
   })
        │
3. Express server receives the request
   → Finds the book by ID
   → Checks if it's available
   → Marks it as borrowed
   → Adds entry to user's history
        │
4. Server responds with JSON:
   { "message": "Book borrowed successfully." }
        │
5. Frontend receives the response
   → Shows a success toast message
   → Re-fetches books, dashboard, and admin summary
   → Re-renders the UI — all without a page reload
```

---

## 🗂️ Project Structure Summary

```
New folder/
├── backend/
│   ├── server.js        ← Express REST API + data logic
│   └── package.json     ← Dependencies (express, cors)
│
└── frontend/
    ├── index.html       ← Single page shell + all sections
    ├── styles.css       ← All visual styling
    └── app.js           ← All UI logic, API calls, i18n, mock mode
```

---

## ✅ Key Architecture Decisions (Summary for Presentation)

| Decision | Reason |
|---|---|
| **No database** | Prototype-level project; data lives in server memory |
| **No frontend framework** | Keeps it simple — pure JS is sufficient for this scale |
| **Offline mock fallback** | Ensures the UI works even without starting the backend |
| **i18n built into client** | No server involvement needed for language switching |
| **Single HTML file** | SPA-like experience with minimal complexity |
| **Backend also serves frontend** | Simplifies deployment — one server handles everything |
