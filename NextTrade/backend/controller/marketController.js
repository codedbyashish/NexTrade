const axios = require("axios");
const { getOrSet } = require("../services/cacheService");
const {
  getDirectoryState,
  queryStockDirectory,
  fuzzySearchSymbols,
} = require("../services/symbolSearchService");

const CACHE_TTL = {
  quote: 15,
  profile: 3600,
  financials: 1800,
  news: 600,
  candles: 300,
  search: 300,
};

const getFinnhubClient = () => {
  const apiKey = process.env.FINNHUB_API_KEY;
  if (!apiKey) {
    throw new Error("FINNHUB_API_KEY is not configured on the server");
  }

  return axios.create({
    baseURL: "https://finnhub.io/api/v1",
    params: { token: apiKey },
    timeout: 10000,
  });
};

const handleMarketError = (res, context, error) => {
  const status = error.response?.status || (error.message.includes("not configured") ? 500 : 502);
  console.error(`Market API error (${context}):`, error.response?.data || error.message);
  return res.status(status).json({
    message: `Failed to fetch ${context}`,
  });
};

const getQuote = async (req, res) => {
  try {
    const { symbol } = req.query;
    if (!symbol) return res.status(400).json({ message: "symbol is required" });
    const clean = symbol.trim().toUpperCase();
    const { value } = await getOrSet(`quote:${clean}`, CACHE_TTL.quote, async () => {
      const { data } = await getFinnhubClient().get("/quote", { params: { symbol: clean } });
      return data;
    });
    return res.status(200).json(value);
  } catch (error) {
    return handleMarketError(res, "quote", error);
  }
};

const getProfile = async (req, res) => {
  try {
    const { symbol } = req.query;
    if (!symbol) return res.status(400).json({ message: "symbol is required" });
    const clean = symbol.trim().toUpperCase();
    const { value } = await getOrSet(`profile:${clean}`, CACHE_TTL.profile, async () => {
      const { data } = await getFinnhubClient().get("/stock/profile2", { params: { symbol: clean } });
      return data;
    });
    return res.status(200).json(value);
  } catch (error) {
    return handleMarketError(res, "company profile", error);
  }
};

const getFinancials = async (req, res) => {
  try {
    const { symbol } = req.query;
    if (!symbol) return res.status(400).json({ message: "symbol is required" });
    const clean = symbol.trim().toUpperCase();
    const { value } = await getOrSet(`financials:${clean}`, CACHE_TTL.financials, async () => {
      const { data } = await getFinnhubClient().get("/stock/metric", {
        params: { symbol: clean, metric: "all" },
      });
      return data;
    });
    return res.status(200).json(value);
  } catch (error) {
    return handleMarketError(res, "financials", error);
  }
};

const getNews = async (req, res) => {
  try {
    const { symbol, from, to } = req.query;
    if (!symbol) return res.status(400).json({ message: "symbol is required" });
    const clean = symbol.trim().toUpperCase();
    const key = `news:${clean}:${from || ""}:${to || ""}`;
    const { value } = await getOrSet(key, CACHE_TTL.news, async () => {
      const { data } = await getFinnhubClient().get("/company-news", {
        params: { symbol: clean, from, to },
      });
      return data;
    });
    return res.status(200).json(value);
  } catch (error) {
    return handleMarketError(res, "company news", error);
  }
};

const getCandles = async (req, res) => {
  try {
    const { symbol, resolution = "D", from, to } = req.query;
    if (!symbol || !from || !to) {
      return res.status(400).json({ message: "symbol, from, and to are required" });
    }
    const clean = symbol.trim().toUpperCase();
    const key = `candles:${clean}:${resolution}:${from}:${to}`;
    const { value } = await getOrSet(key, CACHE_TTL.candles, async () => {
      const { data } = await getFinnhubClient().get("/stock/candle", {
        params: { symbol: clean, resolution, from, to },
      });
      return data;
    });
    return res.status(200).json(value);
  } catch (error) {
    return handleMarketError(res, "candles", error);
  }
};

const getDirectory = async (req, res) => {
  try {
    const { q = "", exchange = "", type = "", limit = 25, offset = 0 } = req.query;
    const directory = await queryStockDirectory({ q, exchange, type, limit, offset });
    return res.status(200).json(directory);
  } catch (error) {
    return handleMarketError(res, "stock directory", error);
  }
};

const refreshDirectory = async (req, res) => {
  try {
    const state = await getDirectoryState(true);
    return res.status(200).json({
      total: state.symbols.length,
      source: state.source,
      updatedAt: state.updatedAt,
    });
  } catch (error) {
    return handleMarketError(res, "stock directory refresh", error);
  }
};

const searchSymbols = async (req, res) => {
  try {
    const rawQuery = typeof req.query.q === "string" ? req.query.q.trim() : "";
    if (!rawQuery) {
      return res.status(200).json({ count: 0, result: [] });
    }

    const cacheKey = `search:${rawQuery.toLowerCase()}`;
    const { value } = await getOrSet(cacheKey, CACHE_TTL.search, async () => {
      let externalResults = [];

      if (process.env.FINNHUB_API_KEY && rawQuery.length >= 2) {
        try {
          const { data } = await getFinnhubClient().get("/search", {
            params: { q: rawQuery },
          });
          externalResults = Array.isArray(data?.result) ? data.result : [];
        } catch (err) {
          // Gracefully degrade to local Fuse.js index when upstream Finnhub search fails
          console.warn("Finnhub search fallback to Fuse.js:", err.message);
        }
      }

      const result = await fuzzySearchSymbols(rawQuery, externalResults, 12);
      return { count: result.length, result };
    });

    return res.status(200).json(value);
  } catch (error) {
    return handleMarketError(res, "symbol search", error);
  }
};

module.exports = {
  getQuote,
  getProfile,
  getFinancials,
  getNews,
  getCandles,
  getDirectory,
  refreshDirectory,
  searchSymbols,
};
