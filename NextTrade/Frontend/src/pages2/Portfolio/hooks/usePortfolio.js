import { useState, useEffect, useCallback } from "react";
import { getPortfolio } from "../services/portfolioService";

export function usePortfolio() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPortfolio = useCallback(async () => {
    try {
      const result = await getPortfolio();
      setError("");
      setData(result);
    } catch (err) {
      setError(err.message || "Failed to load portfolio");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const result = await getPortfolio();
        if (active) {
          setError("");
          setData(result);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Failed to load portfolio");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    load();
    const interval = setInterval(fetchPortfolio, 10000);
    const handleUpdate = () => fetchPortfolio();
    window.addEventListener("portfolio-update", handleUpdate);

    return () => {
      active = false;
      clearInterval(interval);
      window.removeEventListener("portfolio-update", handleUpdate);
    };
  }, [fetchPortfolio]);

  return { data, loading, error };
}