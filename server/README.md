# FoodDash – Food Delivery Management Dashboard

## Project Overview
FoodDash is a responsive food delivery management dashboard developed to help restaurant administrators manage customer information efficiently.

## Features
- User Signup and Login
- Secure authentication using JWT
- Dashboard with order statistics
- Add new customers
- View customer details
- Edit customer information
- Delete customers
- Search customers
- Filter customers by status
- Responsive user interface

## Technology Stack
**Frontend:** React.js, Tailwind CSS, React Router, Lucide React  
**Backend:** Node.js, Express.js  
**Database:** MongoDB, Mongoose  
**Authentication:** JWT, bcryptjs

## Project Setup

### 1. Clone the repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create a `.env` file using `.env.example` and configure your MongoDB connection and JWT secret.

Start the backend:
```bash
node server.js
```

### 3. Frontend Setup
Open another terminal:
```bash
cd client
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## Environment Variables
- PORT
- MONGO_URI
- JWT_SECRET

## Note
This project uses sample order statistics for dashboard demonstration. Customer information is stored in MongoDB.