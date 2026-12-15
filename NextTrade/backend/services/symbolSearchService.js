const axios = require("axios");
const Fuse = require("fuse.js");
const { cache } = require("./cacheService");

const DIRECTORY_CACHE_KEY = "market:dynamic_directory";
const DIRECTORY_TTL_SECONDS = 6 * 60 * 60; // 6 hours

// Baseline fallback entries (used if Finnhub /stock/symbol is unavailable and to ensure NSE coverage)
const SEED_SYMBOLS = [
  { symbol: "AAPL", displaySymbol: "NASDAQ:AAPL", exchange: "NASDAQ", description: "Apple Inc.", type: "Common Stock", keywords: "iphone mac ipad tech" },
  { symbol: "MSFT", displaySymbol: "NASDAQ:MSFT", exchange: "NASDAQ", description: "Microsoft Corporation", type: "Common Stock", keywords: "windows azure cloud ai" },
  { symbol: "NVDA", displaySymbol: "NASDAQ:NVDA", exchange: "NASDAQ", description: "NVIDIA Corporation", type: "Common Stock", keywords: "gpu semiconductors chips ai" },
  { symbol: "TSLA", displaySymbol: "NASDAQ:TSLA", exchange: "NASDAQ", description: "Tesla, Inc.", type: "Common Stock", keywords: "ev electric vehicles" },
  { symbol: "AMZN", displaySymbol: "NASDAQ:AMZN", exchange: "NASDAQ", description: "Amazon.com, Inc.", type: "Common Stock", keywords: "aws ecommerce retail cloud" },
  { symbol: "META", displaySymbol: "NASDAQ:META", exchange: "NASDAQ", description: "Meta Platforms, Inc.", type: "Common Stock", keywords: "facebook instagram whatsapp" },
  { symbol: "GOOGL", displaySymbol: "NASDAQ:GOOGL", exchange: "NASDAQ", description: "Alphabet Inc.", type: "Common Stock", keywords: "google youtube search android" },
  { symbol: "NFLX", displaySymbol: "NASDAQ:NFLX", exchange: "NASDAQ", description: "Netflix, Inc.", type: "Common Stock", keywords: "streaming entertainment" },
  { symbol: "RELIANCE", displaySymbol: "NSE:RELIANCE", exchange: "NSE", description: "Reliance Industries Limited", type: "Common Stock", keywords: "jio energy retail india" },
  { symbol: "TCS", displaySymbol: "NSE:TCS", exchange: "NSE", description: "Tata Consultancy Services Limited", type: "Common Stock", keywords: "tata it services consulting" },
  { symbol: "INFY", displaySymbol: "NSE:INFY", exchange: "NSE", description: "Infosys Limited", type: "Common Stock", keywords: "it services consulting" },
  { symbol: "HDFCBANK", displaySymbol: "NSE:HDFCBANK", exchange: "NSE", description: "HDFC Bank Limited", type: "Common Stock", keywords: "banking finance nifty" },
  { symbol: "ICICIBANK", displaySymbol: "NSE:ICICIBANK", exchange: "NSE", description: "ICICI Bank Limited", type: "Common Stock", keywords: "banking finance nifty" },
  { symbol: "SBIN", displaySymbol: "NSE:SBIN", exchange: "NSE", description: "State Bank of India", type: "Common Stock", keywords: "psu bank finance" },
  { symbol: "WIPRO", displaySymbol: "NSE:WIPRO", exchange: "NSE", description: "Wipro Limited", type: "Common Stock", keywords: "it services tech" },
  { symbol: "TATAMOTORS", displaySymbol: "NSE:TATAMOTORS", exchange: "NSE", description: "Tata Motors Limited", type: "Common Stock", keywords: "auto ev vehicles" },
];

const MAJOR_US_MICS = new Set(["XNAS", "XNYS", "ARCX", "BATS", "XASE"]);

const FUSE_OPTIONS = {
  keys: [
    { name: "symbol", weight: 0.5 },
    { name: "description", weight: 0.35 },
    { name: "displaySymbol", weight: 0.1 },
    { name: "keywords", weight: 0.05 },
  ],
  threshold: 0.3,
  ignoreLocation: true,
  fieldNormWeight: 0.2,
  minMatchCharLength: 2,
  includeScore: true,
};

let refreshInFlight = null;

function normalizeDirectoryItem(raw, defaultExchange = "US") {
  const symbol = (raw?.symbol || "").trim().toUpperCase();
  if (!symbol) return null;

  const mic = (raw?.mic || "").toUpperCase();
  let exchange = raw?.exchange || defaultExchange;
  if (mic === "XNAS") exchange = "NASDAQ";
  else if (mic === "XNYS") exchange = "NYSE";
  else if (exchange === "US") exchange = "NASDAQ";

  const rawDisplay = (raw?.displaySymbol || symbol).trim().toUpperCase();
  const displaySymbol = rawDisplay.includes(":")
    ? rawDisplay
    : `${exchange}:${symbol}`;

  return {
    symbol,
    displaySymbol,
    exchange,
    description: (raw?.description || symbol).trim(),
    type: raw?.type || "Common Stock",
    currency: raw?.currency || (exchange === "NSE" ? "INR" : "USD"),
    keywords: raw?.keywords || "",
  };
}

function buildDirectoryState(items, source) {
  const bySymbol = new Map();

  for (const seed of SEED_SYMBOLS) {
    const normalized = normalizeDirectoryItem(seed, seed.exchange);
    if (normalized) bySymbol.set(normalized.symbol, normalized);
  }

  for (const item of items) {
    const normalized = normalizeDirectoryItem(item, item?.exchange || "US");
    if (normalized && !bySymbol.has(normalized.symbol)) {
      bySymbol.set(normalized.symbol, normalized);
    }
  }

  const symbols = Array.from(bySymbol.values());
  const fuse = new Fuse(symbols, FUSE_OPTIONS);

  return {
    symbols,
    fuse,
    source,
    updatedAt: new Date().toISOString(),
  };
}

