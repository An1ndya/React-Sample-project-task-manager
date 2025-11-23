/**
 * ERROR BOUNDARY COMPONENT
 * 
 * Demonstrates:
 * - Class component (required for error boundaries)
 * - Error handling in React
 * - Lifecycle methods
 * 
 * Error Boundaries:
 * - Catch JavaScript errors in child components
 * - Display fallback UI
 * - Log error information
 * - Prevent entire app from crashing
 * 
 * Note: Must be a class component (hooks don't support this yet)
 */

import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    
    /**
     * State to track if an error occurred
     */
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  /**
   * Static method called when error is thrown
   * Updates state to render fallback UI
   * 
   * @param {Error} error - The error that was thrown
   * @returns {Object} New state
   */
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  /**
   * Lifecycle method called after error is caught
   * Used for logging errors
   * 
   * @param {Error} error - The error that was thrown
   * @param {Object} errorInfo - Component stack trace
   */
  componentDidCatch(error, errorInfo) {
    // Log error to console (in production, send to error tracking service)
    console.error('Error caught by boundary:', error, errorInfo);
    
    this.setState({
      error,
      errorInfo
    });
  }

  /**
   * Reset error state
   */
  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null
    });
  };

  render() {
    if (this.state.hasError) {
      // Fallback UI when error occurs
      return (
        <div className="error-boundary">
          <h1>😕 Oops! Something went wrong</h1>
          <p>The application encountered an error.</p>
          
          {/* Show error details in development */}
          {process.env.NODE_ENV === 'development' && this.state.error && (
            <details style={{ whiteSpace: 'pre-wrap', marginTop: '20px' }}>
              <summary>Error Details</summary>
              <p>{this.state.error.toString()}</p>
              <p>{this.state.errorInfo?.componentStack}</p>
            </details>
          )}
          
          <button onClick={this.handleReset} className="reset-btn">
            Try Again
          </button>
        </div>
      );
    }

    // No error, render children normally
    return this.props.children;
  }
}

export default ErrorBoundary;
