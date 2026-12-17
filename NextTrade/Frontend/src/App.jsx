import { lazy, Suspense, useEffect } from "react";
import { createBrowserRouter, Outlet, RouterProvider, useLocation } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import ProtectedRoute from "./Components/ProtectedRoute";
import Layout from "./Components/Layout";
import Login from "./pages/Authentication/Login";
import Signup from "./pages/Authentication/Signup";

import useTheme, { ThemeProvider } from "./Context/ThemeContext";
import { applyRouteSeo } from "./utils/seo";

const InfoPage = lazy(() => import("./pages/InfoPage/InfoPage"));
const Dashboard = lazy(() => import("./pages2/Dashboard"));
const Stocks = lazy(() => import("./pages2/Stocks/Stocks"));
const Portfolio = lazy(() => import("./pages2/Portfolio/Portfolio"));
const Trading = lazy(() => import("./pages2/Trading/Trading"));
const Watchlist = lazy(() => import("./pages2/Watchlist/Watchlist"));
const Profile = lazy(() => import("./pages2/DashboardHeader/Profile/Profile"));

const RouteFallback = (
  <div style={{ padding: "2rem", textAlign: "center", color: "var(--muted-text)" }}>
    Loading...
  </div>
);

function RootLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    applyRouteSeo(pathname);
  }, [pathname]);

  return (
    <Suspense fallback={RouteFallback}>
      <Outlet />
    </Suspense>
  );
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <LandingPage /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },

      // Footer & informational routes
      { path: "/about", element: <InfoPage pageKey="about" /> },
      { path: "/careers", element: <InfoPage pageKey="careers" /> },
      { path: "/contact", element: <InfoPage pageKey="contact" /> },
      { path: "/press", element: <InfoPage pageKey="press" /> },
      { path: "/products/:slug", element: <InfoPage /> },
      { path: "/help", element: <InfoPage pageKey="help" /> },
      { path: "/pricing", element: <InfoPage pageKey="pricing" /> },
      { path: "/api-docs", element: <InfoPage pageKey="api-docs" /> },
      { path: "/market-status", element: <InfoPage pageKey="market-status" /> },
      { path: "/trading-rules", element: <InfoPage pageKey="trading-rules" /> },
      { path: "/privacy", element: <InfoPage pageKey="privacy" /> },
      { path: "/terms", element: <InfoPage pageKey="terms" /> },
      { path: "/compliance", element: <InfoPage pageKey="compliance" /> },
      { path: "/disclaimer", element: <InfoPage pageKey="disclaimer" /> },

      {
        path: "/dashboard",
        element: (
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <Dashboard /> },
          { path: "stocks", element: <Stocks /> },
          { path: "portfolio", element: <Portfolio /> },
          { path: "trading", element: <Trading /> },
          { path: "watchlist", element: <Watchlist /> },
          { path: "profile", element: <Profile /> },
        ],
      },
      { path: "*", element: <InfoPage /> },
    ],
  },
]);

const AppContent = () => {
  const { darkmode } = useTheme();

  return (
    <div className={darkmode ? "dark" : ""}>
      <RouterProvider router={router} />
    </div>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;