const API_BASE = "http://localhost:4000/api";
let currentUser = null;
let useMockData = false;
let currentLang = localStorage.getItem("library_lang") || "en";
const localeByLang = { en: "en-US", es: "es-ES", fr: "fr-FR" };

const translations = {
  en: {
    brandTitle: "Online Library",
    brandSubtitle: "Borrow smarter, read faster",
    navHome: "Home",
    navBooks: "Books",
    navMyBooks: "My Books",
    navDashboard: "Dashboard",
    login: "Login",
    register: "Register",
    logout: "Logout",
    close: "Close",
    heroEyebrow: "Modern Digital Library Platform",
    heroTitle: "Smart library experience for global users",
    heroDesc: "Explore catalog, register members, borrow and return books, and monitor activity from one clean interface.",
    heroSearch: "Search by title, author, or category...",
    searchBooks: "Search Books",
    highlightFastSearch: "Fast Search",
    highlightAuth: "Auth + Access",
    highlightBorrow: "Borrow Flow",
    highlightDashboard: "Live Dashboard",
    adminOverview: "Admin Overview",
    adminSource: "Pulled from backend: /api/admin/summary",
    searchBooksDesc: "Discover available titles and borrow instantly.",
    bookSearch: "Type to filter by title, author or category...",
    myBorrowedBooks: "My Borrowed Books",
    myBorrowedDesc: "Manage currently borrowed books and return when done.",
    userDashboard: "User Dashboard",
    dashboardDesc: "Live reading stats and recent transaction history.",
    recentHistory: "Recent History",
    loginSubtext: "Welcome back. Please login to your account.",
    createAccount: "Create Account",
    registerSubtext: "Register to start borrowing books.",
    email: "Email",
    password: "Password",
    fullName: "Full Name",
    borrowedCount: "Books Borrowed",
    overdueCount: "Books Overdue",
    returnedCount: "Books Returned",
    totalBorrowed: "Total Borrowed",
    totalBooks: "Total Books",
    totalUsers: "Total Users",
    booksBorrowed: "Books Borrowed",
    pendingReturns: "Pending Returns",
    statusAvailable: "Available",
    statusBorrowed: "Borrowed",
    actionBorrow: "Borrow",
    actionReturn: "Return",
    noBooksFound: "No books found for this query.",
    loginToManage: "Login to manage borrowed books.",
    noBorrowedBooks: "No borrowed books right now.",
    loginToDashboard: "Login to load dashboard insights.",
    noTransactions: "No transactions yet.",
    historyBook: "Book",
    historyAction: "Action",
    historyDate: "Date",
    actionBorrowed: "Borrowed",
    actionReturned: "Returned",
    greeting: "Hi",
    msgLoginFirst: "Please login first.",
    msgBorrowed: "Book borrowed successfully.",
    msgReturned: "Book returned successfully.",
    msgWelcome: "Welcome",
    msgRegistered: "Registration successful. Please login.",
    msgLoggedOut: "You have logged out.",
    msgMock: "Backend offline. Running with mock data."
  },
  es: {
    brandTitle: "Biblioteca Online",
    brandSubtitle: "Pide libros de forma inteligente",
    navHome: "Inicio",
    navBooks: "Libros",
    navMyBooks: "Mis Libros",
    navDashboard: "Panel",
    login: "Iniciar sesion",
    register: "Registrarse",
    logout: "Cerrar sesion",
    close: "Cerrar",
    heroEyebrow: "Plataforma digital moderna de biblioteca",
    heroTitle: "Experiencia de biblioteca inteligente para usuarios globales",
    heroDesc: "Explora catalogo, registra miembros, presta y devuelve libros desde una interfaz limpia.",
    heroSearch: "Buscar por titulo, autor o categoria...",
    searchBooks: "Buscar Libros",
    highlightFastSearch: "Busqueda Rapida",
    highlightAuth: "Acceso Seguro",
    highlightBorrow: "Flujo de Prestamo",
    highlightDashboard: "Panel en Vivo",
    adminOverview: "Resumen Admin",
    adminSource: "Datos desde backend: /api/admin/summary",
    searchBooksDesc: "Descubre libros disponibles y prestalos al instante.",
    bookSearch: "Filtrar por titulo, autor o categoria...",
    myBorrowedBooks: "Mis Libros Prestados",
    myBorrowedDesc: "Gestiona tus libros y devuelvelos cuando termines.",
    userDashboard: "Panel de Usuario",
    dashboardDesc: "Estadisticas y actividad reciente.",
    recentHistory: "Historial Reciente",
    loginSubtext: "Bienvenido. Inicia sesion en tu cuenta.",
    createAccount: "Crear Cuenta",
    registerSubtext: "Registrate para empezar a pedir libros.",
    email: "Correo",
    password: "Contrasena",
    fullName: "Nombre Completo",
    borrowedCount: "Libros Prestados",
    overdueCount: "Vencidos",
    returnedCount: "Devueltos",
    totalBorrowed: "Total Prestados",
    totalBooks: "Total Libros",
    totalUsers: "Total Usuarios",
    booksBorrowed: "Libros Prestados",
    pendingReturns: "Devoluciones Pendientes",
    statusAvailable: "Disponible",
    statusBorrowed: "Prestado",
    actionBorrow: "Prestar",
    actionReturn: "Devolver",
    noBooksFound: "No se encontraron libros.",
    loginToManage: "Inicia sesion para gestionar libros.",
    noBorrowedBooks: "No tienes libros prestados.",
    loginToDashboard: "Inicia sesion para ver el panel.",
    noTransactions: "Sin transacciones.",
    historyBook: "Libro",
    historyAction: "Accion",
    historyDate: "Fecha",
    actionBorrowed: "Prestado",
    actionReturned: "Devuelto",
    greeting: "Hola",
    msgLoginFirst: "Primero inicia sesion.",
    msgBorrowed: "Libro prestado correctamente.",
    msgReturned: "Libro devuelto correctamente.",
    msgWelcome: "Bienvenido",
    msgRegistered: "Registro exitoso. Inicia sesion.",
    msgLoggedOut: "Sesion cerrada.",
    msgMock: "Backend no disponible. Modo mock activo."
  },
  fr: {
    brandTitle: "Bibliotheque En Ligne",
    brandSubtitle: "Empruntez plus intelligemment",
    navHome: "Accueil",
    navBooks: "Livres",
    navMyBooks: "Mes Livres",
    navDashboard: "Tableau",
    login: "Connexion",
    register: "Inscription",
    logout: "Deconnexion",
    close: "Fermer",
    heroEyebrow: "Plateforme de bibliotheque numerique moderne",
    heroTitle: "Experience de bibliotheque intelligente pour des utilisateurs mondiaux",
    heroDesc: "Recherchez, empruntez et suivez les activites dans une interface moderne.",
    heroSearch: "Rechercher par titre, auteur ou categorie...",
    searchBooks: "Rechercher des livres",
    highlightFastSearch: "Recherche Rapide",
    highlightAuth: "Acces Securise",
    highlightBorrow: "Flux d Emprunt",
    highlightDashboard: "Tableau en Direct",
    adminOverview: "Vue Admin",
    adminSource: "Source backend: /api/admin/summary",
    searchBooksDesc: "Decouvrez les livres disponibles et empruntez rapidement.",
    bookSearch: "Filtrer par titre, auteur ou categorie...",
    myBorrowedBooks: "Mes Livres Empruntes",
    myBorrowedDesc: "Gerez vos emprunts et retours.",
    userDashboard: "Tableau Utilisateur",
    dashboardDesc: "Statistiques en direct et historique recent.",
    recentHistory: "Historique Recent",
    loginSubtext: "Bienvenue. Connectez-vous a votre compte.",
    createAccount: "Creer un Compte",
    registerSubtext: "Inscrivez-vous pour commencer a emprunter.",
    email: "Email",
    password: "Mot de passe",
    fullName: "Nom Complet",
    borrowedCount: "Livres Empruntes",
    overdueCount: "Retards",
    returnedCount: "Livres Retournes",
    totalBorrowed: "Total Emprunts",
    totalBooks: "Total Livres",
    totalUsers: "Total Utilisateurs",
    booksBorrowed: "Livres Empruntes",
    pendingReturns: "Retours en Attente",
    statusAvailable: "Disponible",
    statusBorrowed: "Emprunte",
    actionBorrow: "Emprunter",
    actionReturn: "Retourner",
    noBooksFound: "Aucun livre trouve.",
    loginToManage: "Connectez-vous pour gerer vos livres.",
    noBorrowedBooks: "Aucun livre emprunte.",
    loginToDashboard: "Connectez-vous pour voir le tableau.",
    noTransactions: "Aucune transaction.",
    historyBook: "Livre",
    historyAction: "Action",
    historyDate: "Date",
    actionBorrowed: "Emprunte",
    actionReturned: "Retourne",
    greeting: "Bonjour",
    msgLoginFirst: "Veuillez vous connecter d abord.",
    msgBorrowed: "Livre emprunte avec succes.",
    msgReturned: "Livre retourne avec succes.",
    msgWelcome: "Bienvenue",
    msgRegistered: "Inscription reussie. Connectez-vous.",
    msgLoggedOut: "Vous etes deconnecte.",
    msgMock: "Backend indisponible. Mode mock actif."
  }
};

