import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./pages/Home";
import PageNotFound from "./pages/pageNotFound/PageNotFound";
import { PortfolioProvider, usePortfolio } from "./context/PortfolioContext";
import { ConnectivityProvider, useConnectivity } from "./context/ConnectivityContext";
const SystemConsole = lazy(() =>
  import("./components/SystemConsole").then((module) => ({ default: module.SystemConsole }))
);
const CaseStudyPage = lazy(() => import("./pages/caseStudy/CaseStudyPage"));

const AppContent = () => {
  const { isHighContrast, isLargeFont } = usePortfolio();
  const { isOffline } = useConnectivity();
  
  return (
    <div className={`
      ${isHighContrast ? 'high-contrast' : ''} 
      ${isLargeFont ? 'large-font' : ''} 
      ${isOffline ? 'crt-flicker' : ''}
      min-h-screen bg-slate-900 overflow-x-hidden
    `}>
      {isOffline && <div className="slow-scanline" />}
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ToastContainer position="top-center" />
        {/* Inside the router so console commands can open case study pages. */}
        <Suspense fallback={null}>
          <SystemConsole />
        </Suspense>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/work/:slug"
            element={
              <Suspense fallback={<div className="min-h-screen bg-paper" />}>
                <CaseStudyPage />
              </Suspense>
            }
          />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

const App = () => {
  return (
    <PortfolioProvider>
      <ConnectivityProvider>
        <AppContent />
      </ConnectivityProvider>
    </PortfolioProvider>
  );
};

export default App;
