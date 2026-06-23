# MERN Investment & Referral Management System

A MERN Stack application for managing user registrations, investments, daily ROI earnings, referral hierarchy, level income distribution, wallet balances, and dashboard analytics.

The backend provides secure REST APIs using Express, MongoDB, Mongoose, JWT, bcrypt, and scheduled ROI processing. The frontend dashboard components provide a responsive React interface for investment history, earnings trends, referral trees, and key account metrics.

## 1. Project Overview

This system supports an investment platform where users can:

- Register and log in securely.
- Join through another user's referral code.
- Create investment records.
- Earn daily ROI from active investments.
- Earn level income from downline investment activity.
- View wallet balance, total ROI earned, total level income, direct referrals, and referral hierarchy.

Daily ROI is processed automatically through a cron scheduler, while referral level income is handled through scalable service functions.

## 2. Features

- User registration and login with JWT authentication.
- Password hashing using bcrypt.
- Automatic referral code generation.
- Referral-code-based user onboarding.
- Protected investment APIs.
- Dashboard summary API using aggregation where useful.
- Direct referral and recursive referral tree APIs.
- Daily ROI processing service.
- Referral level income distribution service.
- Transaction model for ROI and level income audit trail.
- Idempotency protection to prevent duplicate credits.
- Automated midnight ROI cron job using node-cron.
- Global error handling middleware.
- Responsive React dashboard components.
- Chart.js earnings trend visualization.

## 3. Tech Stack

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- node-cron
- dotenv
- cors

**Frontend**

- React.js
- React Router
- Axios
- Chart.js
- Functional components and hooks

## 4. Project Structure

```text
.
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── dashboardController.js
│   │   ├── investmentController.js
│   │   └── referralController.js
│   ├── cron/
│   │   └── roiCron.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Investment.js
│   │   ├── ReferralIncome.js
│   │   ├── ROIHistory.js
│   │   ├── Transaction.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── dashboardRoutes.js
│   │   ├── investmentRoutes.js
│   │   └── referralRoutes.js
│   ├── services/
│   │   ├── referralService.js
│   │   └── roiService.js
│   ├── utils/
│   ├── API_DOCUMENTATION.md
│   ├── app.js
│   ├── package.json
│   └── package-lock.json
├── src/
│   ├── components/
│   │   ├── DashboardCards.jsx
│   │   ├── EarningsChart.jsx
│   │   ├── ErrorMessage.jsx
│   │   ├── InvestmentHistoryTable.jsx
│   │   ├── Loader.jsx
│   │   ├── ReferralIncomeTable.jsx
│   │   ├── ReferralTree.jsx
│   │   └── ROIHistoryTable.jsx
│   ├── hooks/
│   │   └── useDashboard.js
│   ├── pages/
│   │   └── Dashboard.jsx
│   └── services/
│       └── api.js
└── README.md
```

## 5. Installation Steps

Clone the project and install backend dependencies:

```bash
cd backend
npm install
```

The frontend files are provided under `src/`, but a complete frontend scaffold is not currently present in this repository. To run them in a React app, create or use a React/Vite project and place the `src/` files into that app.

Example frontend setup:

```bash
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm install axios react-router-dom chart.js
```

Then copy the provided `src/` dashboard files into the frontend project.

## Environment Variables

