/**
 * CUSTOM HOOK: useDebounce
 * 
 * Demonstrates:
 * - Debouncing technique
 * - useEffect with cleanup
 * - Performance optimization
 * 
 * Debouncing:
 * - Delays execution until user stops typing
 * - Reduces API calls and expensive operations
 * - Common for search inputs
 * 
 * Example: Search only after user stops typing for 500ms
 */

import { useState, useEffect } from 'react';

/**
 * Hook to debounce a value
 * 
 * @param {any} value - Value to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {any} Debounced value
 */
function useDebounce(value, delay = 500) {
  // State to store debounced value
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    /**
     * Set timeout to update debounced value after delay
     * 
     * If value changes before delay, the cleanup function
     * will clear the timeout and start a new one
     */
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    /**
     * Cleanup function
     * 
     * Runs before next effect or on unmount
     * Clears the timeout if value changes
     * This is the "debouncing" magic!
     */
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // Re-run effect when value or delay changes

  return debouncedValue;
}

export default useDebounce;

/**
 * USAGE EXAMPLE:
 * 
 * function SearchComponent() {
 *   const [searchTerm, setSearchTerm] = useState('');
 *   const debouncedSearchTerm = useDebounce(searchTerm, 500);
 * 
 *   useEffect(() => {
 *     // This only runs 500ms after user stops typing
 *     if (debouncedSearchTerm) {
 *       fetchSearchResults(debouncedSearchTerm);
 *     }
 *   }, [debouncedSearchTerm]);
 * 
 *   return (
 *     <input
 *       value={searchTerm}
 *       onChange={(e) => setSearchTerm(e.target.value)}
 *     />
 *   );
 * }
 */
