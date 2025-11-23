/**
 * FILTER BAR COMPONENT
 * 
 * Demonstrates:
 * - Multiple state updates
 * - useDebounce custom hook
 * - Controlled inputs
 * - Button groups
 */

import React from 'react';
import { useTasks } from '../context/TaskContext';
import useDebounce from '../hooks/useDebounce';

function FilterBar() {
  const { filter, setFilter, searchQuery, setSearchQuery, tasks } = useTasks();

  /**
   * Local state for search input
   * We use local state + debounce to avoid updating context on every keystroke
   */
  const [localSearch, setLocalSearch] = React.useState(searchQuery);

  /**
   * Debounce the search query
   * Only update context after user stops typing for 300ms
   */
  const debouncedSearch = useDebounce(localSearch, 300);

  /**
   * Update context when debounced value changes
   */
  React.useEffect(() => {
    setSearchQuery(debouncedSearch);
  }, [debouncedSearch, setSearchQuery]);

  /**
   * Calculate task counts for each filter
   */
  const counts = {
    all: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length
  };

  return (
    <div className="filter-bar">
      {/* Search input */}
      <div className="search-box">
        <input
          type="text"
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          placeholder="🔍 Search tasks..."
          className="search-input"
        />
      </div>

      {/* Filter buttons */}
      <div className="filter-buttons">
        <button
          onClick={() => setFilter('all')}
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
        >
          All ({counts.all})
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
        >
          Active ({counts.active})
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
        >
          Completed ({counts.completed})
        </button>
      </div>
    </div>
  );
}

export default FilterBar;