async function fetchDynamicDirectoryFromFinnhub() {
  const apiKey = process.env.FINNHUB_API_KEY;
  if (!apiKey) {
    return buildDirectoryState([], "seed");
  }

  const exchanges = (process.env.STOCK_DIRECTORY_EXCHANGES || "US")
    .split(",")
    .map((e) => e.trim().toUpperCase())
    .filter(Boolean);

  const client = axios.create({
    baseURL: "https://finnhub.io/api/v1",
    params: { token: apiKey },
    timeout: 15000,
  });

  const collected = [];
  let fetchedLive = false;

  for (const exchange of exchanges) {
    try {
      const { data } = await client.get("/stock/symbol", {
        params: { exchange },
      });

      if (Array.isArray(data) && data.length > 0) {
        fetchedLive = true;
        for (const item of data) {
          const mic = (item?.mic || "").toUpperCase();
          const isMajorUsExchange = exchange !== "US" || !mic || MAJOR_US_MICS.has(mic);

          // Keep primary exchange equities / ETFs without dot suffixes or OTC pink sheets
          if (
            item?.symbol &&
            !item.symbol.includes(".") &&
            isMajorUsExchange &&
            (item.type === "Common Stock" || item.type === "ETP" || item.type === "ADR")
          ) {
            collected.push({ ...item, exchange });
          }
        }
      }
    } catch (err) {
      console.warn(`Directory fetch failed for exchange ${exchange}:`, err.message);
    }
  }

  return buildDirectoryState(collected, fetchedLive ? "finnhub+seed" : "seed");
}

/**
 * Get the live stock directory (cached via node-cache, single-flight refresh).
 */
async function getDirectoryState(forceRefresh = false) {
  if (!forceRefresh) {
    const cached = cache.get(DIRECTORY_CACHE_KEY);
    if (cached) return cached;
  }

  if (!refreshInFlight) {
    refreshInFlight = fetchDynamicDirectoryFromFinnhub()
      .then((state) => {
        cache.set(DIRECTORY_CACHE_KEY, state, DIRECTORY_TTL_SECONDS);
        return state;
      })
      .finally(() => {
        refreshInFlight = null;
      });
  }

  return refreshInFlight;
}

/**
 * Dynamically merge newly discovered symbols (e.g. from Finnhub /search) into the cached directory.
 */
async function mergeSymbolsIntoDirectory(newItems = []) {
  if (!Array.isArray(newItems) || newItems.length === 0) return;

  const state = await getDirectoryState();
  const existing = new Set(state.symbols.map((s) => s.symbol));
  let added = false;

  for (const raw of newItems) {
    const normalized = normalizeDirectoryItem(raw);
    if (normalized && !existing.has(normalized.symbol)) {
      existing.add(normalized.symbol);
      state.symbols.push(normalized);
      added = true;
    }
  }

  if (added) {
    state.fuse = new Fuse(state.symbols, FUSE_OPTIONS);
    state.updatedAt = new Date().toISOString();
    cache.set(DIRECTORY_CACHE_KEY, state, DIRECTORY_TTL_SECONDS);
  }
}

/**
 * Browse / filter / search the dynamic stock directory.
 */
async function queryStockDirectory({ q = "", exchange = "", type = "", limit = 25, offset = 0 } = {}) {
  const state = await getDirectoryState();
  const cleanQuery = (q || "").trim();
  const cleanExchange = (exchange || "").trim().toUpperCase();
  const cleanType = (type || "").trim().toLowerCase();

  let pool = cleanQuery
    ? state.fuse.search(cleanQuery).map((res) => res.item)
    : state.symbols;

  if (cleanExchange) {
    pool = pool.filter((item) => item.exchange.toUpperCase() === cleanExchange);
  }

  if (cleanType) {
    pool = pool.filter((item) => item.type.toLowerCase() === cleanType);
  }

  const safeOffset = Math.max(0, Number(offset) || 0);
  const safeLimit = Math.min(100, Math.max(1, Number(limit) || 25));

  return {
    total: pool.length,
    source: state.source,
    updatedAt: state.updatedAt,
    result: pool.slice(safeOffset, safeOffset + safeLimit),
  };
}

/**
 * Fuzzy search across the dynamic stock directory and optional external Finnhub results.
 */
async function fuzzySearchSymbols(query, externalResults = [], limit = 10) {
  const cleanQuery = (query || "").trim();
  if (!cleanQuery) return [];

  if (Array.isArray(externalResults) && externalResults.length > 0) {
    await mergeSymbolsIntoDirectory(externalResults);
  }

  const state = await getDirectoryState();
  const upperQuery = cleanQuery.toUpperCase();

  // Prioritize exact symbol / prefix hits, then rank remaining matches via Fuse.js
  const exactOrPrefix = [];
  const seen = new Set();
  for (const item of state.symbols) {
    if (item.symbol === upperQuery) {
      exactOrPrefix.unshift(item);
      seen.add(item.symbol);
    } else if (item.symbol.startsWith(upperQuery) && exactOrPrefix.length < limit) {
      exactOrPrefix.push(item);
      seen.add(item.symbol);
    }
  }

  const fuseMatches = state.fuse
    .search(cleanQuery)
    .map((res) => res.item)
    .filter((item) => !seen.has(item.symbol));

  return [...exactOrPrefix, ...fuseMatches].slice(0, limit);
}

module.exports = {
  SEED_SYMBOLS,
  getDirectoryState,
  mergeSymbolsIntoDirectory,
  queryStockDirectory,
  fuzzySearchSymbols,
};
