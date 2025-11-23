/**
 * TASK FORM COMPONENT
 * 
 * Demonstrates:
 * - Controlled components
 * - Form handling
 * - useState for local state
 * - Form validation
 */

import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';

function TaskForm() {
  const { addTask } = useTasks();

  /**
   * Local state for form inputs
   * 
   * Controlled Components:
   * - React state is the "single source of truth"
   * - Input value is controlled by state
   * - onChange updates state
   */
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  /**
   * Form submission handler
   * 
   * @param {Event} e - Form submit event
   */
  const handleSubmit = (e) => {
    // Prevent default form submission (page reload)
    e.preventDefault();

    // Validation
    if (!title.trim()) {
      alert('Please enter a task title');
      return;
    }

    // Add task via context
    addTask({
      title: title.trim(),
      description: description.trim()
    });

    // Reset form
    setTitle('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <h2>➕ Add New Task</h2>
      
      <div className="form-group">
        <label htmlFor="title">Task Title *</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title..."
          className="form-input"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter task description..."
          className="form-textarea"
          rows="3"
        />
      </div>

      <button type="submit" className="submit-btn">
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