Create a `.env` file in the backend root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
```

Variable usage:

| Variable | Description |
| --- | --- |
| `PORT` | Port used by the Express server. Defaults to `5000` if not provided. |
| `MONGO_URI` | MongoDB connection string used by Mongoose to connect to the database. |
| `JWT_SECRET` | Secret key used to sign and verify JWT authentication tokens. Use a long, random value in production. |
| `NODE_ENV` | Runtime environment. Set to `production` in production to hide stack traces in API errors. |

An example file is included at:

```text
backend/.env.example
```

Security note: never commit a real `.env` file. This project includes `.env` in `.gitignore`; commit only `.env.example`.

For the frontend, the current API service defaults to:

```text
http://localhost:5000
```

## 7. Running Backend

Start the backend server:

```bash
cd backend
npm start
```

Run in development mode with nodemon:

```bash
cd backend
npm run dev
```

Backend base URL:

```text
http://localhost:5000
```

Important: MongoDB transactions require MongoDB Atlas or a replica set. If using local MongoDB, configure it as a replica set for ROI and referral transaction consistency.

## 8. Running Frontend

After creating a React app and installing dependencies:

```bash
npm run dev
```

The dashboard page is available as:

```jsx
import Dashboard from "./pages/Dashboard";
```

Use React Router to mount it:

```jsx
<Route path="/dashboard" element={<Dashboard />} />
```

The dashboard expects a JWT token in local storage under either:

```text
token
authToken
```

## 9. API Documentation Summary

Detailed API examples are available in:

```text
backend/API_DOCUMENTATION.md
```

Main APIs:

| Module | Method | Endpoint | Description |
| --- | --- | --- | --- |
| Auth | POST | `/api/auth/register` | Register a new user |
| Auth | POST | `/api/auth/login` | Login and receive JWT |
| Investments | POST | `/api/investments` | Create investment for logged-in user |
| Investments | GET | `/api/investments` | Get logged-in user's investments |
| Dashboard | GET | `/api/dashboard` | Get wallet and earnings summary |
| Referrals | GET | `/api/referrals/direct` | Get direct referrals |
| Referrals | GET | `/api/referrals/tree` | Get recursive referral tree |

Protected routes require:

```text
Authorization: Bearer <jwt_token>
```

## 10. ROI Processing Flow

Daily ROI processing is implemented in:

```text
backend/services/roiService.js
```

Flow:

1. Fetch all active investments whose start and end dates include the process date.
2. Calculate ROI using:

```text
roiAmount = investmentAmount * dailyROIPercentage / 100
```

3. Create an `ROIHistory` record with status `Credited`.
4. Create a `Transaction` record with type `ROI`.
5. Increment the user's:

```text
walletBalance
totalROIEarned
```

6. Execute related writes inside a MongoDB session transaction.

Duplicate protection:

- Each ROI credit uses a deterministic `Transaction.idempotencyKey`.
- The key includes investment ID and process date.
- The `Transaction` model enforces a unique index on `idempotencyKey`.
- If the same ROI job runs twice, duplicates are skipped safely.

## 11. Referral Income Flow

Referral income distribution is implemented in:

```text
backend/services/referralService.js
```

Configured levels:

| Level | Percentage |
| --- | --- |
| Level 1 | 10% |
| Level 2 | 5% |
| Level 3 | 2% |

Flow:

1. Start from the investing user.
2. Recursively traverse `referredBy` parents.
3. Stop after level 3 or when no parent exists.
4. For each eligible active parent:
   - Calculate level income.
   - Create a `ReferralIncome` record.
   - Create a `Transaction` record with type `LEVEL_INCOME`.
   - Increment the parent's `walletBalance`.
   - Increment the parent's `totalLevelIncomeEarned`.

Duplicate protection:

- Each level income credit uses a deterministic `Transaction.idempotencyKey`.
- The key includes parent user, generated-by user, level, investment amount, and date.
- Unique indexing prevents duplicate credits during accidental repeated execution.

## 12. Cron Job Details

Automated ROI scheduling is implemented in:

```text
backend/cron/roiCron.js
```

Cron expression:

```text
0 0 * * *
```

Meaning:

- Minute: `0`
- Hour: `0`
- Day of month: every day
- Month: every month
- Day of week: every day

This runs every day at `12:00 AM` server time.

Behavior:

- Starts automatically after MongoDB connects in `backend/app.js`.
- Calls `processDailyROI()`.
- Logs start time.
- Logs completion summary.
- Catches and logs errors without crashing the server.
- Uses an in-process guard to prevent overlapping runs.
- Relies on transaction idempotency to prevent duplicate credits if the cron runs twice.

## 13. Assumptions Made

- A user can have one direct referrer through `referredBy`.
- Referral income is distributed only up to 3 levels.
- Only users with `accountStatus: "Active"` are eligible for protected API access and referral income.
- ROI is processed once per investment per calendar day.
- The server timezone determines the cron execution date.
- `walletBalance`, `totalROIEarned`, and `totalLevelIncomeEarned` are stored on the user document for quick dashboard access.
- ROI history and referral income dashboard tables are prepared on the frontend, but dedicated backend list APIs for those histories were not part of the current backend deliverables.
- MongoDB transactions require a replica set or Atlas deployment.

## 14. Security Measures

- Passwords are hashed using bcrypt before saving.
- Passwords are excluded from normal user queries with `select: false`.
- Login compares passwords using bcrypt.
- JWT authentication protects private routes.
- Blocked or inactive users cannot access protected routes.
- Request payload size is limited in Express.
- Duplicate key errors are handled centrally.
- Referral code lookup is normalized to uppercase.
- Sensitive environment values are stored in `.env`.
- Server responses avoid returning password hashes.

Recommended production additions:

- Use HTTPS.
- Store JWTs securely.
- Add rate limiting for auth routes.
- Add helmet security headers.
- Add input validation with Joi, Zod, or express-validator.
- Add centralized structured logging.

## 15. Future Improvements

- Add admin APIs for managing users, investments, and payouts.
- Add dedicated APIs for ROI history and referral income history.
- Add pagination, filtering, and search to list APIs.
- Add unit and integration tests.
- Add role-based access control.
- Add withdrawal request management.
- Add email or SMS verification.
- Add refresh-token authentication.
- Add audit logs for wallet changes.
- Add background job queue support with BullMQ or Agenda.
- Add frontend login/register pages.
- Add deployment configuration for Docker, PM2, or cloud hosting.
- Add analytics for daily, weekly, and monthly earnings.
