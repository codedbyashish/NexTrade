import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { getStockDirectory, searchSymbols } from "../../../../api/stockapi";
import styles from "./SymbolSearch.module.css";

const FALLBACK_DIRECTORY = [
  { label: "META", value: "NASDAQ:META", description: "Meta Platforms, Inc." },
  { label: "AAPL", value: "NASDAQ:AAPL", description: "Apple Inc." },
  { label: "TSLA", value: "NASDAQ:TSLA", description: "Tesla, Inc." },
  { label: "RELIANCE", value: "NSE:RELIANCE", description: "Reliance Industries Limited" },
  { label: "TCS", value: "NSE:TCS", description: "Tata Consultancy Services Limited" },
];

function mapDirectoryItems(items = []) {
  return items.map((item) => {
    const sym = item.symbol || "";
    const value = item.displaySymbol?.includes(":")
      ? item.displaySymbol
      : sym.includes(":")
      ? sym
      : `NASDAQ:${sym}`;
    return {
      label: sym,
      value,
      description: item.description || "",
    };
  });
}

function SymbolSearch({ onSelect }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [directorySymbols, setDirectorySymbols] = useState(FALLBACK_DIRECTORY);
  const [remoteResults, setRemoteResults] = useState([]);
  const debounceRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    let active = true;
    getStockDirectory({ limit: 8 }).then((data) => {
      if (active && Array.isArray(data?.result) && data.result.length > 0) {
        setDirectorySymbols(mapDirectoryItems(data.result));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    clearTimeout(debounceRef.current);
    const trimmed = query.trim();

    if (!trimmed) {
      return;
    }

    let active = true;
    debounceRef.current = setTimeout(async () => {
      const results = await searchSymbols(trimmed);
      if (active) {
        setRemoteResults(mapDirectoryItems(results.slice(0, 8)));
      }
    }, 250);

    return () => {
      active = false;
      clearTimeout(debounceRef.current);
    };
  }, [query]);

  const localFallback = directorySymbols.filter(
    (s) =>
      s.label.toLowerCase().includes(query.toLowerCase()) ||
      s.description.toLowerCase().includes(query.toLowerCase())
  );

  const options =
    query.trim() && remoteResults.length > 0 ? remoteResults : localFallback;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    // raw exchange-prefixed input bhi allow, e.g. "NSE:INFY"
    const value = query.includes(":")
      ? query.toUpperCase()
      : options[0]?.value || `NASDAQ:${query.toUpperCase()}`;
    onSelect(value);
    setQuery("");
    setRemoteResults([]);
    setOpen(false);
  };

  return (
    <search className={styles.wrapper} ref={wrapperRef}>
      <form onSubmit={handleSubmit} className={styles.form} role="search">
        <div className={styles.inputBox}>
          <input
            type="search"
            name="symbol"
            enterKeyHint="search"
            spellCheck={false}
            aria-label="Search stocks by symbol or company name"
            className={styles.input}
            placeholder="Search symbol or company (e.g. Apple, META, NSE:RELIANCE)"
            value={query}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              const val = e.target.value;
              setQuery(val);
              setOpen(true);
              if (!val.trim()) setRemoteResults([]);
            }}
          />
          <button
            type="submit"
            className={styles.searchBtn}
            aria-label="Search stocks"
          >
            <Search size={18} aria-hidden="true" />
          </button>
        </div>
      </form>

      {open && options.length > 0 && (
        <div className={styles.dropdown}>
          {options.map((s) => (
            <button
              key={s.value}
              type="button"
              className={styles.option}
              onClick={() => {
                onSelect(s.value);
                setQuery("");
                setRemoteResults([]);
                setOpen(false);
              }}
            >
              <span>{s.label}</span>
              {s.description && (
                <span style={{ opacity: 0.7, fontSize: "0.8em", marginLeft: 8 }}>
                  {s.description}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </search>
  );
}

export default SymbolSearch;