const mockState = {
  users: [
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
  ],
  books: [
    { id: 1, title: "Java Programming", author: "James Gosling", category: "Programming", available: false },
    { id: 2, title: "Database System Concepts", author: "Abraham Silberschatz", category: "Database", available: false },
    { id: 3, title: "Clean Code", author: "Robert C. Martin", category: "Software Engineering", available: true },
    { id: 4, title: "Head First Java", author: "Kathy Sierra", category: "Programming", available: true },
    { id: 5, title: "Effective Java", author: "Joshua Bloch", category: "Programming", available: true },
    { id: 6, title: "Computer Networks", author: "Andrew Tanenbaum", category: "Networking", available: true }
  ]
};

const messageEl = document.getElementById("message");
const bookListEl = document.getElementById("bookList");
const myBookListEl = document.getElementById("myBookList");
const statsEl = document.getElementById("stats");
const historyTableEl = document.getElementById("historyTable");
const adminSummaryEl = document.getElementById("adminSummary");
const authActionsEl = document.getElementById("authActions");
const userBadgeEl = document.getElementById("userBadge");
const langSelectEl = document.getElementById("langSelect");

function t(key) {
  return translations[currentLang]?.[key] || translations.en[key] || key;
}

function applyTranslations() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
  if (langSelectEl) {
    langSelectEl.value = currentLang;
  }
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return new Intl.DateTimeFormat(localeByLang[currentLang] || "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(date);
}

