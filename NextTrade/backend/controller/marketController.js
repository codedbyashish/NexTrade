const axios = require("axios");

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
    const { data } = await getFinnhubClient().get("/quote", { params: { symbol } });
    return res.status(200).json(data);
  } catch (error) {
    return handleMarketError(res, "quote", error);
  }
};

const getProfile = async (req, res) => {
  try {
    const { symbol } = req.query;
    if (!symbol) return res.status(400).json({ message: "symbol is required" });
    const { data } = await getFinnhubClient().get("/stock/profile2", { params: { symbol } });
    return res.status(200).json(data);
  } catch (error) {
    return handleMarketError(res, "company profile", error);
  }
};

const getFinancials = async (req, res) => {
  try {
    const { symbol } = req.query;
    if (!symbol) return res.status(400).json({ message: "symbol is required" });
    const { data } = await getFinnhubClient().get("/stock/metric", {
      params: { symbol, metric: "all" },
    });
    return res.status(200).json(data);
  } catch (error) {
    return handleMarketError(res, "financials", error);
  }
};

const getNews = async (req, res) => {
  try {
    const { symbol, from, to } = req.query;
    if (!symbol) return res.status(400).json({ message: "symbol is required" });
    const { data } = await getFinnhubClient().get("/company-news", {
      params: { symbol, from, to },
    });
    return res.status(200).json(data);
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
    const { data } = await getFinnhubClient().get("/stock/candle", {
      params: { symbol, resolution, from, to },
    });
    return res.status(200).json(data);
  } catch (error) {
    return handleMarketError(res, "candles", error);
  }
};

const searchSymbols = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(200).json({ result: [] });
    const { data } = await getFinnhubClient().get("/search", { params: { q } });
    return res.status(200).json(data);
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
  searchSymbols,
};
