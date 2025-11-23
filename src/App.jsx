/**
 * MAIN APP COMPONENT
 * 
 * This component demonstrates:
 * - Context Providers (wrapping the app with global state)
 * - Component composition
 * - Separation of concerns
 * 
 * Advanced Concepts:
 * - Provider pattern: Wrapping components to share state
 * - Component tree structure
 * - Error boundaries for error handling
 */

import React from 'react';
import { TaskProvider } from './context/TaskContext';
import { ThemeProvider } from './context/ThemeContext';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import ThemeToggle from './components/ThemeToggle';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    // Error Boundary catches errors in child components
    <ErrorBoundary>
      {/* Theme Provider makes theme available to all children */}
      <ThemeProvider>
        {/* Task Provider makes task state available to all children */}
        <TaskProvider>
          <div className="app">
            <header className="app-header">
              <h1>🚀 Advanced React Task Manager</h1>
              <p className="subtitle">
                Learn React hooks, context, performance optimization, and more!
              </p>
              {/* Theme toggle button in header */}
              <ThemeToggle />
            </header>

            <main className="app-main">
              {/* Form to add new tasks */}
              <TaskForm />
              
              {/* Filter controls */}
              <FilterBar />
              
              {/* List of tasks */}
              <TaskList />
            </main>

            <footer className="app-footer">
              <p>
                💡 Check the code comments to learn about React concepts!
              </p>
            </footer>
          </div>
        </TaskProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