function localizeAction(action) {
  if (action === "borrowed") {
    return t("actionBorrowed");
  }
  if (action === "returned") {
    return t("actionReturned");
  }
  return action;
}

function showMessage(text, isError = false) {
  messageEl.textContent = text;
  messageEl.style.display = "block";
  messageEl.style.background = isError ? "#7f1d1d" : "#102a5f";
  setTimeout(() => {
    messageEl.style.display = "none";
  }, 2600);
}

async function apiRequest(path, options = {}) {
  if (useMockData) {
    return mockApiRequest(path, options);
  }

  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });

  let payload = {};
  try {
    payload = await response.json();
  } catch (error) {
    payload = {};
  }

  if (!response.ok) {
    throw new Error(payload.message || "Backend request failed.");
  }
  return payload;
}

function readRequestBody(options = {}) {
  if (!options.body) {
    return {};
  }
  try {
    return JSON.parse(options.body);
  } catch (error) {
    return {};
  }
}

function getMockBookById(id) {
  return mockState.books.find((book) => book.id === Number(id));
}

function getMockUserById(id) {
  return mockState.users.find((user) => user.id === Number(id));
}

async function mockApiRequest(path, options = {}) {
  const method = String(options.method || "GET").toUpperCase();
  const body = readRequestBody(options);
  const cleanPath = path.split("?")[0];
  const query = path.includes("?") ? new URLSearchParams(path.split("?")[1]) : new URLSearchParams();

  if (method === "GET" && cleanPath === "/books") {
    const q = String(query.get("q") || "").trim().toLowerCase();
    if (!q) {
      return [...mockState.books];
    }
    return mockState.books.filter((book) => {
      return [book.title, book.author, book.category].some((item) => item.toLowerCase().includes(q));
    });
  }

  if (method === "POST" && cleanPath === "/auth/login") {
    const user = mockState.users.find((entry) => entry.email.toLowerCase() === String(body.email || "").toLowerCase());
    if (!user || user.password !== body.password) {
      throw new Error("Invalid email or password.");
    }
    return {
      message: "Login successful.",
      user: { id: user.id, fullName: user.fullName, email: user.email }
    };
  }

  if (method === "POST" && cleanPath === "/auth/register") {
    if (!body.fullName || !body.email || !body.password) {
      throw new Error("fullName, email and password are required.");
    }
    if (String(body.password).length < 6) {
      throw new Error("Password must be at least 6 characters.");
    }
    const exists = mockState.users.some((user) => user.email.toLowerCase() === String(body.email).toLowerCase());
    if (exists) {
      throw new Error("Email already registered.");
    }
    const newUser = {
      id: mockState.users.length + 1,
      fullName: body.fullName,
      email: body.email,
      password: body.password,
      borrowedBookIds: [],
      history: []
    };
    mockState.users.push(newUser);
    return {
      message: "Registration successful.",
      user: { id: newUser.id, fullName: newUser.fullName, email: newUser.email }
    };
  }

  if (method === "POST" && cleanPath.startsWith("/books/") && cleanPath.endsWith("/borrow")) {
    const bookId = Number(cleanPath.split("/")[2]);
    const user = getMockUserById(body.userId);
    const book = getMockBookById(bookId);
    if (!user || !book) {
      throw new Error("User or book not found.");
    }
    if (!book.available) {
      throw new Error("Book is already borrowed.");
    }
    book.available = false;
    user.borrowedBookIds.push(book.id);
    user.history.unshift({ bookId: book.id, action: "borrowed", date: new Date().toISOString().split("T")[0] });
    return { message: "Book borrowed successfully." };
  }

  if (method === "POST" && cleanPath.startsWith("/books/") && cleanPath.endsWith("/return")) {
    const bookId = Number(cleanPath.split("/")[2]);
    const user = getMockUserById(body.userId);
    const book = getMockBookById(bookId);
    if (!user || !book) {
      throw new Error("User or book not found.");
    }
    const hasBook = user.borrowedBookIds.includes(book.id);
    if (!hasBook) {
      throw new Error("Book is not in your borrowed list.");
    }
    user.borrowedBookIds = user.borrowedBookIds.filter((id) => id !== book.id);
    book.available = true;
    user.history.unshift({ bookId: book.id, action: "returned", date: new Date().toISOString().split("T")[0] });
    return { message: "Book returned successfully." };
  }

  if (method === "GET" && cleanPath.startsWith("/dashboard/")) {
    const userId = Number(cleanPath.split("/")[2]);
    const user = getMockUserById(userId);
    if (!user) {
      throw new Error("User not found.");
    }
    const currentlyBorrowed = user.borrowedBookIds.map((id) => getMockBookById(id)).filter(Boolean);
    const overdueCount = Math.max(0, currentlyBorrowed.length - 1);
    const returnedCount = user.history.filter((entry) => entry.action === "returned").length;
    return {
      user: { id: user.id, fullName: user.fullName, email: user.email },
      stats: {
        borrowedCount: currentlyBorrowed.length,
        overdueCount,
        returnedCount,
        totalBorrowed: user.history.filter((entry) => entry.action === "borrowed").length
      },
      currentlyBorrowed,
      history: user.history.slice(0, 8).map((entry) => {
        const book = getMockBookById(entry.bookId);
        return { ...entry, title: book ? book.title : "Unknown Book" };
      })
    };
  }

  if (method === "GET" && cleanPath === "/admin/summary") {
    const borrowedCount = mockState.books.filter((book) => !book.available).length;
    const pendingReturns = mockState.users.reduce((acc, user) => acc + user.borrowedBookIds.length, 0);
    return {
      totalBooks: mockState.books.length,
      totalUsers: mockState.users.length,
      borrowedCount,
      pendingReturns
    };
  }

  throw new Error("Mock endpoint not implemented.");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function switchSection(sectionId) {
  document.querySelectorAll(".section").forEach((section) => section.classList.remove("active"));
  document.getElementById(sectionId).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach((btn) => btn.classList.remove("active"));
  document.querySelector(`[data-section="${sectionId}"]`)?.classList.add("active");
}

function updateAuthUi() {
  if (currentUser) {
    authActionsEl.innerHTML = `<button id="logoutBtn" class="ghost-btn">${t("logout")}</button>`;
    userBadgeEl.classList.remove("hidden");
    userBadgeEl.textContent = `${t("greeting")}, ${currentUser.fullName}`;
    document.getElementById("logoutBtn").addEventListener("click", logout);
  } else {
    authActionsEl.innerHTML = `
      <button id="showLogin" class="ghost-btn">${t("login")}</button>
      <button id="showRegister" class="primary-btn">${t("register")}</button>
    `;
    userBadgeEl.classList.add("hidden");
    userBadgeEl.textContent = "";
    document.getElementById("showLogin").addEventListener("click", () => openModal("loginModal"));
    document.getElementById("showRegister").addEventListener("click", () => openModal("registerModal"));
  }
}

function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
}

