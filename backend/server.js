const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));

let users = [
  {
    id: 1,
    fullName: "John Doe",
    email: "john@example.com",
    password: "123456",
    borrowedBookIds: [1, 2],
    history: [
      { bookId: 1, action: "borrowed", date: "2026-05-01" },
      { bookId: 2, action: "borrowed", date: "2026-05-02" }
    ]
  }
];

let books = [
  { id: 1, title: "Java Programming", author: "James Gosling", category: "Programming", available: false },
  { id: 2, title: "Database System Concepts", author: "Abraham Silberschatz", category: "Database", available: false },
  { id: 3, title: "Clean Code", author: "Robert C. Martin", category: "Software Engineering", available: true },
  { id: 4, title: "Head First Java", author: "Kathy Sierra", category: "Programming", available: true },
  { id: 5, title: "Effective Java", author: "Joshua Bloch", category: "Programming", available: true },
  { id: 6, title: "Computer Networks", author: "Andrew Tanenbaum", category: "Networking", available: true }
];

const getBookById = (id) => books.find((book) => book.id === Number(id));
const getUserById = (id) => users.find((user) => user.id === Number(id));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "Library backend is running" });
});

app.post("/api/auth/register", (req, res) => {
  const { fullName, email, password } = req.body;
  if (!fullName || !email || !password) {
    return res.status(400).json({ message: "fullName, email and password are required." });
  }
  if (String(password).length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters." });
  }

  const exists = users.some((user) => user.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return res.status(409).json({ message: "Email already registered." });
  }

  const newUser = {
    id: users.length + 1,
    fullName,
    email,
    password,
    borrowedBookIds: [],
    history: []
  };

  users.push(newUser);
  res.status(201).json({
    message: "Registration successful.",
    user: { id: newUser.id, fullName: newUser.fullName, email: newUser.email }
  });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "email and password are required." });
  }
  const user = users.find((entry) => entry.email.toLowerCase() === String(email).toLowerCase());

  if (!user || user.password !== password) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  res.json({
    message: "Login successful.",
    user: { id: user.id, fullName: user.fullName, email: user.email }
  });
});

app.get("/api/books", (req, res) => {
  const q = String(req.query.q || "").trim().toLowerCase();
  if (!q) {
    return res.json(books);
  }

  const filtered = books.filter((book) => {
    return [book.title, book.author, book.category].some((value) => value.toLowerCase().includes(q));
  });
  res.json(filtered);
});

app.post("/api/books/:bookId/borrow", (req, res) => {
  const { userId } = req.body;
  const user = getUserById(userId);
  const book = getBookById(req.params.bookId);

  if (!user || !book) {
    return res.status(404).json({ message: "User or book not found." });
  }
  if (!book.available) {
    return res.status(409).json({ message: "Book is already borrowed." });
  }

  book.available = false;
  user.borrowedBookIds.push(book.id);
  user.history.unshift({ bookId: book.id, action: "borrowed", date: new Date().toISOString().split("T")[0] });

  res.json({ message: "Book borrowed successfully." });
});

app.post("/api/books/:bookId/return", (req, res) => {
  const { userId } = req.body;
  const user = getUserById(userId);
  const book = getBookById(req.params.bookId);

  if (!user || !book) {
    return res.status(404).json({ message: "User or book not found." });
  }

  const hasBook = user.borrowedBookIds.includes(book.id);
  if (!hasBook) {
    return res.status(409).json({ message: "Book is not in your borrowed list." });
  }

  user.borrowedBookIds = user.borrowedBookIds.filter((id) => id !== book.id);
  book.available = true;
  user.history.unshift({ bookId: book.id, action: "returned", date: new Date().toISOString().split("T")[0] });

  res.json({ message: "Book returned successfully." });
});

app.get("/api/dashboard/:userId", (req, res) => {
  const user = getUserById(req.params.userId);
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  const currentlyBorrowed = user.borrowedBookIds.map((id) => getBookById(id)).filter(Boolean);
  const overdueCount = Math.max(0, currentlyBorrowed.length - 1);
  const returnedCount = user.history.filter((entry) => entry.action === "returned").length;

  res.json({
    user: { id: user.id, fullName: user.fullName, email: user.email },
    stats: {
      borrowedCount: currentlyBorrowed.length,
      overdueCount,
      returnedCount,
      totalBorrowed: user.history.filter((entry) => entry.action === "borrowed").length
    },
    currentlyBorrowed,
    history: user.history.slice(0, 8).map((entry) => {
      const book = getBookById(entry.bookId);
      return {
        ...entry,
        title: book ? book.title : "Unknown Book"
      };
    })
  });
});

app.get("/api/admin/summary", (req, res) => {
  const borrowedCount = books.filter((book) => !book.available).length;
  const pendingReturns = users.reduce((acc, user) => acc + user.borrowedBookIds.length, 0);

  res.json({
    totalBooks: books.length,
    totalUsers: users.length,
    borrowedCount,
    pendingReturns
  });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "frontend", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Library backend running on http://localhost:${PORT}`);
});
