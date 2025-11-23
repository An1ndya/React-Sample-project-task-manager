/**
 * TASK CONTEXT
 * 
 * Demonstrates:
 * - useReducer for complex state management
 * - Context API for global state
 * - useMemo for performance optimization
 * - Custom hook pattern
 * 
 * Why useReducer?
 * - Better for complex state logic
 * - Predictable state updates
 * - Easier to test
 * - Similar to Redux pattern
 */

import React, { createContext, useContext, useReducer, useMemo } from 'react';
import taskReducer from '../reducers/taskReducer';
import useLocalStorage from '../hooks/useLocalStorage';

const TaskContext = createContext();

/**
 * Initial state loaded from localStorage or default
 */
const getInitialState = () => {
  const saved = localStorage.getItem('tasks');
  return saved ? JSON.parse(saved) : {
    tasks: [
      {
        id: 1,
        title: 'Learn useState Hook',
        description: 'Understand how to manage component state',
        completed: true,
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        title: 'Master useEffect Hook',
        description: 'Learn side effects and lifecycle methods',
        completed: false,
        createdAt: new Date().toISOString()
      },
      {
        id: 3,
        title: 'Explore Context API',
        description: 'Understand global state management',
        completed: false,
        createdAt: new Date().toISOString()
      }
    ],
    filter: 'all', // 'all', 'active', 'completed'
    searchQuery: ''
  };
};

export function TaskProvider({ children }) {
  /**
   * useReducer Hook
   * 
   * Similar to useState but for complex state logic
   * 
   * Parameters:
   * - reducer: Function that determines how state updates
   * - initialState: Starting state
   * 
   * Returns:
   * - state: Current state
   * - dispatch: Function to trigger state updates
   */
  const [state, dispatch] = useReducer(taskReducer, getInitialState());

  /**
   * useEffect to persist tasks to localStorage
   * Runs whenever state.tasks changes
   */
  React.useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(state));
  }, [state]);

  /**
   * useMemo Hook - Performance Optimization
   * 
   * Memoizes the filtered tasks so they're only recalculated
   * when dependencies change (tasks, filter, searchQuery)
   * 
   * Why useMemo?
   * - Expensive calculations
   * - Prevent unnecessary re-renders
   * - Optimize performance
   */
  const filteredTasks = useMemo(() => {
    let result = state.tasks;

    // Filter by completion status
    if (state.filter === 'active') {
      result = result.filter(task => !task.completed);
    } else if (state.filter === 'completed') {
      result = result.filter(task => task.completed);
    }

    // Filter by search query
    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase();
      result = result.filter(task =>
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query)
      );
    }

    return result;
  }, [state.tasks, state.filter, state.searchQuery]);

  /**
   * Action creators - Functions that dispatch actions
   * These make the API cleaner and easier to use
   */
  const addTask = (task) => {
    dispatch({ type: 'ADD_TASK', payload: task });
  };

  const toggleTask = (id) => {
    dispatch({ type: 'TOGGLE_TASK', payload: id });
  };

  const deleteTask = (id) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  };

  const updateTask = (id, updates) => {
    dispatch({ type: 'UPDATE_TASK', payload: { id, updates } });
  };

  const setFilter = (filter) => {
    dispatch({ type: 'SET_FILTER', payload: filter });
  };

  const setSearchQuery = (query) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
  };

  /**
   * useMemo for the context value
   * 
   * Prevents unnecessary re-renders of consumers
   * Only creates new object when dependencies change
   */
  const value = useMemo(() => ({
    tasks: state.tasks,
    filteredTasks,
    filter: state.filter,
    searchQuery: state.searchQuery,
    addTask,
    toggleTask,
    deleteTask,
    updateTask,
    setFilter,
    setSearchQuery
  }), [state, filteredTasks]);

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}

/**
 * Custom hook to consume Task Context
 */
export function useTasks() {
  const context = useContext(TaskContext);
  
  if (!context) {
    throw new Error('useTasks must be used within TaskProvider');
  }
  
  return context;
}
