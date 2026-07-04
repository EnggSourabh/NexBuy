# NexBuy Comprehensive Documentation

## 1. Project Overview
- **Project Name:** NexBuy
- **Purpose:** A secure, robust, and feature-rich e-commerce backend platform with server-side rendered views.
- **Problem it solves:** Provides a scalable foundation for e-commerce, offering distinct roles (owners vs. users), product management, secure authentication, and a shopping cart system.
- **Target Users:** 
  - **Customers/Users:** People who want to browse and purchase products.
  - **Store Owners/Admins:** Individuals who manage inventory and add new products to the platform.
- **Core Objectives:**
  - Secure user and owner authentication (JWT).
  - Product catalog management with image upload capabilities.
  - Shopping cart functionality.
  - Prevention of common web vulnerabilities (XSS, NoSQL Injection, Brute Force).
- **High-level workflow:** Users register/login, browse the shop, add items to their cart, and review their cart. Owners log in via a separate portal, create products, and manage their catalog.

## 2. Technology Stack
### Backend
- **Node.js:** JavaScript runtime environment.
- **Express.js:** Fast, unopinionated web framework for Node.js, chosen for its simplicity and robust routing.
- **MongoDB:** NoSQL database, chosen for its flexible, JSON-like document structure which is ideal for product catalogs.
- **Mongoose:** Object Data Modeling (ODM) library for MongoDB, providing schema validation and relationship mapping.

### Frontend
- **EJS (Embedded JavaScript):** Server-side templating engine to generate HTML dynamically based on backend data.
- **Tailwind CSS (Assumed based on typical EJS setups / class names):** Utility-first CSS framework for rapid UI development (rendered via EJS).

### Security & Utilities
- **bcrypt:** For secure password hashing.
- **jsonwebtoken (JWT):** For stateless, token-based authentication.
- **helmet:** Secures Express apps by setting various HTTP headers.
- **express-mongo-sanitize:** Prevents NoSQL injection attacks by sanitizing user input.
- **express-rate-limit:** Protects against brute-force attacks by limiting repeated requests.
- **express-session & connect-flash:** For secure session management and temporary flash messaging (e.g., success/error alerts).
- **multer:** Middleware for handling `multipart/form-data`, primarily used for uploading product images.

## 3. Folder Structure
- `/config` - Database connection and Multer (file upload) configuration.
- `/controllers` - Contains the core business logic for authentication (`authController.js`).
- `/middlewares` - Custom middleware for protecting routes (`isLoggedIn.js`, `isOwnerLoggedIn.js`).
- `/models` - Mongoose schemas for `User`, `Owner`, and `Product`.
- `/public` - Static assets (CSS, client-side JS, images).
- `/routes` - Express router definitions modularizing the application (`index.js`, `usersRouter.js`, `ownersRouter.js`, `productsRouter.js`).
- `/utils` - Utility helper functions (e.g., `generateToken.js`).
- `/views` - EJS templates for server-side rendering (`index.ejs`, `shop.ejs`, `cart.ejs`, etc.).
- `app.js` - Main application entry point, middleware setup, and routing assembly.

## 4. System Architecture
```mermaid
graph TD
    Client[Client Browser]
    subgraph Express Backend
        Router[Express Router]
        Middleware[Auth / Security Middleware]
        Controller[Controllers]
        ViewEngine[EJS View Engine]
    end
    subgraph Database Layer
        Mongoose[Mongoose ODM]
        MongoDB[(MongoDB)]
    end

    Client -->|HTTP GET/POST| Router
    Router --> Middleware
    Middleware --> Controller
    Controller --> Mongoose
    Mongoose <--> MongoDB
    Controller --> ViewEngine
    ViewEngine -->|Rendered HTML| Client
```

## 5. Application Workflow
1. **User lands on `/`**: The `index.ejs` page is rendered (login/register). If a valid JWT token exists in cookies, they are redirected to `/shop`.
2. **Registration/Login**: User submits form. `usersRouter` routes to `authController`. `bcrypt` hashes/verifies password. `jsonwebtoken` generates a token, stored in an HTTP-only cookie.
3. **Browsing Products (`/shop`)**: User accesses `/shop`. `isLoggedIn` middleware verifies the JWT token. The controller fetches all products from MongoDB and renders `shop.ejs`.
4. **Adding to Cart**: User clicks "Add to cart". Request hits `/addtocart/:productid`. The product ID is pushed to the user's `cart` array in MongoDB. Flash message is set.
5. **Viewing Cart (`/cart`)**: User visits `/cart`. The `cart` array is populated via Mongoose. Total price and discounts are calculated, and `cart.ejs` is rendered.
6. **Owner Portal**: Owners visit `/owners/login`. Upon authentication, they access `/owners/admin` to create products using Multer for image uploads.

## 6. Frontend Documentation
- **Architecture:** Server-side rendered pages using EJS.
- **Routing:** Handled entirely by the Express backend.
- **State Management:** Stateless on the client side. State (cart, auth status) is maintained in the backend and passed to views during rendering. Flash messages are used for transient state (errors, success messages).
- **Views:**
  - `index.ejs`: User login/registration.
  - `shop.ejs`: Product catalog.
  - `cart.ejs`: Shopping cart display and checkout summary.
  - `owner-login.ejs`: Owner authentication.
  - `createproducts.ejs`: Owner dashboard for product creation.

