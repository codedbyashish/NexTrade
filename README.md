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

---

io valuation, available cash balance, profit/loss calculations, and asset allocation

📈 Trading Activity

Active positions, execution analytics, and complete order history

⭐ Watchlist

Track favorite stocks, price movements, daily percentage changes, and trend sparklines

🙍 User Profile

Profile management, avatar upload, and inline profile editing

🌗 Theme Management

Persistent dark and light themes using React Context API

📱 Responsive Interface

Modern interface designed for different screen sizes

🛠️ Tech Stack

🎨 Frontend

Technology

Purpose

React.js

Component-based user interface

Vite

Frontend development and build tooling

React Router v6

Client-side routing and navigation

Tailwind CSS v4

Utility-first styling

CSS Modules

Component-level styling

React Context API

Global theme management

Axios

HTTP requests and API communication

Lucide React

User interface icons

TradingView Advanced Chart Widget

Interactive financial charts

⚙️ Backend

Technology

Purpose

Node.js

Server-side JavaScript runtime

Express.js

RESTful API development

MongoDB

NoSQL database

Mongoose

Database schemas and object modeling

JWT

Token-based authentication

MVC Architecture

Separation of application responsibilities

Express Middleware

Authentication and request processing

🔌 External Services

Service

Purpose

Finnhub API

Stock quotes, company profiles, and financial market data

TradingView

Financial chart visualization

☁️ Deployment

Layer

Platform

Frontend

Render

Backend

Render

Database

MongoDB

🏗️ System Architecture

NexTrade follows a client-server architecture with a modular backend and RESTful API communication.

                 ┌──────────────────────┐
                 │    React Frontend    │
                 │   React + Vite       │
                 └──────────┬───────────┘
                            │
                      HTTP / Axios
                            │
                 ┌──────────▼───────────┐
                 │    Express Server    │
                 │       Node.js        │
                 └──────────┬───────────┘
                            │
                 ┌──────────▼───────────┐
                 │   JWT Middleware     │
                 └──────────┬───────────┘
                            │
                 ┌──────────▼───────────┐
                 │     Controllers      │
                 └──────────┬───────────┘
                            │
                 ┌──────────▼───────────┐
                 │      Services        │
                 └──────────┬───────────┘
                            │
                 ┌──────────▼───────────┐
                 │  MongoDB + Mongoose  │
                 └──────────────────────┘

The frontend also integrates Finnhub for market data and TradingView for financial chart visualization.

A centralized backend market data service with in-memory caching is planned to improve API efficiency and protect external API credentials.

📂 Project Structure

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

🚀 Getting Started

Follow the instructions below to run NexTrade locally.

📋 Prerequisites

Node.js v18 or higher

npm

MongoDB — local instance or Atlas cluster

Finnhub API Key

Git

📥 Clone the Repository

git clone https://github.com/codedbyashish/NexTrade.git

cd NexTrade

⚙️ Backend Setup

Navigate to the backend directory:

cd backend
npm install

Create a .env file inside the backend directory:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

Start the backend server:

node server.js

The backend will be available at:

http://localhost:5000

🎨 Frontend Setup

Open a new terminal from the project root:

cd Frontend
npm install

Create a .env file inside the frontend directory:

VITE_FINNHUB_API_KEY=your_finnhub_api_key
VITE_API_BASE_URL=http://localhost:5000

Start the frontend development server:

npm run dev

The application will be available at:

http://localhost:5173

🗺️ Application Routes

Route

Description

/

Landing page

/login

User login

/signup

User registration

/dashboard

Market overview and trading dashboard

/dashboard/stocks?symbol=EXCHANGE:TICKER

Stock details, charts, and trading panel

/dashboard/portfolio

Portfolio management and valuation

/dashboard/trading

Active positions and trading history

/dashboard/watchlist

Personalized stock watchlist

⚡ Performance and Optimization

NexTrade is designed with a modular frontend and backend architecture to support maintainability and future performance improvements.

Current Approach

Reusable React components

Centralized API utilities

Global theme management using Context API

Modular backend services

Structured database models

Vite-based frontend build optimization

Planned In-Memory Caching

NexTrade plans to integrate Node-cache for server-side caching without requiring Redis or additional infrastructure.

The caching layer will temporarily store frequently requested market data in server memory, reducing redundant Finnhub API requests and improving response times.

React Frontend
       │
       ▼
Express REST API
       │
       ▼
Market Data Service
       │
       ▼
In-Memory Cache (Node-cache)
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

Proposed Cache Expiration Strategy

Market Data

Cache Duration

Stock quotes

15 seconds

Watchlist quotes

15 seconds

Top gainers and losers

60 seconds

Most traded stocks

60 seconds

Stock search results

10 minutes

Historical market data

5 minutes

Financial statistics

1 hour

Company profiles

24 hours

Trade execution prices

Fresh data

User balances

Fresh database data

Expected Benefits

Reduced third-party API consumption

Faster API response times

Lower risk of exceeding Finnhub API rate limits

Improved dashboard and watchlist performance

Reduced redundant network requests

No additional Redis infrastructure

In-memory caching is process-specific and resets whenever the backend server restarts.

🛡️ Security

NexTrade uses JWT-based authentication and authentication middleware to support protected application functionality.

Security practices and planned improvements include:

JWT-based user authentication

Protected backend endpoints

Environment-based configuration

User-specific portfolio and trading data

Input validation and sanitization

API rate limiting

Secure server-side management of external API credentials

Improved authentication session persistence

Note: Vite environment variables prefixed with VITE_ are exposed to the browser. Moving Finnhub requests to the backend is planned to prevent exposing the API key in the frontend bundle.

🔮 Roadmap

Performance and Scalability

Server-side in-memory caching using Node-cache

Centralized Finnhub market data service

API rate limiting using express-rate-limit

Frontend API caching using TanStack Query

Database query and indexing optimization

Authentication and Security

JWT-based frontend session persistence

Secure backend proxy for Finnhub API

Refresh token implementation

Enhanced request validation

Trading Features

Real-time stock price updates using WebSockets

Advanced order types — limit and stop-loss

Price alerts and notifications

Advanced portfolio performance analytics

Historical portfolio performance charts

Development and Deployment

Unit and integration testing

Swagger/OpenAPI documentation

Docker containerization

CI/CD pipeline for automated deployment

Application logging and monitoring

⚠️ Disclaimer

NexTrade is an educational and paper trading simulation platform.

It does not execute real financial transactions, connect to brokerage accounts, or provide investment advice.

Market data is provided through third-party services and may be delayed, incomplete, or subject to API limitations.

The platform should not be used for actual financial or investment decisions.

👨‍💻 Authors

Ashish — Frontend Developer

Responsible for frontend development, user interface design, financial chart integration, and client-side application functionality.

GitHub: @codedbyashish

Harshdeep Singh — Backend Developer

Responsible for backend architecture, REST API development, database modeling, authentication, and server-side business logic.

GitHub: @Code-by-Harshdeep

<div align="center">

Built with ❤️ using the MERN Stack

⭐ If you find NexTrade interesting, consider giving the repository a star!

</div>
</div>
