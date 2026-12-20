import { createContext, useContext, useEffect, useState } from 'react';
import PropTypes from 'prop-types';

const PortfolioContext = createContext();

const THEME_STORAGE_KEY = 'theme';
const LIGHT_SCHEME_QUERY = '(prefers-color-scheme: light)';

// index.html sets data-theme before React loads; start from that so the first render matches the page.
const readInitialTheme = () => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

const hasSavedTheme = () => {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) !== null;
  } catch {
    return false;
  }
};

export const PortfolioProvider = ({ children }) => {
  const [activeLens, setActiveLens] = useState('recruiter');
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [isLargeFont, setIsLargeFont] = useState(false);
  const [theme, setTheme] = useState(readInitialTheme);

  // Update the page attribute synchronously: children (such as the hero canvas) read the
  // CSS colour tokens in their own effects, which run before any effect here would.
  const applyTheme = (next) => {
    document.documentElement.dataset.theme = next;
    setTheme(next);
  };

  const [isConsoleOpen, setIsConsoleOpen] = useState(false);

  // Until the visitor picks a theme themselves, follow their device setting as it changes.
  useEffect(() => {
    if (hasSavedTheme()) return undefined;
    const query = window.matchMedia(LIGHT_SCHEME_QUERY);
    const followDevice = () => {
      if (!hasSavedTheme()) applyTheme(query.matches ? 'light' : 'dark');
    };
    query.addEventListener('change', followDevice);
    return () => query.removeEventListener('change', followDevice);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode); the choice still applies for this visit.
    }
    applyTheme(next);
  };

  const toggleHighContrast = () => setIsHighContrast(prev => !prev);
  const toggleLargeFont = () => setIsLargeFont(prev => !prev);
  const toggleConsole = () => setIsConsoleOpen(prev => !prev);

  return (
    <PortfolioContext.Provider value={{
      activeLens, setActiveLens,
      isHighContrast, toggleHighContrast,
      isLargeFont, toggleLargeFont,
      theme, toggleTheme,
      isConsoleOpen, setIsConsoleOpen, toggleConsole
    }}>
      {children}
    </PortfolioContext.Provider>
  );
};

PortfolioProvider.propTypes = {
  children: PropTypes.node,
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
