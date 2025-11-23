/**
 * TASK REDUCER
 * 
 * Demonstrates:
 * - Reducer pattern for state management
 * - Immutable state updates
 * - Action types and payloads
 * 
 * Reducer Pattern:
 * - Pure function: (state, action) => newState
 * - Never mutate state directly
 * - Always return new state object
 * - Predictable and testable
 * 
 * Similar to Redux reducers
 */

/**
 * Reducer function
 * 
 * @param {Object} state - Current state
 * @param {Object} action - Action object with type and payload
 * @returns {Object} New state
 */
function taskReducer(state, action) {
  // Switch on action type to determine how to update state
  switch (action.type) {
    /**
     * ADD_TASK
     * Adds a new task to the tasks array
     */
    case 'ADD_TASK':
      return {
        ...state, // Spread existing state (immutable update)
        tasks: [
          ...state.tasks, // Keep existing tasks
          {
            ...action.payload, // Add new task
            id: Date.now(), // Generate unique ID
            completed: false,
            createdAt: new Date().toISOString()
          }
        ]
      };

    /**
     * TOGGLE_TASK
     * Toggles the completed status of a task
     */
    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { ...task, completed: !task.completed } // Toggle completed
            : task // Keep other tasks unchanged
        )
      };

    /**
     * DELETE_TASK
     * Removes a task from the array
     */
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      };

    /**
     * UPDATE_TASK
     * Updates specific fields of a task
     */
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? { ...task, ...action.payload.updates } // Merge updates
            : task
        )
      };

    /**
     * SET_FILTER
     * Changes the filter (all, active, completed)
     */
    case 'SET_FILTER':
      return {
        ...state,
        filter: action.payload
      };

    /**
     * SET_SEARCH_QUERY
     * Updates the search query
     */
    case 'SET_SEARCH_QUERY':
      return {
        ...state,
        searchQuery: action.payload
      };

    /**
     * Default case
     * Return current state if action type is unknown
     */
    default:
      return state;
  }
}

export default taskReducer;
