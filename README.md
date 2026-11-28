# FoodDash – Food Delivery Management Dashboard

## Project Overview
FoodDash is a responsive web-based dashboard designed to help restaurant staff manage customers and food delivery information.

## Features
- User signup and login
- Secure authentication using JWT
- Dashboard summary cards
- View customer details
- Add, edit, and delete customers
- Search customers
- Filter customers by status
- Responsive design for desktop and mobile
- MongoDB database integration

## Technology Stack
**Frontend:** React.js, Vite, Tailwind CSS, React Router, Lucide React

**Backend:** Node.js, Express.js

**Database:** MongoDB, Mongoose

**Authentication:** JWT, bcryptjs

## Project Structure
- `client/` – React frontend
- `server/` – Express backend
- `README.md` – Project documentation

## How to Run the Project

### 1. Clone the repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd FoodDeliveryDashboard
```

### 2. Install frontend dependencies
```bash
cd client
npm install
npm run dev
```

### 3. Start the backend
Open another terminal:
```bash
cd server
npm install
node server.js
```

### 4. Environment Variables
Create a `.env` file inside the `server` folder with:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Use your own MongoDB connection string and secret. Never upload the `.env` file to GitHub.

## Note
This project uses sample dashboard statistics and is intended for demonstration and assessment purposes. It does not process real payments or food orders.

## Author
Harini LG
