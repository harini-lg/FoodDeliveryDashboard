# FoodDash – Food Delivery Management Dashboard

## 1. Project Overview

FoodDash is a web-based dashboard designed to help restaurant staff manage customer information and monitor food delivery-related statistics.

The application provides secure user authentication, customer management, search, filtering, and a responsive dashboard.

This project uses sample dashboard statistics for demonstration. It does not process real payments or actual food orders.

## 2. Key Features

- User signup and login
- Password hashing using bcrypt
- JWT-based authentication
- Dashboard summary cards
- Customer listing and details
- Add, edit, and delete customer records
- Search customers
- Filter customers by Active and Inactive status
- MongoDB database integration
- Responsive desktop and mobile interface

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |

## 4. Application Flow

### Login Flow

1. User opens the application.
2. User enters email and password.
3. Frontend sends login details to the backend.
4. Backend validates the credentials.
5. If valid, a JWT token is generated.
6. The user is redirected to the dashboard.

### Customer Management Flow

1. User opens the customer section.
2. Customer records are retrieved from MongoDB.
3. User can search or filter customers.
4. User can view customer details.
5. User can add, edit, or delete customer records.
6. Changes are saved through backend API endpoints.

## 5. System Architecture

The application follows a client-server architecture.

- **Frontend:** Displays the user interface and sends API requests.
- **Backend:** Handles authentication, validation, and customer operations.
- **Database:** Stores user and customer information.

## 6. Database Models

### User
- Name
- Email
- Password (hashed)

### Customer
- Name
- Email
- Phone
- Address
- Total orders
- Total spent
- Status

The current implementation uses User and Customer collections. A separate Order collection can be added in a future version for complete order management.

## 7. Backend API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/customers` | Retrieve customers |
| POST | `/api/customers` | Add a customer |
| PUT | `/api/customers/:id` | Update a customer |
| DELETE | `/api/customers/:id` | Delete a customer |

Customer endpoints require JWT authentication.

## 8. Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Protected customer routes verify the authentication token.
- Environment variables are used for database credentials and secret keys.

## 9. Testing and Edge Cases

The following application checks should be performed:

- Signup with valid and invalid details
- Signup with an already registered email
- Login with valid and invalid credentials
- Search for an existing customer
- Search for a customer who does not exist
- Add, edit, and delete customer records
- Check the dashboard on desktop and mobile screens
- Check the application when the customer list is empty

## 10. How to Run the Project

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB connection
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/harini-lg/FoodDeliveryDashboard.git
cd FoodDeliveryDashboard
```

### Step 2: Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Use your own MongoDB connection string and a secure secret key. Do not upload the `.env` file to GitHub.

Start the backend:

```bash
node server.js
```

### Step 3: Start the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed in the terminal, usually:

`http://localhost:5173/`

## 11. Future Enhancements

- Separate order management module
- Real-time order status updates
- Order history for customers
- Advanced dashboard analytics
- Automated test cases

## 12. Author

Harini LG
harinilohidhas@gmail.com