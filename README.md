<div align="center">

# 📈 NexTrade

**A full-stack stock trading dashboard for the US markets (NASDAQ/NYSE)**

Built with the MERN stack, featuring live market data, portfolio tracking, and a simulated trading engine. 🚀
<img width="1559" height="784" alt="image" src="https://github.com/user-attachments/assets/ff1409a7-f164-4618-9d52-6c1309c4c97e" />
<img width="1549" height="784" alt="image" src="https://github.com/user-attachments/assets/12ee8c3c-c448-4d8b-bce0-49fb4338c669" />
<img width="1556" height="784" alt="image" src="https://github.com/user-attachments/assets/5def680d-caad-4f0b-9083-b984371b6f79" />
<img width="1543" height="784" alt="image" src="https://github.com/user-attachments/assets/fb634e30-a4d0-4f63-90b6-73375637907f" />
<img width="1549" height="784" alt="image" src="https://github.com/user-attachments/assets/31a821b8-e207-430e-a59e-9dd4ebea682e" />





[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://nextrade-frontend-m0s1.onrender.com/)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue)

[Live Demo](https://nextrade-frontend-m0s1.onrender.com/) · [Report a Bug](https://github.com/codedbyashish/NexTrade/issues) · [Request a Feature](https://github.com/codedbyashish/NexTrade/issues)

</div>

---

## 📑 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Application Routes](#application-routes)
- [Roadmap](#roadmap)
- [Disclaimer](#disclaimer)
- [License](#license)
- [Author](#author)


<div align="center">

# 📈 NexTrade

**A full-stack paper trading platform built with the MERN stack**

Practice trading with live market data, track a virtual portfolio, and learn the markets without risking real money.

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

</div>

---

## 📑 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Application Routes](#️-application-routes)
- [Performance and Caching](#-performance-and-caching)
- [Security](#️-security)
- [Roadmap](#-roadmap)
- [Disclaimer](#️-disclaimer)
- [Authors](#-authors)

---

## 📖 About

NexTrade is an educational paper trading simulation platform. Users can browse stocks, analyze interactive charts, build watchlists, and manage a virtual portfolio using market data from Finnhub.

A centralized backend market data service with in-memory caching is planned to improve API efficiency and keep external API credentials off the client.

## ✨ Features

- 🔐 **Authentication:** secure signup and login with JWT
- 📊 **Market dashboard:** overview of market activity and trading tools
- 📉 **Stock details:** interactive financial charts and a trading panel
- 💼 **Portfolio:** holdings management and valuation
- 🔄 **Trading:** active positions and trade history
- ⭐ **Watchlist:** personalized list of tracked stocks
- 🌗 **Theming:** global theme management via Context API

## 🧰 Tech Stack

| Layer | Technologies |
|-------|--------------|
| Frontend | React, Vite, Context API |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Market Data | Finnhub API |

## 📂 Project Structure

```
NexTrade/
│
├── Frontend/
│   ├── src/
│   │   ├── Components/       # Reusable UI components
│   │   ├── Context/          # Global theme management
│   │   ├── api/              # API integration utilities
│   │   ├── assets/           # Images and static assets
│   │   ├── pages/            # Application pages
│   │   ├── pages2/           # Additional page views
│   │   ├── props/            # Shared configurations
│   │   ├── stockscahrts/     # Financial chart components
│   │   ├── utils/            # Utility functions
│   │   ├── App.jsx           # Application routing
│   │   ├── index.css         # Global styling
│   │   └── main.jsx          # Application entry point
│   ├── public/
│   ├── vite.config.js
│   └── package.json
│
├── backend/
│   ├── config/               # Database and configuration
│   ├── controller/           # Request handling logic
│   ├── middleware/           # Authentication middleware
│   ├── models/               # Mongoose schemas
│   ├── routes/               # REST API endpoints
│   ├── services/             # Business logic
│   ├── app.js                # Express configuration
│   ├── server.js             # Server entry point
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### 📋 Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm
- MongoDB (local instance or [Atlas](https://www.mongodb.com/atlas) cluster)
- [Finnhub API key](https://finnhub.io/)
- Git

### 📥 1. Clone the Repository

```bash
git clone https://github.com/codedbyashish/NexTrade.git
cd NexTrade
```

### ⚙️ 2. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the server:

```bash
node server.js
```

The backend runs at **http://localhost:5000**.

### 🎨 3. Set Up the Frontend

In a new terminal, from the project root:

```bash
cd Frontend
npm install
```

Create a `.env` file in the `Frontend` directory:

```env
VITE_FINNHUB_API_KEY=your_finnhub_api_key
VITE_API_BASE_URL=http://localhost:5000
```

Start the development server:

```bash
npm run dev
```

The app runs at **http://localhost:5173**.

## 🗺️ Application Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/login` | User login |
| `/signup` | User registration |
| `/dashboard` | Market overview and trading dashboard |
| `/dashboard/stocks?symbol=EXCHANGE:TICKER` | Stock details, charts, and trading panel |
| `/dashboard/portfolio` | Portfolio management and valuation |
| `/dashboard/trading` | Active positions and trading history |
| `/dashboard/watchlist` | Personalized stock watchlist |

## ⚡ Performance and Caching

### Current Approach

- Reusable React components
- Centralized API utilities
- Global theme management with Context API
- Modular backend services
- Structured database models
- Vite-based frontend build optimization

### Planned: Server-Side In-Memory Caching

NexTrade plans to use [node-cache](https://www.npmjs.com/package/node-cache) for server-side caching, with no Redis or extra infrastructure required. Frequently requested market data will be held briefly in server memory, reducing redundant Finnhub requests and improving response times.

```
React Frontend
       │
       ▼
Express REST API
       │
       ▼
Market Data Service
       │
       ▼
In-Memory Cache (node-cache)
       │
       ├── Cache Hit ──► Return Cached Data
       │
       └── Cache Miss ─► Finnhub API
                              │
                              ▼
                        Update Cache
                              │
                              ▼
                        Return Data
```

### Proposed Cache Expiration

| Market Data | Cache Duration |
|-------------|----------------|
| Stock quotes | 15 seconds |
| Watchlist quotes | 15 seconds |
| Top gainers and losers | 60 seconds |
| Most traded stocks | 60 seconds |
| Stock search results | 10 minutes |
| Historical market data | 5 minutes |
| Financial statistics | 1 hour |
| Company profiles | 24 hours |
| Trade execution prices | Always fresh (not cached) |
| User balances | Always fresh from the database (not cached) |

### Expected Benefits

- Reduced third-party API consumption
- Faster API response times
- Lower risk of exceeding Finnhub rate limits
- Improved dashboard and watchlist performance
- Fewer redundant network requests
- No additional Redis infrastructure

> **Note:** In-memory caching is process-specific and resets whenever the backend server restarts.

## 🛡️ Security

NexTrade uses JWT-based authentication and middleware to protect application functionality.

**Current practices**

- JWT-based user authentication
- Protected backend endpoints
- Environment-based configuration
- User-specific portfolio and trading data

**Planned improvements**

- Input validation and sanitization
- API rate limiting
- Secure server-side management of external API credentials
- Improved authentication session persistence

> **⚠️ Important:** Vite environment variables prefixed with `VITE_` are exposed to the browser. Moving Finnhub requests to the backend is planned so the API key is no longer included in the frontend bundle. Until then, use a personal, non-sensitive API key and never commit your `.env` files.

## 🔮 Roadmap

### Performance and Scalability
- [ ] Server-side in-memory caching with node-cache
- [ ] Centralized Finnhub market data service
- [ ] API rate limiting with `express-rate-limit`
- [ ] Frontend API caching with TanStack Query
- [ ] Database query and indexing optimization

### Authentication and Security
- [ ] JWT-based frontend session persistence
- [ ] Secure backend proxy for the Finnhub API
- [ ] Refresh token implementation
- [ ] Enhanced request validation

### Trading Features
- [ ] Real-time price updates via WebSockets
- [ ] Advanced order types (limit and stop-loss)
- [ ] Price alerts and notifications
- [ ] Advanced portfolio performance analytics
- [ ] Historical portfolio performance charts

## ⚠️ Disclaimer

NexTrade is an **educational paper trading simulation platform**.

- It does not execute real financial transactions or connect to brokerage accounts.
- It does not provide investment advice.
- Market data comes from third-party services and may be delayed, incomplete, or subject to API limitations.
- It should not be used for actual financial or investment decisions.

## 👨‍💻 Authors

| | Role | Responsibilities | GitHub |
|---|------|------------------|--------|
| **Ashish** | Frontend Developer | Frontend development, UI design, financial chart integration, client-side functionality | [@codedbyashish](https://github.com/codedbyashish) |
| **Harshdeep Singh** | Backend Developer | Backend architecture, REST API development, database modeling, authentication, server-side business logic | [@Code-by-Harshdeep](https://github.com/Code-by-Harshdeep) |

---

<div align="center">

Built with ❤️ using the MERN Stack

⭐ If you find NexTrade interesting, consider giving the repository a star!

</div>
