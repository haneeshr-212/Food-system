# MHP Cafeteria - Food Ordering System

## Project Overview

A complete food ordering system for Vignan University's MHP (Most Happening Place) Cafeteria built with:

- **Frontend**: React, HTML, CSS, JavaScript (Vite)
- **Backend**: Node.js with Express
- **Database**: MongoDB
- **Authentication**: JWT-based

## Features

- User authentication (Signup/Login)
- Browse food items by categories
- Shopping cart functionality
- Order placement
- Order history tracking
- Real-time order status updates

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (running locally or access to a MongoDB instance)

## Installation

### 1. Clone and Setup Backend

```bash
cd server
npm install
```

### 2. Configure MongoDB

Make sure MongoDB is running. Update `server/.env` with your MongoDB URI:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mhp_cafeteria
JWT_SECRET=mhp_cafeteria_jwt_secret_key_12345
NODE_ENV=development
```

### 3. Setup Frontend

From the project root:

```bash
npm install
```

## Running the Application

### Start Backend Server

```bash
npm run server:dev
```

The server will run on `http://localhost:5000`

### Start Frontend Development Server

In a new terminal:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Project Structure

```
project/
├── server/
│   ├── models/
│   │   ├── User.js
│   │   ├── Category.js
│   │   ├── MenuItem.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── menu.js
│   │   ├── cart.js
│   │   └── orders.js
│   ├── middleware/
│   │   └── auth.js
│   ├── utils/
│   │   └── seedDatabase.js
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── src/
│   ├── components/
│   │   ├── Auth.jsx
│   │   ├── Header.jsx
│   │   ├── Menu.jsx
│   │   ├── MenuCard.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   └── Orders.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   ├── styles/
│   │   ├── Auth.module.css
│   │   ├── Header.module.css
│   │   ├── Menu.module.css
│   │   ├── MenuCard.module.css
│   │   ├── Cart.module.css
│   │   ├── Checkout.module.css
│   │   └── Orders.module.css
│   ├── App.jsx
│   ├── main.jsx
│   ├── api.js
│   └── index.css
└── index.html
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Menu
- `GET /api/menu/categories` - Get all food categories
- `GET /api/menu/items` - Get all menu items
- `GET /api/menu/items?categoryId=id` - Get items by category
- `GET /api/menu/items/:id` - Get specific menu item

### Cart (Protected)
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item quantity
- `DELETE /api/cart/remove/:menuItemId` - Remove item from cart
- `DELETE /api/cart/clear` - Clear entire cart

### Orders (Protected)
- `GET /api/orders` - Get user's orders
- `POST /api/orders/place` - Place a new order
- `GET /api/orders/:orderId` - Get specific order details

## Default Credentials

After first run, the database will be seeded with:
- 8 food categories
- 50+ menu items with real food images from Pexels

## Styling

The application uses CSS Modules for component styling with:
- Orange (#f97316) as the primary color
- Clean, modern design
- Responsive layout for mobile and desktop
- Smooth animations and transitions

## Environment Variables

### Frontend
No special environment variables required. API calls default to `http://localhost:5000/api`

### Backend
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `NODE_ENV` - Environment (development/production)

## Database Seeding

The database automatically seeds with food categories and items on first run.

## Notes

- All passwords are hashed using bcryptjs
- JWT tokens expire in 7 days
- Cart data is associated with authenticated users
- Order items store snapshots of price and name at time of purchase
- No credentials should be committed to version control

## Troubleshooting

### MongoDB Connection Error
Ensure MongoDB is running:
```bash
# Mac
brew services start mongodb-community

# Linux
sudo service mongod start
```

### Port Already in Use
Change the PORT in `server/.env` or kill the process using the port.

### CORS Issues
Ensure the frontend is making requests to `http://localhost:5000/api`

## License

MIT
