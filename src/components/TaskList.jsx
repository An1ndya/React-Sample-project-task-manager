/**
 * TASK LIST COMPONENT
 * 
 * Demonstrates:
 * - Using context with custom hooks
 * - Conditional rendering
 * - List rendering with keys
 * - React.memo for performance
 */

import React from 'react';
import { useTasks } from '../context/TaskContext';
import TaskItem from './TaskItem';

function TaskList() {
  // Get filtered tasks from context
  const { filteredTasks } = useTasks();

  /**
   * Conditional Rendering
   * Show different UI based on state
   */
  if (filteredTasks.length === 0) {
    return (
      <div className="empty-state">
        <p>📝 No tasks found. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {/**
       * List Rendering
       * 
       * Key prop is crucial for React's reconciliation
       * - Helps React identify which items changed
       * - Should be stable and unique
       * - Never use index as key if list can reorder
       */}
      {filteredTasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}

/**
 * React.memo - Performance Optimization
 * 
 * Memoizes component to prevent unnecessary re-renders
 * Only re-renders if props change
 * 
 * Use when:
 * - Component renders often with same props
 * - Rendering is expensive
 * - Parent re-renders frequently
 */
export default React.memo(TaskList);
