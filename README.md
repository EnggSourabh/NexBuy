# NexBuy

NexBuy is a secure, feature-rich e-commerce backend built with Node.js, Express, and MongoDB. It provides a solid foundation for managing users, products, and store owners with a focus on security and performance.

## About the Project

NexBuy is designed to serve as the backend architecture for a modern e-commerce platform. It provides role-based access control, distinguishing between regular users and store owners, and features a robust product management system.

The application leverages server-side rendering with EJS templates for the frontend, making it easy to build dynamic and responsive user interfaces. Security is a primary focus, with built-in protection against common web vulnerabilities, secure password hashing, and token-based authentication.

## Key Features

- **Authentication & Authorization**: Secure login and registration for Users and Owners using JSON Web Tokens (JWT) and bcrypt password hashing.
- **Role-Based Access Control (RBAC)**: Distinct routes and privileges for store owners (admin) and regular customers.
- **Product Management**: Full CRUD operations for products, including image uploads handled by Multer.
- **Database Integration**: MongoDB database connection using Mongoose for object data modeling.
- **Security Hardened**: Uses `helmet` for secure HTTP headers and `express-mongo-sanitize` to prevent NoSQL injection attacks.
- **Session Management**: Implements `express-session` and `connect-flash` for secure session handling and flash messaging.
- **Server-Side Rendering**: Uses EJS (Embedded JavaScript) as the templating engine for dynamic HTML generation.

## Technologies Used

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB & Mongoose
- **Templating**: EJS
- **Authentication**: JWT & Bcrypt
- **Security**: Helmet & express-mongo-sanitize
- **File Uploads**: Multer
- **Environment Management**: dotenv & config

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed on your local machine.
- A running instance of [MongoDB](https://www.mongodb.com/).

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd NexBuy
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory and configure the following variables:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/nexbuy
   JWT_KEY=your_secret_jwt_key
   EXPRESS_SESSION_SECRET=your_session_secret
   ```

4. Start the application:
   ```bash
   npm start
   # or for development with nodemon:
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000`.

## Project Structure

```
NexBuy/
├── config/           # Configuration files (e.g., database connection)
├── controllers/      # Route handler logic
├── models/           # Mongoose schemas and models (User, Owner, Product)
├── public/           # Static assets (CSS, JS, Images)
├── routes/           # Express route definitions
├── views/            # EJS templates
├── .env              # Environment variables
├── app.js            # Main application entry point
└── package.json      # Project metadata and dependencies
```
