/**
 * THEME TOGGLE COMPONENT
 * 
 * Demonstrates:
 * - Using context with custom hook
 * - Simple event handling
 * - Conditional rendering
 */

import React from 'react';
import { useTheme } from '../context/ThemeContext';

function ThemeToggle() {
  // Get theme state and toggle function from context
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
    </button>
  );
}

export default ThemeToggle;