function closeAllModals() {
  document.querySelectorAll(".modal").forEach((modal) => modal.classList.add("hidden"));
}

function renderBooks(books) {
  if (!books.length) {
    bookListEl.innerHTML = `<div class="panel" style="padding:14px">${t("noBooksFound")}</div>`;
    return;
  }

  bookListEl.innerHTML = books
    .map((book) => {
      const canBorrow = Boolean(currentUser && book.available);
      return `
        <div class="book-item">
          <div class="book-meta">
            <strong>${escapeHtml(book.title)}</strong>
            <small>${escapeHtml(book.author)} - ${escapeHtml(book.category)}</small>
            <span class="badge ${book.available ? "available" : "borrowed"}">${book.available ? t("statusAvailable") : t("statusBorrowed")}</span>
          </div>
          <button class="primary-btn borrow-btn" data-book-id="${book.id}" ${canBorrow ? "" : "disabled"}>
            ${t("actionBorrow")}
          </button>
        </div>
      `;
    })
    .join("");

  document.querySelectorAll(".borrow-btn").forEach((btn) => {
    btn.addEventListener("click", () => borrowBook(btn.dataset.bookId));
  });
}

function renderMyBooks(books) {
  if (!currentUser) {
    myBookListEl.innerHTML = `<div class="panel" style="padding:14px">${t("loginToManage")}</div>`;
    return;
  }
  if (!books.length) {
    myBookListEl.innerHTML = `<div class="panel" style="padding:14px">${t("noBorrowedBooks")}</div>`;
    return;
  }

  myBookListEl.innerHTML = books
    .map((book) => {
      return `
      <div class="book-item">
        <div class="book-meta">
          <strong>${escapeHtml(book.title)}</strong>
          <small>${escapeHtml(book.author)} - ${escapeHtml(book.category)}</small>
          <span class="badge borrowed">${t("statusBorrowed")}</span>
        </div>
        <button class="ghost-btn return-btn" data-book-id="${book.id}">${t("actionReturn")}</button>
      </div>
      `;
    })
    .join("");

  document.querySelectorAll(".return-btn").forEach((btn) => {
    btn.addEventListener("click", () => returnBook(btn.dataset.bookId));
  });
}

