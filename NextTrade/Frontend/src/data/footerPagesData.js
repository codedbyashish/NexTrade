export const FOOTER_DISCLAIMER =
  "NexTrade is an educational and portfolio demonstration project. It is not a registered stockbroker or investment advisory platform. No real-money transactions are conducted through this website.";

export const LANDING_FOOTER_COLUMNS = [
  {
    title: "Company",
    items: [
      { label: "About Us", to: "/about" },
      { label: "Careers", to: "/careers" },
      { label: "Contact", to: "/contact" },
      { label: "Press", to: "/press" },
    ],
  },
  {
    title: "Products",
    items: [
      { label: "Stocks", to: "/products/stocks" },
      { label: "Mutual Funds", to: "/products/mutual-funds" },
      { label: "F&O", to: "/products/fno" },
      { label: "US Stocks", to: "/products/us-stocks" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "Help Center", to: "/help" },
      { label: "Pricing", to: "/pricing" },
      { label: "API Docs", to: "/api-docs" },
      { label: "Market Status", to: "/market-status" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy", to: "/privacy" },
      { label: "Terms", to: "/terms" },
      { label: "Compliance", to: "/compliance" },
      { label: "Disclaimer", to: "/disclaimer" },
    ],
  },
];

export const TERMINAL_FOOTER_COLUMNS = [
  {
    title: "Company",
    items: [
      { label: "About Us", to: "/about" },
      { label: "Careers", to: "/careers" },
      { label: "Press", to: "/press" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "Help Center", to: "/help" },
      { label: "API Docs", to: "/api-docs" },
      { label: "Trading Rules", to: "/trading-rules" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms of Service", to: "/terms" },
      { label: "Disclosures", to: "/disclaimer" },
    ],
  },
];

export const WATCHLIST_FOOTER_LINKS = [
  { label: "Risk Disclosure", to: "/disclaimer" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Help Terminal", to: "/help" },
];

export const FOOTER_PAGES = {
  about: {
    category: "Company",
    title: "About NexTrade",
    subtitle:
      "Building a fast, transparent, and precision-engineered trading terminal for modern retail and institutional investors.",
    highlights: [
      { label: "Markets Covered", value: "India & US" },
      { label: "Execution Engine", value: "< 15 ms" },
      { label: "Zero Commission", value: "Direct Equity & SIP" },
      { label: "Platform Uptime", value: "99.95%" },
    ],
    sections: [
      {
        heading: "Our Mission",
        paragraphs: [
          "NexTrade brings institutional-grade charting, real-time quotes, portfolio analytics, and simulated order execution into one unified workspace.",
          "Whether you are starting your first monthly SIP or analyzing multi-timeframe price action across global equities, our terminal removes friction without sacrificing clarity.",
        ],
      },
      {
        heading: "What Powers the Terminal",
        bullets: [
          "Live market charts and technical indicators powered by TradingView and real-time Finnhub quote feeds.",
          "Integrated portfolio tracking with live P&L, asset allocation breakdowns, and order history.",
          "Built-in trade simulator and watchlist monitoring so you can validate strategies before risking capital.",
        ],
      },
    ],
    primaryCta: { label: "Open Trading Terminal", to: "/dashboard" },
    secondaryCta: { label: "Create Free Account", to: "/signup" },
  },

  careers: {
    category: "Company",
    title: "Careers at NexTrade",
    subtitle:
      "Join engineers, quantitative researchers, and product designers shaping the future of retail investing.",
    highlights: [
      { label: "Work Model", value: "Hybrid / Remote" },
      { label: "Engineering Hubs", value: "Bengaluru & Mumbai" },
      { label: "Open Roles", value: "6 Active" },
      { label: "Team Culture", value: "High Ownership" },
    ],
    sections: [
      {
        heading: "Open Positions",
        bullets: [
          "Senior Frontend Engineer (React, Real-Time WebSockets, Canvas/Charts) — Bengaluru / Remote",
          "Backend Systems Engineer (Node.js, MongoDB, Low-Latency Order Routing) — Bengaluru",
          "Product Designer (Trading Terminals & Financial Data Visualization) — Mumbai / Remote",
          "Quantitative Risk & Market Data Analyst — Mumbai",
        ],
      },
      {
        heading: "Benefits & Perks",
        bullets: [
          "Competitive compensation with equity ownership.",
          "Comprehensive health coverage for you and your family.",
          "Annual learning stipend for conferences, books, and certifications.",
        ],
      },
    ],
    primaryCta: { label: "Get in Touch with Hiring", to: "/contact" },
    secondaryCta: { label: "Learn About Us", to: "/about" },
  },

  contact: {
    category: "Company",
    title: "Contact & Support",
    subtitle:
      "Reach our support desk, compliance team, or partnership inquiries — we typically respond within one business day.",
    highlights: [
      { label: "Support Email", value: "support@nextrade.in" },
      { label: "Press & Media", value: "press@nextrade.in" },
      { label: "Desk Hours", value: "Mon–Sat, 8 AM – 8 PM IST" },
      { label: "Headquarters", value: "Bengaluru, India" },
    ],
    hasContactForm: true,
    sections: [
      {
        heading: "Support Channels",
        bullets: [
          "Account & KYC Assistance: support@nextrade.in",
          "API & Developer Support: developers@nextrade.in",
          "Compliance & Grievance Officer: compliance@nextrade.in",
        ],
      },
    ],
    primaryCta: { label: "Visit Help Center", to: "/help" },
    secondaryCta: { label: "Check Market Status", to: "/market-status" },
  },

  press: {
    category: "Company",
    title: "Press & Newsroom",
    subtitle:
      "Official announcements, product milestones, and media resources from NexTrade Financial Inc.",
    highlights: [
      { label: "Latest Release", value: "Terminal V2.0" },
      { label: "Media Contact", value: "press@nextrade.in" },
      { label: "Coverage", value: "Equities, SIP, F&O" },
      { label: "Assets Tracked", value: "5,000+ Tickers" },
    ],
    sections: [
      {
        heading: "Recent Announcements",
        bullets: [
          "NexTrade Launches Terminal V2.0 with Integrated Trade Simulator, Live Watchlist Insights, and Dark Mode.",
          "Expanded US Equities Coverage: Real-time quote tracking for NASDAQ and NYSE leaders including AAPL, MSFT, NVDA, and TSLA.",
          "Zero-Commission Direct Mutual Fund SIP Planner rolls out across all retail accounts.",
        ],
      },
      {
        heading: "Media Kit",
        paragraphs: [
          "Journalists and analysts requesting brand guidelines, executive interviews, or product screenshots can write to press@nextrade.in.",
        ],
      },
    ],
    primaryCta: { label: "Contact Media Team", to: "/contact" },
    secondaryCta: { label: "Explore Stocks Terminal", to: "/dashboard/stocks" },
  },

  "products/stocks": {
    category: "Products",
    title: "Equities & Stocks",
    subtitle:
      "Trade and track domestic and global equities with live interactive charts, company fundamentals, and instant execution.",
    highlights: [
      { label: "Delivery Brokerage", value: "$0 / Zero" },
      { label: "Charting", value: "TradingView Live" },
      { label: "Settlement", value: "T+1 Cycle" },
      { label: "Order Types", value: "Market & Limit" },
    ],
    sections: [
      {
        heading: "Terminal Capabilities",
        bullets: [
          "Search thousands of listed symbols and switch charts seamlessly.",
          "Inspect day high/low, 52-week ranges, market cap, and P/E ratios alongside price action.",
          "Execute simulated buy/sell orders directly from the right-hand trade ticket.",
        ],
      },
    ],
    primaryCta: { label: "Launch Stocks Terminal", to: "/dashboard/stocks" },
    secondaryCta: { label: "View Watchlist", to: "/dashboard/watchlist" },
  },

  "products/mutual-funds": {
    category: "Products",
    title: "Mutual Funds & SIPs",
    subtitle:
      "Build long-term wealth systematically with zero-commission direct mutual fund plans and automated SIP schedules.",
    highlights: [
      { label: "Available Funds", value: "5,000+" },
      { label: "Commission", value: "0% Direct Plans" },
      { label: "Min Monthly SIP", value: "$10" },
      { label: "Flexibility", value: "Pause Anytime" },
    ],
    sections: [
      {
        heading: "Why Direct SIPs on NexTrade",
        bullets: [
          "Save up to 1–1.5% annually in distributor trail commissions compared to regular plans.",
          "Automated monthly execution with flexible step-up and pause controls.",
          "Smart tax-saver (ELSS) and index fund categories tailored to your investment horizon.",
        ],
      },
    ],
    primaryCta: { label: "View Portfolio", to: "/dashboard/portfolio" },
    secondaryCta: { label: "Create Account", to: "/signup" },
  },

  "products/fno": {
    category: "Products",
    title: "Futures & Options (F&O)",
    subtitle:
      "Monitor active positions, execution analytics, win rates, and smart price alerts in a dedicated derivatives workspace.",
    highlights: [
      { label: "Latency", value: "Low-Latency Feed" },
      { label: "Analytics", value: "Win Rate & Hold Time" },
      { label: "Risk Controls", value: "Smart Alerts" },
      { label: "Position Mgmt", value: "1-Click Close" },
    ],
    sections: [
      {
        heading: "Built for Active Traders",
        bullets: [
          "Track open positions with real-time unrealized P&L and instant close controls.",
          "Review full order history and execution analytics to refine your trading edge.",
          "Risk disclosure: Derivatives trading involves substantial risk of loss and is not suitable for every investor.",
        ],
      },
    ],
    primaryCta: { label: "Open Trading Workspace", to: "/dashboard/trading" },
    secondaryCta: { label: "Read Trading Rules", to: "/trading-rules" },
  },

  "products/us-stocks": {
    category: "Products",
    title: "US Stocks",
    subtitle:
      "Access global technology and S&P 500 leaders like Apple, Microsoft, Nvidia, Amazon, and Tesla from one terminal.",
    highlights: [
      { label: "Exchanges", value: "NASDAQ & NYSE" },
      { label: "Fractional Entry", value: "From $1" },
      { label: "Live Quotes", value: "Finnhub Real-Time" },
      { label: "Watchlist Sync", value: "Instant Alerts" },
    ],
    sections: [
      {
        heading: "Global Market Access",
        bullets: [
          "Analyze AAPL, MSFT, TSLA, AMZN, META, and NVDA with interactive candlestick charts.",
          "Track S&P 500 market pulse directly in the terminal header.",
          "Add US tickers to your Watchlist for automated 15-second quote refreshes.",
        ],
      },
    ],
    primaryCta: { label: "Trade AAPL Now", to: "/dashboard/stocks?symbol=NASDAQ:AAPL" },
    secondaryCta: { label: "Open Dashboard", to: "/dashboard" },
  },

  help: {
    category: "Resources",
    title: "Help Center",
    subtitle:
      "Guides, frequently asked questions, and terminal troubleshooting for getting the most out of NexTrade.",
    highlights: [
      { label: "Getting Started", value: "5 Min Setup" },
      { label: "Simulator Cash", value: "Virtual Balance" },
      { label: "Chart Controls", value: "Multi-Timeframe" },
      { label: "Support SLA", value: "< 24 Hours" },
    ],
    sections: [
      {
        heading: "Frequently Asked Questions",
        bullets: [
          "How do I place a trade? Navigate to Stocks in the sidebar, search a ticker (e.g., NASDAQ:AAPL), enter quantity in the Trade Simulator, and submit Buy or Sell.",
          "How does the Watchlist work? Open Watchlist to add or remove symbols; quotes refresh automatically every 15 seconds.",
          "Where can I view my holdings and cash balance? Open Portfolio to inspect total portfolio value, cash balance, asset allocation, and transaction history.",
          "How do I update my profile or toggle dark mode? Use the theme toggle in the top header and open Account Settings from your profile menu.",
        ],
      },
    ],
    primaryCta: { label: "Contact Support", to: "/contact" },
    secondaryCta: { label: "Go to Dashboard", to: "/dashboard" },
  },

  pricing: {
    category: "Resources",
    title: "Transparent Pricing",
    subtitle:
      "Simple, predictable pricing with zero hidden platform charges for retail investors and active traders.",
    highlights: [
      { label: "Account Opening", value: "$0 Free" },
      { label: "Equity Delivery & SIP", value: "$0 Commission" },
      { label: "Intraday & F&O", value: "Flat Low Fee" },
      { label: "Terminal & Charts", value: "Included Free" },
    ],
    sections: [
      {
        heading: "Plan Comparison",
        bullets: [
          "Starter (Free): Unlimited watchlist symbols, real-time TradingView charts, Trade Simulator, and zero-commission direct SIPs.",
          "Pro Terminal: Priority quote streaming, advanced execution analytics, custom smart price alerts, and API key access.",
          "Regulatory & Exchange Charges: Statutory taxes, STT, stamp duty, and exchange transaction fees apply as per prevailing regulations.",
        ],
      },
    ],
    primaryCta: { label: "Start Free Account", to: "/signup" },
    secondaryCta: { label: "Open Stocks Terminal", to: "/dashboard/stocks" },
  },

  "api-docs": {
    category: "Resources",
    title: "NexTrade API Documentation",
    subtitle:
      "REST endpoints powering authentication, portfolio snapshots, holdings, and simulated trade execution.",
    highlights: [
      { label: "Protocol", value: "HTTPS / JSON" },
      { label: "Auth", value: "JWT Bearer Token" },
      { label: "Market Data", value: "Finnhub Quotes" },
      { label: "Rate Limit", value: "60 req / min" },
    ],
    sections: [
      {
        heading: "Core Endpoints",
        bullets: [
          "POST /api/auth/signup — Register a new investor account and initialize virtual wallet.",
          "POST /api/auth/login — Authenticate credentials and receive a signed JWT token.",
          "GET /api/portfolio — Retrieve cash balance, total portfolio value, P&L, holdings, and transactions.",
          "POST /api/trade/buy & POST /api/trade/sell — Execute market orders and update holdings atomically.",
          "GET /api/trade/activity — Fetch active positions, order history, execution analytics, and alerts.",
        ],
      },
    ],
    primaryCta: { label: "Open Trading Terminal", to: "/dashboard/trading" },
    secondaryCta: { label: "Need API Support?", to: "/contact" },
  },

  "market-status": {
    category: "Resources",
    title: "Live Market Status",
    subtitle:
      "Real-time exchange connectivity, session schedules, and terminal latency overview.",
    highlights: [
      { label: "Terminal Feed", value: "Connected (12 ms)" },
      { label: "NSE / BSE", value: "09:15 – 15:30 IST" },
      { label: "NASDAQ / NYSE", value: "09:30 – 16:00 EST" },
      { label: "System Health", value: "All Systems Operational" },
    ],
    sections: [
      {
        heading: "Exchange Connectivity",
        bullets: [
          "Equities Quote Feed (Finnhub): Operational — real-time quote polling active across Dashboard, Stocks, and Watchlist.",
          "Charting Engine (TradingView): Operational — live intraday and historical candles available.",
          "Order Execution & Portfolio Service: Operational — buy, sell, and position-close endpoints healthy.",
        ],
      },
    ],
    primaryCta: { label: "View Live Charts", to: "/dashboard/stocks" },
    secondaryCta: { label: "Open Watchlist", to: "/dashboard/watchlist" },
  },

  "trading-rules": {
    category: "Resources",
    title: "Trading Rules & Execution Guidelines",
    subtitle:
      "Order execution logic, settlement norms, risk limits, and position management rules on NexTrade.",
    highlights: [
      { label: "Cash Check", value: "Pre-Trade Validated" },
      { label: "Short Selling", value: "Holdings Verified" },
      { label: "Settlement", value: "Instant Sim / T+1" },
      { label: "Price Source", value: "Live Quote Feed" },
    ],
    sections: [
      {
        heading: "Order Validation Rules",
        bullets: [
          "Buy orders require sufficient available cash balance for quantity × current execution price.",
          "Sell orders require sufficient quantity in active holdings for the selected symbol.",
          "Positions can be closed in full from the Trading > Active Positions panel.",
          "Market prices are fetched from live feeds; rapid volatility may cause slight execution variance.",
        ],
      },
    ],
    primaryCta: { label: "Go to Trading", to: "/dashboard/trading" },
    secondaryCta: { label: "Read Risk Disclosure", to: "/disclaimer" },
  },

  privacy: {
    category: "Legal",
    title: "Privacy Policy",
    subtitle:
      "How NexTrade collects, uses, stores, and protects your account, portfolio, and preference data.",
    highlights: [
      { label: "Last Updated", value: "2026" },
      { label: "Password Storage", value: "Hashed (bcrypt)" },
      { label: "Session Auth", value: "Signed JWT" },
      { label: "Data Selling", value: "Never Sold" },
    ],
    sections: [
      {
        heading: "Information We Collect",
        bullets: [
          "Account details you provide during signup (full name, email address, mobile number).",
          "Portfolio, watchlist, and simulated order activity stored to power your terminal views.",
          "Local UI preferences such as light/dark theme selection stored in browser storage.",
        ],
      },
      {
        heading: "How We Protect Your Data",
        paragraphs: [
          "Passwords are never stored in plain text and authentication tokens are signed server-side. You may review or update your profile details anytime in Account Settings.",
        ],
      },
    ],
    primaryCta: { label: "Account Settings", to: "/dashboard/profile" },
    secondaryCta: { label: "Contact Privacy Team", to: "/contact" },
  },

  terms: {
    category: "Legal",
    title: "Terms of Service",
    subtitle:
      "Terms governing your access to the NexTrade website, trading terminal, APIs, and educational tools.",
    highlights: [
      { label: "Eligibility", value: "18+ Years" },
      { label: "Account Use", value: "Personal / Authorized" },
      { label: "Service Mode", value: "Terminal & Sim" },
      { label: "Governing Law", value: "India" },
    ],
    sections: [
      {
        heading: "Use of the Platform",
        bullets: [
          "You are responsible for safeguarding your login credentials and activity performed under your account.",
          "Market data, charts, and analytics are provided for informational and simulated trading purposes.",
          "Automated scraping, abuse of API rate limits, or unauthorized access attempts are strictly prohibited.",
        ],
      },
    ],
    primaryCta: { label: "Read Disclaimer", to: "/disclaimer" },
    secondaryCta: { label: "Back to Home", to: "/" },
  },

  compliance: {
    category: "Legal",
    title: "Compliance & Security",
    subtitle:
      "Our commitment to regulatory readiness, platform security controls, and transparent investor disclosures.",
    highlights: [
      { label: "Transport", value: "TLS Encrypted" },
      { label: "Auth Controls", value: "Token Verified" },
      { label: "Audit Trail", value: "Full Order Logs" },
      { label: "Grievance Desk", value: "compliance@nextrade.in" },
    ],
    sections: [
      {
        heading: "Security & Governance Practices",
        bullets: [
          "Every buy, sell, and close transaction records an immutable timestamped entry in your transaction history.",
          "Strict input validation and protected API routes guard portfolio and order endpoints.",
          "Report suspected security vulnerabilities or compliance concerns to compliance@nextrade.in.",
        ],
      },
    ],
    primaryCta: { label: "View Risk Disclosure", to: "/disclaimer" },
    secondaryCta: { label: "Contact Compliance", to: "/contact" },
  },

  disclaimer: {
    category: "Legal",
    title: "Risk Disclosure & Disclaimer",
    subtitle:
      "Important risk notices regarding equities, derivatives, mutual funds, and simulated market analytics.",
    highlights: [
      { label: "Market Risk", value: "Capital at Risk" },
      { label: "Past Returns", value: "Not Indicative" },
      { label: "Advice Status", value: "Not Financial Advice" },
      { label: "Quotes", value: "Third-Party Feeds" },
    ],
    sections: [
      {
        heading: "Important Investor Notice",
        paragraphs: [
          "Investments in securities markets are subject to market risks. Read all related documents carefully before investing.",
          "Information, projections, charts, and analytics displayed on NexTrade — including annualized SIP projections and performance insights — are provided strictly for educational and informational purposes and do not constitute personalized investment advice.",
          "Past performance does not guarantee future results. NexTrade is not liable for trading losses or third-party market data delays.",
        ],
      },
    ],
    primaryCta: { label: "Read Terms of Service", to: "/terms" },
    secondaryCta: { label: "Open Dashboard", to: "/dashboard" },
  },
};
