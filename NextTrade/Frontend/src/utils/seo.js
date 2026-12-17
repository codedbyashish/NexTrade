import { FOOTER_PAGES } from "../data/footerPagesData.js";

const DEFAULT_SEO = {
  title: "NexTrade — Smart Investing & Real-Time Stock Trading Terminal",
  description:
    "Track live stock prices, analyze TradingView charts, manage your portfolio in USD, and execute simulated trades in one modern investing terminal.",
  robots: "index, follow",
};

const STATIC_ROUTE_SEO = {
  "/": DEFAULT_SEO,
  "/login": {
    title: "Login | NexTrade",
    description:
      "Sign in to your NexTrade trading terminal to manage your portfolio, watchlist, and live market orders.",
    robots: "index, follow",
  },
  "/signup": {
    title: "Create Account | NexTrade",
    description:
      "Open a free NexTrade account and start exploring real-time stock charts, watchlists, and zero-commission investing.",
    robots: "index, follow",
  },
  "/dashboard": {
    title: "Dashboard | NexTrade",
    description: "NexTrade terminal dashboard overview with most traded stocks, live charts, and market movers.",
    robots: "noindex, nofollow",
  },
  "/dashboard/stocks": {
    title: "Stocks & Trade Simulator | NexTrade",
    description: "Live stock charts, key financials, and simulated buy/sell order execution on NexTrade.",
    robots: "noindex, nofollow",
  },
  "/dashboard/portfolio": {
    title: "Portfolio | NexTrade",
    description: "View your total portfolio value, cash balance, P&L, asset allocation, and holdings.",
    robots: "noindex, nofollow",
  },
  "/dashboard/trading": {
    title: "Trading Activity | NexTrade",
    description: "Monitor active positions, order history, and execution analytics on NexTrade.",
    robots: "noindex, nofollow",
  },
  "/dashboard/watchlist": {
    title: "My Watchlist | NexTrade",
    description: "Monitor your favorite equities with live quotes and 7-day trend sparklines.",
    robots: "noindex, nofollow",
  },
  "/dashboard/profile": {
    title: "Account Settings | NexTrade",
    description: "Manage your NexTrade profile details and account preferences.",
    robots: "noindex, nofollow",
  },
};

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    Object.entries(attrs).forEach(([k, v]) => {
      if (k !== "content") el.setAttribute(k, v);
    });
    document.head.appendChild(el);
  }
  el.setAttribute("content", attrs.content);
}

export function getRouteSeo(pathname) {
  if (STATIC_ROUTE_SEO[pathname]) {
    return STATIC_ROUTE_SEO[pathname];
  }

  const normalized = pathname.replace(/^\/+/, "");
  const infoPage = FOOTER_PAGES[normalized];
  if (infoPage) {
    return {
      title: `${infoPage.title} | NexTrade`,
      description: infoPage.subtitle,
      robots: "index, follow",
    };
  }

  return {
    title: "Page Not Found | NexTrade",
    description: "The requested NexTrade page could not be found.",
    robots: "noindex, nofollow",
  };
}

export function applyRouteSeo(pathname) {
  const seo = getRouteSeo(pathname);
  document.title = seo.title;

  upsertMeta('meta[name="description"]', { name: "description", content: seo.description });
  upsertMeta('meta[name="robots"]', { name: "robots", content: seo.robots });
  upsertMeta('meta[property="og:title"]', { property: "og:title", content: seo.title });
  upsertMeta('meta[property="og:description"]', {
    property: "og:description",
    content: seo.description,
  });
  upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: seo.title });
  upsertMeta('meta[name="twitter:description"]', {
    name: "twitter:description",
    content: seo.description,
  });

  const canonicalUrl = `${window.location.origin}${pathname}`;
  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", canonicalUrl);
}
