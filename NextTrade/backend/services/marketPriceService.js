const axios = require("axios");
const { getOrSet } = require("./cacheService");

const PRICE_CACHE_TTL_SECONDS = 15;

// Finnhub client
const getFinnhubClient = () =>
  axios.create({
    baseURL: "https://finnhub.io/api/v1",
    params: {
      token: process.env.FINNHUB_API_KEY,
    },
    timeout: 10000,
  });

/**
 * CLEAN SYMBOL FUNCTION
 * Handles: NASDAQ:AAPL, NSE:TCS → AAPL, TCS
 */
const cleanSymbol = (symbol) => {
  if (!symbol) return null;

  return symbol
    .toUpperCase()
    .replace("NASDAQ:", "")
    .replace("NSE:", "")
    .trim();
};

/**
 * GET LIVE STOCK PRICE (cached for 15s via node-cache)
 */
const getMarketPrice = async (symbol) => {
  try {
    const clean = cleanSymbol(symbol);

    if (!clean) {
      return null;
    }

    const { value } = await getOrSet(
      `price:${clean}`,
      PRICE_CACHE_TTL_SECONDS,
      async () => {
        const response = await getFinnhubClient().get("/quote", {
          params: { symbol: clean },
        });

        const data = response.data;
        if (!data || typeof data.c !== "number" || data.c <= 0) {
          return null;
        }

        return data.c;
      }
    );

    return value;
  } catch (error) {
    console.error(
      `❌ Price fetch failed for ${symbol}:`,
      error.response?.data || error.message
    );
    return null;
  }
};

module.exports = getMarketPrice;