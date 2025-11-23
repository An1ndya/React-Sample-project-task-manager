/**
 * TASK ITEM COMPONENT
 * 
 * Demonstrates:
 * - useCallback for function memoization
 * - Event handling
 * - Conditional CSS classes
 * - Component props
 */

import React, { useCallback } from 'react';
import { useTasks } from '../context/TaskContext';

function TaskItem({ task }) {
  const { toggleTask, deleteTask } = useTasks();

  /**
   * useCallback Hook
   * 
   * Memoizes callback functions to prevent re-creation
   * Important when passing callbacks to child components
   * 
   * Dependencies: [task.id, toggleTask]
   * - Function recreated only if these change
   */
  const handleToggle = useCallback(() => {
    toggleTask(task.id);
  }, [task.id, toggleTask]);

  const handleDelete = useCallback(() => {
    deleteTask(task.id);
  }, [task.id, deleteTask]);

  /**
   * Conditional CSS classes
   * Apply different styles based on state
   */
  const taskClass = `task-item ${task.completed ? 'completed' : ''}`;

  return (
    <div className={taskClass}>
      <div className="task-content">
        {/* Checkbox for toggling completion */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggle}
          className="task-checkbox"
        />
        
        <div className="task-details">
          <h3 className="task-title">{task.title}</h3>
          <p className="task-description">{task.description}</p>
          <span className="task-date">
            Created: {new Date(task.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      {/* Delete button */}
      <button
        onClick={handleDelete}
        className="delete-btn"
        aria-label="Delete task"
      >
        🗑️
      </button>
    </div>
  );
}

/**
 * React.memo with custom comparison
 * 
 * Only re-render if task prop actually changed
 * Compares task.id and task.completed
 */
export default React.memo(TaskItem, (prevProps, nextProps) => {
  return (
    prevProps.task.id === nextProps.task.id &&
    prevProps.task.completed === nextProps.task.completed &&
    prevProps.task.title === nextProps.task.title &&
    prevProps.task.description === nextProps.task.description
  );
});
