# API Documentation

Base URL:

```text
http://localhost:5000
```

Protected APIs require a JWT token in the `Authorization` header.

```text
Authorization: Bearer <jwt_token>
```

## Authentication APIs

### Register User

**Endpoint:** `/api/auth/register`  
**Method:** `POST`

**Headers**

```json
{
  "Content-Type": "application/json"
}
```

**Request Body**

```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "mobileNumber": "9876543210",
  "password": "Password@123",
  "referralCode": "REFABC123"
}
```

`referralCode` is optional. If provided, it must match an existing user's referral code.

**Sample Success Response**

```json
{
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "6678b4f4b2f75a91a34d10c1",
    "fullName": "John Doe",
    "email": "john@example.com",
    "mobileNumber": "9876543210",
    "referralCode": "REFLX29AB12CD",
    "referredBy": "6678b30db2f75a91a34d1099",
    "walletBalance": 0,
    "totalROIEarned": 0,
    "totalLevelIncomeEarned": 0,
    "accountStatus": "Active",
    "createdAt": "2026-06-22T11:45:00.000Z",
    "updatedAt": "2026-06-22T11:45:00.000Z"
  }
}
```

**Sample Error Response**

```json
{
  "message": "Email or mobile number already exists"
}
```

### Login User

**Endpoint:** `/api/auth/login`  
**Method:** `POST`

**Headers**

```json
{
  "Content-Type": "application/json"
}
```

**Request Body**

```json
{
  "email": "john@example.com",
  "password": "Password@123"
}
```

**Sample Success Response**

```json
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "6678b4f4b2f75a91a34d10c1",
    "fullName": "John Doe",
    "email": "john@example.com",
    "mobileNumber": "9876543210",
    "referralCode": "REFLX29AB12CD",
    "referredBy": "6678b30db2f75a91a34d1099",
    "walletBalance": 0,
    "totalROIEarned": 0,
    "totalLevelIncomeEarned": 0,
    "accountStatus": "Active",
    "createdAt": "2026-06-22T11:45:00.000Z",
    "updatedAt": "2026-06-22T11:45:00.000Z"
  }
}
```

**Sample Error Response**

```json
{
  "message": "Invalid email or password"
}
```

## Investment APIs

### Create Investment

**Endpoint:** `/api/investments`  
**Method:** `POST`

**Headers**

```json
{
  "Content-Type": "application/json",
  "Authorization": "Bearer jwt_token_here"
}
```

**Request Body**

```json
{
  "investmentAmount": 10000,
  "planDetails": "30 day ROI plan",
  "startDate": "2026-06-22",
  "endDate": "2026-07-22",
  "dailyROIPercentage": 1.5
}
```

**Sample Success Response**

```json
{
  "message": "Investment created successfully",
  "investment": {
    "_id": "6678b6afb2f75a91a34d10e2",
    "user": "6678b4f4b2f75a91a34d10c1",
    "investmentAmount": 10000,
    "planDetails": "30 day ROI plan",
    "startDate": "2026-06-22T00:00:00.000Z",
    "endDate": "2026-07-22T00:00:00.000Z",
    "dailyROIPercentage": 1.5,
    "investmentStatus": "Active",
    "createdAt": "2026-06-22T11:50:00.000Z",
    "updatedAt": "2026-06-22T11:50:00.000Z",
    "__v": 0
  }
}
```

**Sample Error Response**

```json
{
  "message": "Not authorized, token missing"
}
```

### Get User Investments

**Endpoint:** `/api/investments`  
**Method:** `GET`

**Headers**

```json
{
  "Authorization": "Bearer jwt_token_here"
}
```

**Request Body**

No request body required.

**Sample Success Response**

```json
{
  "count": 1,
  "investments": [
    {
      "_id": "6678b6afb2f75a91a34d10e2",
      "user": "6678b4f4b2f75a91a34d10c1",
      "investmentAmount": 10000,
      "planDetails": "30 day ROI plan",
      "startDate": "2026-06-22T00:00:00.000Z",
      "endDate": "2026-07-22T00:00:00.000Z",
      "dailyROIPercentage": 1.5,
      "investmentStatus": "Active",
      "createdAt": "2026-06-22T11:50:00.000Z",
      "updatedAt": "2026-06-22T11:50:00.000Z",
      "__v": 0
    }
  ]
}
```

**Sample Error Response**

```json
{
  "message": "Not authorized, invalid token"
}
```

## Dashboard API

### Get Dashboard Summary

**Endpoint:** `/api/dashboard`  
**Method:** `GET`

**Headers**

```json
{
  "Authorization": "Bearer jwt_token_here"
}
```

**Request Body**

No request body required.

**Sample Success Response**

```json
{
  "totalInvestments": 10000,
  "investmentCount": 1,
  "totalROIEarned": 450,
  "totalLevelIncomeEarned": 200,
  "walletBalance": 650
}
```

**Sample Error Response**

```json
{
  "message": "Account is not active"
}
```

## Referral APIs

### Get Direct Referrals

**Endpoint:** `/api/referrals/direct`  
**Method:** `GET`

**Headers**

```json
{
  "Authorization": "Bearer jwt_token_here"
}
```

**Request Body**

No request body required.

**Sample Success Response**

```json
{
  "count": 1,
  "referrals": [
    {
      "_id": "6678c1b2b2f75a91a34d1111",
      "fullName": "Jane Smith",
      "email": "jane@example.com",
      "mobileNumber": "9876543211",
      "referralCode": "REFLX29JANE01",
      "referredBy": "6678b4f4b2f75a91a34d10c1",
      "accountStatus": "Active",
      "createdAt": "2026-06-22T12:05:00.000Z"
    }
  ]
}
```

**Sample Error Response**

```json
{
  "message": "Not authorized, token missing"
}
```

### Get Referral Tree

**Endpoint:** `/api/referrals/tree`  
**Method:** `GET`

**Headers**

```json
{
  "Authorization": "Bearer jwt_token_here"
}
```

**Request Body**

No request body required.

**Sample Success Response**

```json
{
  "user": {
    "id": "6678b4f4b2f75a91a34d10c1",
    "fullName": "John Doe",
    "email": "john@example.com",
    "referralCode": "REFLX29AB12CD"
  },
  "referrals": [
    {
      "_id": "6678c1b2b2f75a91a34d1111",
      "fullName": "Jane Smith",
      "email": "jane@example.com",
      "mobileNumber": "9876543211",
      "referralCode": "REFLX29JANE01",
      "referredBy": "6678b4f4b2f75a91a34d10c1",
      "accountStatus": "Active",
      "createdAt": "2026-06-22T12:05:00.000Z",
      "referrals": [
        {
          "_id": "6678c7f7b2f75a91a34d1222",
          "fullName": "Alex Ray",
          "email": "alex@example.com",
          "mobileNumber": "9876543212",
          "referralCode": "REFLX29ALEX01",
          "referredBy": "6678c1b2b2f75a91a34d1111",
          "accountStatus": "Active",
          "createdAt": "2026-06-22T12:15:00.000Z",
          "referrals": []
        }
      ]
    }
  ]
}
```

**Sample Error Response**

```json
{
  "message": "Not authorized, invalid token"
}
```

## Common Error Responses

### Validation Error

```json
{
  "message": "fullName, email, mobileNumber and password are required"
}
```

### Duplicate Field Error

```json
{
  "message": "email already exists"
}
```

### Route Not Found

```json
{
  "message": "Route not found: /api/unknown"
}
```

### Server Error

```json
{
  "message": "Internal server error"
}
```
