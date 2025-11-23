/**
 * THEME CONTEXT
 * 
 * Demonstrates:
 * - Context API for global state
 * - Custom hook for consuming context
 * - useEffect for side effects (applying theme to DOM)
 * - useLocalStorage custom hook for persistence
 * 
 * Why Context?
 * - Avoids prop drilling (passing props through many levels)
 * - Makes state available to any component in the tree
 * - Cleaner code for global state like themes, auth, etc.
 */

import React, { createContext, useContext, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

// 1. Create Context - This holds the theme state
const ThemeContext = createContext();

/**
 * Theme Provider Component
 * Wraps the app and provides theme state to all children
 */
export function ThemeProvider({ children }) {
  // Use custom hook to persist theme in localStorage
  // Default theme is 'light'
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  /**
   * useEffect Hook - Runs side effects
   * 
   * This effect applies the theme class to the document body
   * whenever the theme changes.
   * 
   * Dependencies: [theme]
   * - Effect runs when theme changes
   * - Cleanup function removes old theme class
   */
  useEffect(() => {
    // Apply theme to body element
    document.body.className = theme;

    // Cleanup function (runs before next effect or unmount)
    return () => {
      document.body.className = '';
    };
  }, [theme]); // Dependency array - effect runs when theme changes

  /**
   * Toggle between light and dark themes
   */
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  // Value object provided to all consumers
  const value = {
    theme,
    toggleTheme
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Custom Hook to use Theme Context
 * 
 * Why custom hooks for context?
 * - Cleaner API: useTheme() instead of useContext(ThemeContext)
 * - Error handling: Can check if used within provider
 * - Encapsulation: Hide implementation details
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  
  // Error handling: Ensure hook is used within provider
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  
  return context;
}
