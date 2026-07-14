# 📖 Ledger — Personal Money Journal

> A warm, minimalist personal expense tracker inspired by classic handwritten household ledger books, rebuilt as a clean and modern web application.

Unlike generic dark fintech dashboards with neon colors and glowing elements, Ledger provides a calm, offline-first personal financial diary where users can log transactions and visualize category breakdowns without information overload.

---

## 🗺️ Project Structure

The project is organized as a monorepo containing a separate React frontend (served by Vite) and an Express backend API.

```
Ledger/
├── backend/
│   ├── middleware/
│   │   └── auth.js             # JWT Verification Middleware
│   ├── models/
│   │   ├── Transaction.js      # Mongoose Schema for Transactions
│   │   └── User.js             # Mongoose Schema for Users (Bcrypt Hashing)
│   ├── routes/
│   │   ├── auth.js             # User Registration & Login Routes
│   │   └── transactions.js     # Protected Transaction CRUD Routes
│   ├── .env.example            # Environment variables template
│   ├── server.js               # Application Entry Point
│   └── package.json            # Backend Node packages
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AuthForm.jsx           # Sign In / Create Account Views
│   │   │   ├── BalanceHeader.jsx      # Animated Balance & Income/Expense totals
│   │   │   ├── CategoryBreakdown.jsx  # Spending analysis progress bars
│   │   │   ├── TransactionForm.jsx    # Add / Edit entry drawer
│   │   │   ├── TransactionList.jsx    # Filter chip filters
│   │   │   └── TransactionRow.jsx     # Individual ledger entry lines
│   │   ├── api.js              # Fetch client wrapper with JWT header injection
│   │   ├── App.jsx             # Main session routing coordinate
│   │   ├── index.css           # Global typography & custom animation styles
│   │   └── main.jsx            # React root DOM compiler
│   ├── index.html              # HTML shell & Google Web Fonts (Lora & Inter)
│   ├── tailwind.config.js      # Design token overrides (Ledger palette)
│   ├── vite.config.js          # Vite config & dev server port proxy settings
│   └── package.json            # Frontend React packages
│
└── .gitignore                  # Global ignore file (ignores node_modules and env files)
```

---

## 🎨 Design Identity

*   **Warm Color System**: 
    *   Background: `#F8F5EF` (textured off-white)
    *   Text: `#2E2A25` (charcoal-brown)
    *   Income tag: `#5F7A5F` (sage-green)
    *   Expense tag: `#B0553D` (muted brick-red)
    *   Accent: `#C9A05C` (gold underline and focus indicators)
*   **Typography**: *Lora* (warm Serif) for balances and main headings; *Inter* (clean Sans-serif) for transactional rows and filters.
*   **Micro-interactions**: Subtle 300ms count-up numeric animations on balance updates, hover states showing edit/delete options on rows, and page slide-ins.

---

## 🔌 API Documentation

All request payloads and responses use standard JSON formatting. Except for user registration/login, all endpoints require authentication headers.

### Authentication Endpoints

#### `POST /api/auth/register`
Creates a new account.
*   **Payload**:
    ```json
    {
      "username": "alice",
      "password": "securepassword123"
    }
    ```
*   **Response (201 Created)**:
    ```json
    {
      "success": true,
      "data": {
        "id": "60d0fe4f5311236168a109ca",
        "username": "alice",
        "token": "eyJhbGciOiJIUzI1NiIsIn..."
      }
    }
    ```

#### `POST /api/auth/login`
Authenticates credentials.
*   **Payload**: Same as registration.
*   **Response (200 OK)**: Same as registration.

---

### Transaction Endpoints (Requires Header: `Authorization: Bearer <token>`)

#### `GET /api/transactions`
Retrieves all transactions belonging to the authenticated user (sorted newest first).
*   **Response (200 OK)**:
    ```json
    {
      "success": true,
      "count": 1,
      "data": [
        {
          "id": "60d0fe8f5311236168a109cb",
          "description": "Weekly Groceries",
          "amount": 140.50,
          "type": "expense",
          "category": "Groceries",
          "date": "2026-07-14T00:00:00.000Z"
        }
      ]
    }
    ```

#### `POST /api/transactions`
Adds a new transaction.
*   **Payload**:
    ```json
    {
      "description": "Freelance Design",
      "amount": 1200.00,
      "type": "income",
      "category": "Salary",
      "date": "2026-07-14T00:00:00.000Z"
    }
    ```

#### `PUT /api/transactions/:id`
Updates transaction details by ID.
*   **Payload**: Fields to modify.

#### `DELETE /api/transactions/:id`
Removes transaction from the user's journal.

---

## 🛠️ Configuration & Installation Guide (New Machine)

### 1. Prerequisites
Make sure you have:
*   **Node.js** (v18.0.0 or higher)
*   **MongoDB Community Server** (running locally on `mongodb://127.0.0.1:27017/`)

### 2. Installation Steps
1.  **Clone the project**:
    ```bash
    git clone https://github.com/dev-huraira/Ledger-Expense-Tracker-Application.git
    cd Ledger-Expense-Tracker-Application
    ```

2.  **Setup the Backend**:
    ```bash
    cd backend
    npm install
    ```
    Create a `.env` file by copying the template:
    *   **Windows**: `copy .env.example .env`
    *   **Mac/Linux**: `cp .env.example .env`
    
    The default settings in `.env` are:
    ```env
    PORT=5000
    MONGODB_URI=mongodb://127.0.0.1:27017/ledger
    JWT_SECRET=ledger_secret_key_123
    ```

3.  **Start the Backend Dev Server**:
    ```bash
    npm run dev
    ```

4.  **Setup the Frontend**:
    Open a new terminal window and navigate to the frontend directory:
    ```bash
    cd ../frontend
    npm install
    ```

5.  **Start the Frontend Dev Server**:
    ```bash
    npm run dev
    ```

6.  **Run in Browser**:
    Visit **`http://localhost:5173`** to use the application.