## 7. Backend Documentation
### API Architecture
RESTful architecture principles applied through Express Routers.

### Controllers
- **`authController.js`**: Handles `registerUser`, `loginUser`, and `logout`.

### Middleware
- **`isLoggedIn.js`**: Verifies JWT from cookies. Attaches decoded `user` to `req`.
- **`isOwnerLoggedIn.js`**: Verifies JWT. Ensures the decoded token belongs to an Owner.
- **`rateLimit`**: Applied to auth routes to prevent brute-force attacks.

### Endpoints
#### Users (`/users`)
- `POST /register`: Registers a new user. Returns: Redirect to `/shop`.
- `POST /login`: Authenticates a user. Returns: Redirect to `/shop`.
- `GET /logout`: Clears auth cookie. Returns: Redirect to `/`.

#### Owners (`/owners`)
- `POST /create`: (Dev only) Creates an initial owner account.
- `GET /login`: Renders owner login page.
- `POST /login`: Authenticates an owner.
- `GET /admin`: Protected owner dashboard.

#### Products (`/products`)
- `POST /create`: Protected. Creates a product. Requires `multipart/form-data` for image upload.

#### General (`/`)
- `GET /`: Landing/login page.
- `GET /shop`: Protected. View catalog.
- `GET /cart`: Protected. View cart.
- `GET /addtocart/:productid`: Protected. Adds item to cart.
- `GET /removefromcart/:productid`: Protected. Removes item from cart.

## 8. Database Documentation
- **User Collection**: `fullname`, `email`, `password`, `cart` (Array of ObjectIds referencing Products), `orders`, `contact`, `picture`.
- **Owner Collection**: `fullname`, `email`, `password`, `products` (Array), `picture`, `gstin`.
- **Product Collection**: `image` (Buffer), `name`, `price`, `discount`, `bgcolor`, `panelcolor`, `textcolor`.

### Relationships
- User has a One-to-Many relationship with Products via the `cart` array (populated during queries).

## 9. Feature Documentation
- **Authentication**: JWT-based, stateless auth using cookies.
- **Role Management**: Distinct schemas and middleware for Users and Owners to ensure separation of privileges.
- **Product Management**: Owners can upload product images directly to the database as Buffers.
- **Cart System**: Users can add/remove products. Billing calculations are performed on the server prior to rendering the cart view.

## 10. Code Flow Example: Add to Cart
1. **User Action:** Clicks "Add" on `/shop`.
2. **API Request:** GET `/addtocart/:productid` is triggered.
3. **Middleware:** `isLoggedIn` checks `req.cookies.token`, verifies JWT, fetches user from DB, attaches to `req.user`.
4. **Route Logic:** Queries `userModel` for the current user, pushes `req.params.productid` into `user.cart`.
5. **Database:** `await user.save()` persists the change to MongoDB.
6. **Response:** Sets flash message "Item added to cart." and redirects to `/shop`.
7. **UI Update:** `/shop` is re-rendered, flash message is displayed.

## 11. API Documentation
*(Internal APIs utilized via form submissions and redirects)*
- **POST `/users/register`**
  - **Body:** `email`, `password`, `fullname`
  - **Response:** 302 Redirect, Sets `token` cookie.
- **POST `/products/create`**
  - **Body:** `multipart/form-data` containing `image`, `name`, `price`, `discount`, etc.
  - **Response:** 302 Redirect to `/owners/admin`.

## 12. Environment Variables
- `PORT`: (Optional) The port the server runs on.
- `MONGODB_URI`: (Optional/Required in Prod) MongoDB connection string.
- `JWT_KEY`: (Required) Secret key for signing JWTs.
- `EXPRESS_SESSION_SECRET`: (Required) Secret key for session management.
- `NODE_ENV`: Used to determine if the environment is `development` or `production` (affects cookie security and owner creation route).

## 13. Configuration Files
- `package.json`: Manages dependencies and scripts (`npm start`, `npm run dev`).
- `config/mongoose-connection.js`: Establishes MongoDB connection.
- `config/multer-config.js`: Configures multer to store uploaded files in memory (`memoryStorage`).

## 14. Dependencies
- **Production:** `express`, `mongoose`, `ejs`, `bcrypt`, `jsonwebtoken`, `multer`, `helmet`, `express-mongo-sanitize`, `express-rate-limit`, `express-session`, `connect-flash`, `cookie-parser`, `dotenv`.
- **Development:** None explicitly listed, but `debug` and potentially `nodemon` are used.

## 15. Security Analysis
- **Strengths:**
  - Passwords hashed using bcrypt (salt rounds: 10).
  - JWT used for secure, stateless sessions.
  - Helmet guards against common HTTP vulnerabilities.
  - Rate limiting protects authentication endpoints.
  - Mongo-sanitize prevents NoSQL injection.
  - HttpOnly and Strict SameSite cookies prevent XSS and CSRF token theft.
