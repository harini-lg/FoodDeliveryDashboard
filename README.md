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
git clone https://github.com/harini-lg/FoodDeliveryDashboard.git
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

Email: harinilohidhas@gmail.com

## Assessment Explanation

### Part A – Problem Understanding

FoodDash is designed to help restaurant staff manage customer information and monitor restaurant activity through a single dashboard.

**Target users:**
- Restaurant administrators
- Restaurant managers
- Restaurant staff

**Main purpose:**
To provide a simple interface for authentication, customer management, and viewing restaurant statistics.

### Part B – Application Flows

**Flow 1: Login to Dashboard**

1. User opens the application.
2. User enters login credentials.
3. Frontend sends the credentials to the backend.
4. Backend verifies the credentials.
5. Backend generates a JWT token if authentication succeeds.
6. User accesses the dashboard.

**Flow 2: Search and Manage Customers**

1. User opens Customer Management.
2. Customer records are displayed.
3. User searches for a customer or filters by status.
4. User selects a customer to view details.
5. User can add, edit, or delete customer information.

### Part C – Technical Design

**Architecture:** Client-server architecture.

**Frontend:** React.js provides the user interface, and Tailwind CSS is used for styling and responsive layouts.

**Backend:** Express.js handles API requests and authentication.

**Database:** MongoDB stores user and customer records.

**Authentication:** Passwords are hashed using bcryptjs, and JWT is used to authenticate protected API requests.

**Data models:**
- User: name, email, hashed password.
- Customer: name, email, phone, address, total orders, total spent, and status.

**Design decisions:**
- React components help organize the interface.
- REST APIs connect the frontend and backend.
- MongoDB provides flexible document storage.
- Responsive layouts support desktop and mobile screens.

### Part E – Testing and Edge Cases

The following cases should be checked manually:

| Test case | Expected result |
|---|---|
| Valid login | Dashboard opens |
| Invalid login | Error message appears |
| Duplicate signup email | Registration is rejected |
| Empty signup fields | Validation is shown |
| Existing customer search | Matching customer appears |
| No matching customer | Empty result is shown |
| Add customer | Customer is saved |
| Edit customer | Updated details appear |
| Delete customer | Customer is removed |
| Mobile screen | Layout adjusts to screen size |

**Note:** These are manual test cases, not automated test results. Order statistics currently use sample data, and a separate order management module is a future enhancement.