function renderDashboard(data) {
  statsEl.innerHTML = `
    <div class="stat"><span>${t("borrowedCount")}</span><strong>${data.stats.borrowedCount}</strong></div>
    <div class="stat"><span>${t("overdueCount")}</span><strong>${data.stats.overdueCount}</strong></div>
    <div class="stat"><span>${t("returnedCount")}</span><strong>${data.stats.returnedCount}</strong></div>
    <div class="stat"><span>${t("totalBorrowed")}</span><strong>${data.stats.totalBorrowed}</strong></div>
  `;

  historyTableEl.innerHTML = `
    <table>
      <thead><tr><th>${t("historyBook")}</th><th>${t("historyAction")}</th><th>${t("historyDate")}</th></tr></thead>
      <tbody>
        ${
          data.history.length
            ? data.history
                .map(
                  (entry) => `
              <tr>
                <td>${escapeHtml(entry.title)}</td>
                <td>${escapeHtml(localizeAction(entry.action))}</td>
                <td>${escapeHtml(formatDate(entry.date))}</td>
              </tr>
            `
                )
                .join("")
            : `<tr><td colspan="3">${t("noTransactions")}</td></tr>`
        }
      </tbody>
    </table>
  `;
}

function renderAdminSummary(summary) {
  adminSummaryEl.innerHTML = `
    <div class="stat"><span>${t("totalBooks")}</span><strong>${summary.totalBooks}</strong></div>
    <div class="stat"><span>${t("totalUsers")}</span><strong>${summary.totalUsers}</strong></div>
    <div class="stat"><span>${t("booksBorrowed")}</span><strong>${summary.borrowedCount}</strong></div>
    <div class="stat"><span>${t("pendingReturns")}</span><strong>${summary.pendingReturns}</strong></div>
  `;
}

