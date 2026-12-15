const express = require("express");
const router = express.Router();

const {
  getQuote,
  getProfile,
  getFinancials,
  getNews,
  getCandles,
  getDirectory,
  refreshDirectory,
  searchSymbols,
} = require("../controller/marketController");

router.get("/quote", getQuote);
router.get("/profile", getProfile);
router.get("/financials", getFinancials);
router.get("/news", getNews);
router.get("/candles", getCandles);
router.get("/directory", getDirectory);
router.post("/directory/refresh", refreshDirectory);
router.get("/search", searchSymbols);

module.exports = router;
