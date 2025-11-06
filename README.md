# PinePin - E-Commerce Platform for E-Pins with Cryptocurrency

A modern, full-stack e-commerce platform for selling digital products (e-pins, gift cards, gaming cards) with cryptocurrency payments. Inspired by Bitrefill, PinePin enables users to purchase digital products using Bitcoin, Ethereum, and other cryptocurrencies.

## 🚀 Features

### Frontend (React + TypeScript + Vite)
- **Modern UI/UX**: Clean, responsive design with Tailwind CSS
- **Product Catalog**: Browse products by categories (Gift Cards, Mobile Refills, Gaming, Entertainment, etc.)
- **Search & Filter**: Advanced product search and category filtering
- **Shopping Cart**: Persistent shopping cart with Zustand state management
- **Crypto Payments**: Support for BTC, ETH, USDT, USDC, LTC, and BCH
- **User Authentication**: Register, login, and manage orders
- **Order Tracking**: Real-time payment verification and order status
- **Responsive Design**: Mobile-first, works on all devices

### Backend (Node.js + Express + MongoDB)
- **RESTful API**: Clean API architecture with TypeScript
- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Database**: MongoDB with Mongoose ODM
- **Payment Integration**: Structure for crypto payment gateway integration
- **Order Management**: Complete order lifecycle management
- **Product Management**: CRUD operations for products
- **Security**: CORS, input validation, and secure password storage

## 📁 Project Structure

```
pinepin/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── layout/      # Layout components (Header, Footer, Layout)
│   │   │   ├── common/      # Common components
│   │   │   ├── product/     # Product-specific components
│   │   │   └── cart/        # Cart components
│   │   ├── pages/           # Page components
│   │   │   ├── Home.tsx
│   │   │   ├── Products.tsx
│   │   │   ├── ProductDetail.tsx
│   │   │   ├── Cart.tsx
│   │   │   ├── Checkout.tsx
│   │   │   ├── Payment.tsx
│   │   │   ├── Login.tsx
│   │   │   └── Register.tsx
│   │   ├── services/        # API service layer
│   │   ├── store/           # Zustand state management
│   │   ├── types/           # TypeScript type definitions
│   │   ├── utils/           # Utility functions
│   │   └── hooks/           # Custom React hooks
│   ├── public/              # Static assets
│   └── package.json
│
└── backend/                  # Express backend API
    ├── src/
    │   ├── controllers/     # Route controllers
    │   │   ├── authController.ts
    │   │   ├── productController.ts
    │   │   ├── orderController.ts
    │   │   └── paymentController.ts
    │   ├── models/          # MongoDB models
    │   │   ├── User.ts
    │   │   ├── Product.ts
    │   │   └── Order.ts
    │   ├── routes/          # API routes
    │   ├── middleware/      # Express middleware
    │   ├── services/        # Business logic services
    │   ├── utils/           # Utility functions
    │   ├── config/          # Configuration files
    │   └── index.ts         # Server entry point
    └── package.json
```

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **Zustand** - State management
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/pinepin
JWT_SECRET=your-secret-key-here
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

5. Start MongoDB:
```bash
# On Linux/Mac
mongod

# On Windows
net start MongoDB
```

6. Run the backend:
```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

The backend API will be running at `http://localhost:3000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
touch .env
```

4. Add environment variables:
```env
VITE_API_URL=http://localhost:3000/api
```

5. Run the frontend:
```bash
npm run dev
```

The frontend will be running at `http://localhost:5173`

## ☁️ Deployment to Vercel

### Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/pinepin)

### Manual Deployment

The project is configured for easy deployment to Vercel. See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for detailed step-by-step instructions.

**Quick Steps:**

1. **Set up MongoDB Atlas** (free tier available)
   - Create cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Whitelist all IPs (0.0.0.0/0) for Vercel
   - Get connection string

2. **Deploy to Vercel**
   - Push code to GitHub
   - Import to Vercel: [vercel.com/new](https://vercel.com/new)
   - Framework: Vite (auto-detected)
   - Deploy!

3. **Add Environment Variables** in Vercel Dashboard:
   ```
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/pinepin
   JWT_SECRET=your-random-secret-key
   JWT_EXPIRE=7d
   NODE_ENV=production
   FRONTEND_URL=https://your-app.vercel.app
   ```

4. **Redeploy** after adding environment variables

📋 Use **[VERCEL_CHECKLIST.md](./VERCEL_CHECKLIST.md)** for a quick deployment checklist.

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
PORT=3000                                    # Server port
NODE_ENV=development                         # Environment
MONGODB_URI=mongodb://localhost:27017/pinepin # MongoDB connection
JWT_SECRET=your-secret-key                   # JWT secret key
JWT_EXPIRE=7d                                # Token expiration
FRONTEND_URL=http://localhost:5173           # Frontend URL for CORS
PAYMENT_GATEWAY_API_KEY=your-api-key         # Payment gateway API key
```

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:3000/api      # Backend API URL
```

## 📚 API Documentation

### Authentication Endpoints

#### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Get Current User
```
GET /api/auth/me
Authorization: Bearer <token>
```

### Product Endpoints

#### Get All Products
```
GET /api/products
Query Parameters:
  - category: string (optional)
```

#### Get Single Product
```
GET /api/products/:id
```

#### Get Featured Products
```
GET /api/products/featured
```

#### Search Products
```
GET /api/products/search?q=<query>
```

### Order Endpoints

#### Create Order
```
POST /api/orders
Content-Type: application/json

{
  "items": [
    {
      "product": "productId",
      "quantity": 1,
      "price": 10.00
    }
  ],
  "total": 10.00,
  "paymentMethod": "BTC",
  "email": "user@example.com"
}
```

#### Get Order
```
GET /api/orders/:id
```

#### Get User Orders
```
GET /api/orders/user
Authorization: Bearer <token>
```

### Payment Endpoints

#### Create Payment
```
POST /api/payments/create
Content-Type: application/json

{
  "orderId": "orderId",
  "cryptoCurrency": "BTC",
  "amount": 0.00025
}
```

#### Verify Payment
```
GET /api/payments/verify/:orderId
```

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- CORS protection
- Input validation
- Secure HTTP headers
- MongoDB injection prevention

## 🚧 TODO / Future Enhancements

- [ ] Integrate real crypto payment gateway (CoinGate, BTCPay, etc.)
- [ ] Add real-time crypto price updates
- [ ] Implement email notifications
- [ ] Add admin panel for product management
- [ ] Implement order history pagination
- [ ] Add product reviews and ratings
- [ ] Implement wishlist functionality
- [ ] Add multi-language support
- [ ] Implement real-time payment verification with webhooks
- [ ] Add 2FA authentication
- [ ] Implement referral system
- [ ] Add analytics dashboard

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.

## 👥 Authors

Built with ❤️ by the PinePin team

## 🙏 Acknowledgments

- Inspired by [Bitrefill](https://www.bitrefill.com)
- Icons from [Heroicons](https://heroicons.com)
- UI inspiration from various modern e-commerce platforms

## 📞 Support

For support, email support@pinepin.com or join our Discord server.

---

**Note**: This is a demonstration project. For production use, you must:
1. Integrate with a real cryptocurrency payment gateway
2. Implement proper security measures
3. Add comprehensive error handling
4. Set up proper logging and monitoring
5. Implement rate limiting
6. Add proper testing (unit, integration, e2e)
7. Set up CI/CD pipeline
8. Use environment-specific configurations