async function fetchBooks(query = "") {
  const path = query ? `/books?q=${encodeURIComponent(query)}` : "/books";
  const books = await apiRequest(path);
  renderBooks(books);
}

async function fetchDashboard() {
  if (!currentUser) {
    statsEl.innerHTML = `<div class="panel" style="padding:14px">${t("loginToDashboard")}</div>`;
    historyTableEl.innerHTML = "";
    renderMyBooks([]);
    return;
  }
  const data = await apiRequest(`/dashboard/${currentUser.id}`);
  renderDashboard(data);
  renderMyBooks(data.currentlyBorrowed);
}

async function fetchAdminSummary() {
  const summary = await apiRequest("/admin/summary");
  renderAdminSummary(summary);
}

async function borrowBook(bookId) {
  try {
    if (!currentUser) {
      showMessage(t("msgLoginFirst"), true);
      return;
    }
    await apiRequest(`/books/${bookId}/borrow`, {
      method: "POST",
      body: JSON.stringify({ userId: currentUser.id })
    });
    showMessage(t("msgBorrowed"));
    const query = document.getElementById("bookSearch").value.trim();
    await Promise.all([fetchBooks(query), fetchDashboard(), fetchAdminSummary()]);
  } catch (error) {
    showMessage(error.message, true);
  }
}

async function returnBook(bookId) {
  try {
    await apiRequest(`/books/${bookId}/return`, {
      method: "POST",
      body: JSON.stringify({ userId: currentUser.id })
    });
    showMessage(t("msgReturned"));
    const query = document.getElementById("bookSearch").value.trim();
    await Promise.all([fetchBooks(query), fetchDashboard(), fetchAdminSummary()]);
  } catch (error) {
    showMessage(error.message, true);
  }
}

async function login() {
  try {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const result = await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });
    currentUser = result.user;
    updateAuthUi();
    closeAllModals();
    showMessage(`${t("msgWelcome")} ${currentUser.fullName}`);
    await Promise.all([fetchBooks(document.getElementById("bookSearch").value.trim()), fetchDashboard(), fetchAdminSummary()]);
  } catch (error) {
    showMessage(error.message, true);
  }
}

async function register() {
  try {
    const fullName = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value.trim();
    await apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify({ fullName, email, password })
    });
    closeAllModals();
    showMessage(t("msgRegistered"));
    openModal("loginModal");
  } catch (error) {
    showMessage(error.message, true);
  }
}

function logout() {
  currentUser = null;
  updateAuthUi();
  showMessage(t("msgLoggedOut"));
  fetchDashboard().catch(() => {});
  fetchBooks(document.getElementById("bookSearch").value.trim()).catch((err) => showMessage(err.message, true));
}

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchSection(btn.dataset.section));
});

document.querySelectorAll(".close-modal").forEach((btn) => btn.addEventListener("click", closeAllModals));
document.getElementById("loginBtn").addEventListener("click", login);
document.getElementById("registerBtn").addEventListener("click", register);

document.getElementById("bookSearch").addEventListener("input", (event) => {
  fetchBooks(event.target.value.trim()).catch((error) => showMessage(error.message, true));
});

document.getElementById("heroSearchBtn").addEventListener("click", () => {
  const query = document.getElementById("heroSearch").value.trim();
  document.getElementById("bookSearch").value = query;
  switchSection("books");
  fetchBooks(query).catch((error) => showMessage(error.message, true));
});

langSelectEl.addEventListener("change", () => {
  currentLang = langSelectEl.value;
  localStorage.setItem("library_lang", currentLang);
  applyTranslations();
  updateAuthUi();
  fetchBooks(document.getElementById("bookSearch").value.trim()).catch((error) => showMessage(error.message, true));
  fetchDashboard().catch(() => {});
  fetchAdminSummary().catch(() => {});
});

applyTranslations();
updateAuthUi();
Promise.all([fetchBooks(), fetchDashboard(), fetchAdminSummary()]).catch(async () => {
  useMockData = true;
  showMessage(t("msgMock"));
  await Promise.all([fetchBooks(), fetchDashboard(), fetchAdminSummary()]);
});
