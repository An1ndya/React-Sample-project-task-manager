/**
 * CUSTOM HOOK: useFetch
 * 
 * Demonstrates:
 * - Data fetching pattern
 * - Loading and error states
 * - useEffect with async operations
 * - Cleanup and abort controllers
 */

import { useState, useEffect } from 'react';

function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // AbortController to cancel fetch on unmount
    const abortController = new AbortController();
    
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(url, {
          ...options,
          signal: abortController.signal
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        setData(result);
        setError(null);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Cleanup: abort fetch if component unmounts
    return () => abortController.abort();
  }, [url]);

  return { data, loading, error };
}

export default useFetch;
