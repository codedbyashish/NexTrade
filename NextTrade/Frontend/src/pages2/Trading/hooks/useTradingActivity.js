import { useState, useEffect, useCallback } from "react";
import { getTradingActivity } from "../services/tradingActivityService";

export function useTradingActivity() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = useCallback(async () => {
    try {
      const result = await getTradingActivity();
      setError("");
      setData(result);
    } catch (err) {
      setError(err.message || "Failed to load trading activity");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const result = await getTradingActivity();
        if (active) {
          setError("");
          setData(result);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Failed to load trading activity");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    load();
    const interval = setInterval(fetchData, 10000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}