- **Vulnerabilities/Improvements:**
  - Product images are stored as Buffers in MongoDB. This is highly inefficient and can bloat the database rapidly.

## 16. Performance Analysis
- **Rendering:** Fast server-side rendering with EJS.
- **Database:** Storing images as Buffers in MongoDB is a significant performance bottleneck. It increases document size, slowing down queries and consuming excessive memory.
- **Optimization Opportunities:** Move image storage to an external service (AWS S3, Cloudinary) or the local filesystem, and store only the URL in the database.

## 17. Scalability Analysis
- The stateless JWT authentication makes the backend highly horizontally scalable.
- The primary scalability bottleneck is the MongoDB instance handling large image buffers. Offloading media assets to a CDN is required for production readiness.

## 18. Error Handling
- Basic `try...catch` blocks are implemented in controllers.
- Errors are communicated to the user via `connect-flash` messages and redirects.
- Needs a centralized error-handling middleware for unhandled exceptions.

## 19. Design Patterns
- **MVC (Model-View-Controller):** Code is logically separated into Models (Mongoose), Views (EJS), and Controllers/Routers (Express).
- **Middleware Pattern:** Extensive use of Express middleware for security and authentication.

## 20. Project Strengths
- Excellent security posture for a baseline application (Helmet, Rate Limiting, Sanitization).
- Clean separation of concerns and modular routing.
- Strong role-based access control separating users and owners.

## 21. Weaknesses
- Storing images in MongoDB as Buffers.
- Lack of centralized error handling.
- `cart` totals are calculated linearly in the route logic rather than via MongoDB aggregation or Mongoose virtuals.

## 22. Suggested Improvements
1. **Critical:** Migrate image storage from MongoDB Buffers to Cloudinary/AWS S3 or the filesystem.
2. **High:** Implement centralized error-handling middleware.
3. **Medium:** Use MongoDB Aggregation pipelines to calculate cart totals efficiently.
4. **Low:** Add frontend client-side validation for better user experience before form submission.

## 23. Deployment Guide
1. Set up a MongoDB Atlas cluster.
2. Configure environment variables (`MONGODB_URI`, `JWT_KEY`, `EXPRESS_SESSION_SECRET`, `NODE_ENV=production`).
3. Deploy to a Node.js hosting provider (Render, Heroku, DigitalOcean).
4. Note: If using ephemeral file systems (like Heroku), the current memory buffer upload is fine, but migrating to S3 is still highly recommended.

## 24. Developer Onboarding Guide
- Start by reading `app.js` to understand the middleware stack and route mounting.
- Review `/models` to understand the data structure.
- Understand authentication flow by reading `controllers/authController.js` and `middlewares/isLoggedIn.js`.

## 25. Sequence Diagrams
### API Request Flow (Add to Cart)
```mermaid
sequenceDiagram
    participant User
    participant Router
    participant AuthMiddleware
    participant DB
    
    User->>Router: GET /addtocart/123
    Router->>AuthMiddleware: Validate Cookie/JWT
    AuthMiddleware->>DB: Fetch User
    DB-->>AuthMiddleware: Return User
    AuthMiddleware-->>Router: req.user attached
    Router->>DB: user.cart.push(123) & user.save()
    DB-->>Router: Success
    Router-->>User: Redirect to /shop with flash message
```

## 26. Flowcharts
### Overall System
```mermaid
flowchart TD
    A[User/Owner] -->|HTTP Request| B(Express App)
    B --> C{Middleware Stack}
    C -->|Helmet, Sanitize, Session| D[Router]
    D --> E{Route Type}
    E -->|Auth| F[Auth Controller]
    E -->|Shop/Cart| G[Index Router]
    E -->|Owner Admin| H[Owner Router]
    F --> I[(MongoDB)]
    G --> I
    H --> I
    I -->|Data| B
    B -->|Render EJS| A
```

## 27. Class/Module Dependency Diagram
```mermaid
classDiagram
    class App {
        +middlewares
        +routers
    }
    class Router {
        +indexRouter
        +usersRouter
        +ownersRouter
        +productsRouter
    }
    class Controllers {
        +authController
    }
    class Models {
        +User
        +Owner
        +Product
    }
    App --> Router
    Router --> Controllers
    Router --> Models
    Controllers --> Models
```

## 28. README.md
*(Note: A separate README.md has already been generated in the project root containing Installation, Setup, and Running locally instructions).*

## 29. Developer Notes
- The `/owners/create` route is intentionally locked behind `NODE_ENV === "development"`. To create the first owner in production, you must manually insert it into the database or temporarily change the environment variable.
- Images are stored directly in memory during upload via `multer.memoryStorage()`, meaning large concurrent file uploads could spike the server's RAM usage.

## 30. Executive Summary
NexBuy is a well-structured, secure, server-rendered e-commerce platform built on the Node.js/Express stack. It successfully implements complex features like role-based authentication and cart management while adhering to modern security standards (Helmet, rate limiting, sanitization). Its primary technical debt is the decision to store product images as Binary data in MongoDB, which presents scalability and performance risks. Addressing this issue and implementing centralized error handling will elevate the project to production-ready status.
