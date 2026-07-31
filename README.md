# Pharmacy Backend System

## Overview
This is a Pharmacy Backend System built using Node.js, Express.js, PostgreSQL, and Redis. It provides REST APIs to manage medicines and orders.

## Features
- Add Medicine
- Update Medicine Stock
- View Medicines
- AI Medicine Recommendation
- Order Management
- PostgreSQL Database
- Redis Integration

## Technologies Used
- Node.js
- Express.js
- PostgreSQL
- Redis
- JavaScript

## Project Structure

```
src/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── app.js
└── server.js
```

## Installation

```bash
npm install
```

## Run the Project

```bash
npm run dev
```

## Server

```
http://localhost:5000
```

## API Endpoints

### Add Medicine
POST
```
/api/medicines/add
```

### Update Stock
PUT
```
/api/medicines/update-stock
```

### Get Medicines
GET
```
/api/medicines
```

### AI Recommendation
GET
```
/api/medicines/recommend
```

## Author

Sinchana K S