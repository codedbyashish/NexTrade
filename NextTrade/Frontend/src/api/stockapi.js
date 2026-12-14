import axios from "axios";
import { API_BASE_URL } from "../config/api";

const CLIENT_FINNHUB_KEY = import.meta.env.VITE_FINNHUB_API_KEY;

const marketClient = CLIENT_FINNHUB_KEY
  ? axios.create({
      baseURL: "https://finnhub.io/api/v1",
      params: { token: CLIENT_FINNHUB_KEY },
    })
  : axios.create({
      baseURL: `${API_BASE_URL}/api/market`,
    });

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const getstocksprice = async (symbol) => {
  try {
    const response = await marketClient.get("/quote", {
      params: { symbol },
    });

    return response.data;
  } catch (error) {
    console.error(
      `Failed to fetch stock price for ${symbol}:`,
      error.message
    );
    return null;
  }
};

export const getCompanyProfile = async (symbol) => {
  try {
    const endpoint = CLIENT_FINNHUB_KEY ? "/stock/profile2" : "/profile";
    const response = await marketClient.get(endpoint, {
      params: { symbol },
    });

    return response.data;
  } catch (error) {
    console.error(
      `Failed to fetch company profile for ${symbol}:`,
      error.message
    );
    return null;
  }
};

export const getBasicFinancials = async (symbol) => {
  try {
    const endpoint = CLIENT_FINNHUB_KEY ? "/stock/metric" : "/financials";
    const response = await marketClient.get(endpoint, {
      params: CLIENT_FINNHUB_KEY ? { symbol, metric: "all" } : { symbol },
    });

    return response.data;
  } catch (error) {
    console.error(
      `Failed to fetch financials for ${symbol}:`,
      error.message
    );
    return null;
  }
};

export const getCompanyNews = async (symbol, from, to) => {
  try {
    const endpoint = CLIENT_FINNHUB_KEY ? "/company-news" : "/news";
    const response = await marketClient.get(endpoint, {
      params: { symbol, from, to },
    });

    return response.data;
  } catch (error) {
    console.error(`Failed to fetch news for ${symbol}:`, error.message);
    return [];
  }
};

export const getCandles = async (symbol, days = 14) => {
  try {
    const to = Math.floor(Date.now() / 1000);
    const from = to - days * 24 * 60 * 60;
    const endpoint = CLIENT_FINNHUB_KEY ? "/stock/candle" : "/candles";

    const response = await marketClient.get(endpoint, {
      params: {
        symbol,
        resolution: "D",
        from,
        to,
      },
    });

    if (response.data.s !== "ok") return null;

    return response.data;
  } catch (error) {
    console.error(`Failed to fetch candles for ${symbol}:`, error.message);
    return null;
  }
};

export const searchSymbols = async (query) => {
  try {
    const response = await marketClient.get("/search", {
      params: { q: query },
    });

    return response.data.result || [];
  } catch (error) {
    console.error("Error searching symbols:", error.message);
    return [];
  }
};

export const getMultipleStocksData = async (
  symbols,
  delayMs = 150
) => {
  const results = [];

  for (let i = 0; i < symbols.length; i++) {
    const symbol = symbols[i];

    const [quote, profile] = await Promise.all([
      getstocksprice(symbol),
      getCompanyProfile(symbol),
    ]);

    results.push({ symbol, quote, profile });

    if (i < symbols.length - 1) {
      await delay(delayMs);
    }
  }

  return results;
};