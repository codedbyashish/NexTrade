import { useEffect, useState } from "react";
import style from "./landingPage.module.css";
import Header from "../Components/Header";
import Trusted from "./Trusted";
import InvestmentCards from "./Cards";
import Sip from "./Sip";
import Footer from "../Components/Footer";
import { Link } from "react-router-dom";

const LandingPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    Boolean(localStorage.getItem("token"))
  );

  useEffect(() => {
    const syncAuth = () => setIsAuthenticated(Boolean(localStorage.getItem("token")));
    window.addEventListener("auth-change", syncAuth);
    window.addEventListener("storage", syncAuth);
    return () => {
      window.removeEventListener("auth-change", syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  return (
    <>
      <Header />
      <main>
        <div className={style.hero}>
          <div className={style.heroInner}>
            <div className={style.leftContent}>
              <div className={style.inv}>
                <li className={style.dot}></li>
                <p>#1 RATED INVESTMENT APP</p>
              </div>

              <div className={style.mainContent}>
                <h1>
                  NexTrade{" "}
                  <span>
                    your <br /> wealth
                  </span>
                </h1>
              </div>

          <div className={style.smallpara}>
            <p>
              India's fastest growing investing platform. Stocks, Mutual Funds,
              F&O — all in one powerful terminal.
            </p>
          </div>

          <div className={style.btnRow}>
            <Link className={style.link} to={isAuthenticated ? "/dashboard" : "/login"}>
              <button className={style.btnPrimary}>
                {isAuthenticated ? "Go to Dashboard" : "Get started"}
              </button>
            </Link>
            <Link className={style.link} to="/products/stocks">
              <button className={style.btnSecondary}>▶ Explore Terminal</button>
            </Link>
          </div>
        </div>

        <div className={style.page}>
          <div className={style.ticker}>
            <span className={style.dots}>
              <span className={style.red}></span>
              <span className={style.yellow}></span>
              <span className={style.green}></span>
            </span>
            <p>MARKET OPEN • NIFTY 50: 22,453.80 (+0.45%)</p>
          </div>

          <hr className={style.divider} />

          <div className={style.banner}></div>

          <div className={style.cardRow}>
            <div className={style.cardLeft}>
              <div className={style.cardImageArea}></div>
            </div>
            <div className={style.cardRight}></div>
          </div>

          <div className={style.cardWide}>
            <span className={style.chartIcon}>📈</span>
          </div>
        </div>
      </div>
    </div>
    <Trusted/>
    <InvestmentCards/>
    <Sip/>
      </main>
    <Footer/>
     </>
  );
};

export default LandingPage;