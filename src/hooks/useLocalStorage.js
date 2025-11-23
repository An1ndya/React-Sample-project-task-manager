/**
 * CUSTOM HOOK: useLocalStorage
 * 
 * Demonstrates:
 * - Creating custom hooks
 * - Reusable logic
 * - useState and useEffect combination
 * - Error handling
 * 
 * Custom Hooks:
 * - Start with "use" prefix
 * - Can use other hooks inside
 * - Reusable across components
 * - Encapsulate complex logic
 * 
 * This hook syncs state with localStorage
 */

import { useState, useEffect } from 'react';

/**
 * Hook to persist state in localStorage
 * 
 * @param {string} key - localStorage key
 * @param {any} initialValue - Default value if nothing in localStorage
 * @returns {Array} [value, setValue] - Like useState
 */
function useLocalStorage(key, initialValue) {
  /**
   * useState with lazy initialization
   * 
   * Passing a function to useState ensures it only runs once
   * Good for expensive operations like reading localStorage
   */
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // Get from localStorage
      const item = window.localStorage.getItem(key);
      
      // Parse stored json or return initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // If error, return initialValue
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  /**
   * useEffect to update localStorage when state changes
   * 
   * This creates a two-way sync:
   * - State changes → localStorage updates
   * - localStorage changes → state updates (via storage event)
   */
  useEffect(() => {
    try {
      // Save to localStorage
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  /**
   * Listen for changes in other tabs/windows
   * 
   * The storage event fires when localStorage changes in another tab
   * This keeps multiple tabs in sync
   */
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key && e.newValue) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch (error) {
          console.error('Error parsing storage event:', error);
        }
      }
    };

    // Add event listener
    window.addEventListener('storage', handleStorageChange);

    // Cleanup function - remove listener on unmount
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [key]);

  // Return value and setter, just like useState
  return [storedValue, setStoredValue];
}

export default useLocalStorage;
