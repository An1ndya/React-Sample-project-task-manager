/**
 * CUSTOM HOOK: useToggle
 * 
 * Demonstrates:
 * - Simple custom hook
 * - useCallback for function memoization
 * - Cleaner API for boolean state
 * 
 * Why useToggle?
 * - Common pattern for boolean state
 * - Cleaner than useState for toggles
 * - Reusable across components
 */

import { useState, useCallback } from 'react';

/**
 * Hook to manage boolean state with toggle function
 * 
 * @param {boolean} initialValue - Initial boolean value
 * @returns {Array} [value, toggle, setValue]
 */
function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  /**
   * useCallback Hook
   * 
   * Memoizes the toggle function so it doesn't change on re-renders
   * Useful when passing callbacks to child components
   * 
   * Without useCallback:
   * - New function created on every render
   * - Child components re-render unnecessarily
   * 
   * With useCallback:
   * - Same function reference maintained
   * - Child components don't re-render
   */
  const toggle = useCallback(() => {
    setValue(v => !v);
  }, []); // Empty dependency array - function never changes

  return [value, toggle, setValue];
}

export default useToggle;

/**
 * USAGE EXAMPLE:
 * 
 * function Modal() {
 *   const [isOpen, toggleOpen, setIsOpen] = useToggle(false);
 * 
 *   return (
 *     <>
 *       <button onClick={toggleOpen}>Toggle Modal</button>
 *       <button onClick={() => setIsOpen(true)}>Open Modal</button>
 *       {isOpen && <div>Modal Content</div>}
 *     </>
 *   );
 * }
 */
