# MERN Stack Developer Technical Assessment

## Project Overview

This project is a full-stack Investment & Referral Management System built using the MERN Stack (MongoDB, Express.js, React.js, Node.js).

The application allows users to:

- Register and Login securely using JWT Authentication
- Invest in different plans
- Track investment performance
- Earn ROI (Return on Investment)
- Manage referral network
- View dashboard analytics
- Track wallet balance and earnings
- Calculate daily ROI through automated Cron Jobs

---

# Tech Stack

## Frontend

- React.js
- Axios
- React Hooks
- CSS3

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Scheduler

- node-cron

---

# Features

## Authentication Module

### User Registration

- Secure user signup
- Referral code support
- Password hashing using bcryptjs

### User Login

- JWT based authentication
- Protected routes
- Session management

---

## Investment Management

Users can:

- Create investment plans
- Track investment status
- View investment history
- Monitor ROI performance

---

## Referral System

### Direct Referrals

Users can:

- Invite users using referral codes
- Track direct referrals

### Referral Tree

- Multi-level referral structure
- Hierarchical referral tracking

---

## Dashboard

Dashboard provides:

- Total Investments
- Daily ROI
- Total ROI Earned
- Total Level Income Earned
- Wallet Balance
- Referral Statistics

---

## Wallet Management

Tracks:

- ROI Earnings
- Referral Income
- Available Balance

---

## Automated Cron Job

Daily ROI distribution is handled automatically using Cron Jobs.

### Functionality

- Runs every day automatically
- Calculates eligible ROI
- Updates wallet balance
- Updates ROI history

---

# Database Schema

## User Model

Fields:

- fullName
- email
- mobileNumber
- password
- referralCode
- referredBy
- walletBalance
- totalROIEarned
- totalLevelIncomeEarned
- accountStatus

---

## Investment Model

Fields:

- user
- investmentAmount
- planDetails
- startDate
- endDate
- dailyROIPercentage
- investmentStatus

---

# API Documentation

## Authentication APIs

### Register

POST

```http
/api/auth/register
```

### Login

POST

```http
/api/auth/login
```

---

## Dashboard API

GET

```http
/api/dashboard
```

---

## Investment APIs

### Create Investment

POST

```http
/api/investments
```

### Get Investments

GET

```http
/api/investments
```

---

## Referral APIs

### Get Direct Referrals

GET

```http
/api/referrals/direct
```

### Get Referral Tree

GET

```http
/api/referrals/tree
```

---

# Environment Variables

Create a .env file in backend root.

```env
PORT=5000

MONGO_URI=mongodb://localhost:27017/investment_db

JWT_SECRET=your_secret_key

JWT_EXPIRES_IN=7d

NODE_ENV=development
```

---

# Installation & Setup

## Clone Repository

```bash
git clone <repository_url>
```

## Backend Setup

```bash
cd backend

npm install

npm start
```

Backend runs on:

```text
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# Business Logic

## User Registration

- Generates unique referral code
- Supports referral linking
- Stores referral relationships

## Investment Creation

- Creates active investment records
- Stores ROI configuration

## Daily ROI Processing

- Calculates ROI based on active investments
- Updates user wallet
- Updates earning statistics

## Referral Rewards

- Tracks referral hierarchy
- Maintains referral network data

---

# Security Practices

- JWT Authentication
- Password Hashing (bcryptjs)
- Protected API Routes
- Input Validation
- Error Handling Middleware

---

# Assumptions Made During Development

- Every user has a unique referral code.
- Only active users can access protected resources.
- ROI is calculated daily based on active investments.
- Wallet balance stores accumulated earnings.
- Referral relationships are maintained through user references.

---

# Project Structure

```text
backend/
├── controllers
├── middleware
├── models
├── routes
├── cron
├── config
└── app.js

frontend/
├── src
│   ├── components
│   ├── pages
│   ├── hooks
│   ├── services
│   └── assets
```

---

# Submission Contents

✔ GitHub Repository

✔ Database Schema Files

✔ API Source Code

✔ Business Logic Implementation

✔ React Dashboard

✔ Cron Job Implementation

✔ Complete Documentation

---
