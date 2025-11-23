# 💪 Practice Exercises

Complete these exercises to master React concepts!

## 🟢 Beginner Exercises

### Exercise 1: Add Task Counter
**Goal:** Display total number of tasks

**Steps:**
1. Open `src/App.jsx`
2. Get `tasks` from `useTasks()` hook
3. Display `tasks.length` in the header

**Hint:**
```javascript
const { tasks } = useTasks();
<p>Total Tasks: {tasks.length}</p>
```

---

### Exercise 2: Add Clear Completed Button
**Goal:** Remove all completed tasks at once

**Steps:**
1. Add action to `src/reducers/taskReducer.js`:
```javascript
case 'CLEAR_COMPLETED':
  return {
    ...state,
    tasks: state.tasks.filter(task => !task.completed)
  };
```

2. Add action creator in `src/context/TaskContext.jsx`
3. Add button in `src/components/FilterBar.jsx`

---

### Exercise 3: Add Task Edit Mode
**Goal:** Allow editing task title inline

**Steps:**
1. Add local state in `TaskItem.jsx` for edit mode
2. Show input when in edit mode
3. Update task on blur or Enter key
4. Use `updateTask` from context

**Hint:**
```javascript
const [isEditing, setIsEditing] = useState(false);
const [editTitle, setEditTitle] = useState(task.title);
```

---

## 🟡 Intermediate Exercises

### Exercise 4: Add Priority System
**Goal:** Add priority levels (Low, Medium, High)

**Steps:**
1. Update initial state in `TaskContext.jsx`:
```javascript
{
  id: 1,
  title: 'Task',
  priority: 'medium', // Add this
  // ...
}
```

2. Add priority select in `TaskForm.jsx`
3. Display priority badge in `TaskItem.jsx`
4. Add priority filter in `FilterBar.jsx`
5. Update reducer to handle priority

**Bonus:** Color-code priorities (red=high, yellow=medium, green=low)

---

### Exercise 5: Add Due Dates
**Goal:** Add due date to tasks and show overdue tasks

**Steps:**
1. Add `dueDate` field to task state
2. Add date input in `TaskForm.jsx`
3. Display due date in `TaskItem.jsx`
4. Highlight overdue tasks (past due date)
5. Add "Overdue" filter option

**Hint for overdue check:**
```javascript
const isOverdue = !task.completed && 
  new Date(task.dueDate) < new Date();
```

---

### Exercise 6: Add Task Categories
**Goal:** Organize tasks by categories

**Steps:**
1. Create categories array in state
2. Add category select in `TaskForm.jsx`
3. Display category badge in `TaskItem.jsx`
4. Add category filter dropdown
5. Allow creating new categories

**Bonus:** Add category colors

---

### Exercise 7: Add Sort Functionality
**Goal:** Sort tasks by different criteria

**Steps:**
1. Add sort state to `TaskContext.jsx`
2. Create sort dropdown in `FilterBar.jsx`
3. Update `filteredTasks` useMemo to include sorting:
```javascript
const sortedTasks = useMemo(() => {
  const sorted = [...filteredTasks];
  switch (sortBy) {
    case 'date':
      return sorted.sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
      );
    case 'title':
      return sorted.sort((a, b) => 
        a.title.localeCompare(b.title)
      );
    // Add more sort options
  }
}, [filteredTasks, sortBy]);
```

---

## 🔴 Advanced Exercises

### Exercise 8: Add Undo/Redo
**Goal:** Implement undo/redo for all actions

**Steps:**
1. Create history array in state:
```javascript
{
  past: [],
  present: currentState,
  future: []
}
```

2. Wrap reducer to track history
3. Add undo/redo actions
4. Add keyboard shortcuts (Ctrl+Z, Ctrl+Y)
5. Add undo/redo buttons

**Hint:** Look up "time travel" pattern

---

### Exercise 9: Add Drag and Drop
**Goal:** Reorder tasks by dragging

**Options:**
- Use HTML5 Drag and Drop API
- Use library like `react-beautiful-dnd`
- Use `@dnd-kit/core`

**Steps:**
1. Make TaskItem draggable
2. Handle drop events
3. Update task order in state
4. Persist order to localStorage

---

### Exercise 10: Add Subtasks
**Goal:** Allow tasks to have subtasks

**Steps:**
1. Update task structure:
```javascript
{
  id: 1,
  title: 'Main Task',
  subtasks: [
    { id: 101, title: 'Subtask 1', completed: false },
    { id: 102, title: 'Subtask 2', completed: false }
  ]
}
```

2. Create SubtaskList component
3. Add subtask form
4. Show progress (2/5 subtasks completed)
5. Update reducer for subtask actions

---

### Exercise 11: Add Animations
**Goal:** Animate task additions, deletions, and transitions

**Options:**
- CSS transitions
- `react-spring`
- `framer-motion`

**Animations to add:**
- Fade in when task added
- Slide out when task deleted
- Smooth height changes
- Filter transitions

**Example with CSS:**
```css
.task-item {
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

---

### Exercise 12: Add Statistics Dashboard
**Goal:** Show task statistics and charts

**Stats to show:**
- Total tasks
- Completion rate
- Tasks by category
- Tasks by priority
- Overdue tasks
- Tasks completed this week

**Bonus:** Add charts using:
- `recharts`
- `chart.js`
- `victory`

---

### Exercise 13: Add Data Export/Import
**Goal:** Export tasks to JSON/CSV and import them back

**Steps:**
1. Add export button
2. Generate JSON/CSV from tasks
3. Trigger download
4. Add import button
5. Parse uploaded file
6. Merge with existing tasks

**Example export:**
```javascript
const exportTasks = () => {
  const dataStr = JSON.stringify(tasks, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'tasks.json';
  link.click();
};
```

---

### Exercise 14: Add Real-time Sync
**Goal:** Sync tasks across browser tabs

**Steps:**
1. Use `storage` event listener (already in useLocalStorage)
2. Test by opening app in two tabs
3. Add visual indicator when syncing
4. Handle conflicts

**Bonus:** Add Firebase or Supabase for cloud sync

---

### Exercise 15: Add Keyboard Shortcuts
**Goal:** Add keyboard shortcuts for common actions

**Shortcuts to implement:**
- `N` - New task
- `F` - Focus search
- `Escape` - Clear search
- `1/2/3` - Switch filters
- `Ctrl+Z` - Undo
- `Ctrl+Y` - Redo

**Steps:**
1. Create `useKeyboardShortcuts` hook
2. Add event listeners
3. Handle key combinations
4. Show shortcuts help modal

**Example:**
```javascript
useEffect(() => {
  const handleKeyPress = (e) => {
    if (e.key === 'n' && !e.ctrlKey) {
      // Focus new task input
    }
  };
  
  window.addEventListener('keydown', handleKeyPress);
  return () => window.removeEventListener('keydown', handleKeyPress);
}, []);
```

---

## 🎯 Challenge Projects

### Challenge 1: Pomodoro Timer Integration
Add a Pomodoro timer to track time spent on tasks

**Features:**
- 25-minute work sessions
- 5-minute breaks
- Track time per task
- Show total time spent
- Notifications when timer ends

---

### Challenge 2: Collaborative Tasks
Make tasks shareable with other users

**Features:**
- Share task lists via link
- Real-time updates
- User avatars
- Comments on tasks
- Activity log

**Tech:** Firebase, Supabase, or Socket.io

---

### Challenge 3: Mobile App
Convert to React Native mobile app

**Features:**
- Native mobile UI
- Push notifications
- Offline support
- Swipe gestures
- Camera for task photos

---

### Challenge 4: AI Task Suggestions
Add AI-powered features

**Features:**
- Auto-categorize tasks
- Suggest due dates
- Break down complex tasks
- Smart search
- Task recommendations

**Tech:** OpenAI API, Hugging Face

---

## 📝 Testing Exercises

### Exercise 16: Write Unit Tests
Test custom hooks and utilities

**Example:**
```javascript
import { renderHook, act } from '@testing-library/react-hooks';
import useToggle from './useToggle';

test('useToggle toggles value', () => {
  const { result } = renderHook(() => useToggle(false));
  
  expect(result.current[0]).toBe(false);
  
  act(() => {
    result.current[1](); // toggle
  });
  
  expect(result.current[0]).toBe(true);
});
```

---

### Exercise 17: Write Component Tests
Test component behavior

**Example:**
```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import TaskItem from './TaskItem';

test('toggles task completion', () => {
  const task = { id: 1, title: 'Test', completed: false };
  const toggleTask = jest.fn();
  
  render(<TaskItem task={task} toggleTask={toggleTask} />);
  
  const checkbox = screen.getByRole('checkbox');
  fireEvent.click(checkbox);
  
  expect(toggleTask).toHaveBeenCalledWith(1);
});
```

---

## 🏆 Completion Checklist

Track your progress:

### Beginner
- [ ] Exercise 1: Task Counter
- [ ] Exercise 2: Clear Completed
- [ ] Exercise 3: Edit Mode

### Intermediate
- [ ] Exercise 4: Priority System
- [ ] Exercise 5: Due Dates
- [ ] Exercise 6: Categories
- [ ] Exercise 7: Sorting

### Advanced
- [ ] Exercise 8: Undo/Redo
- [ ] Exercise 9: Drag and Drop
- [ ] Exercise 10: Subtasks
- [ ] Exercise 11: Animations
- [ ] Exercise 12: Statistics
- [ ] Exercise 13: Export/Import
- [ ] Exercise 14: Real-time Sync
- [ ] Exercise 15: Keyboard Shortcuts

### Testing
- [ ] Exercise 16: Unit Tests
- [ ] Exercise 17: Component Tests

### Challenges
- [ ] Challenge 1: Pomodoro Timer
- [ ] Challenge 2: Collaborative Tasks
- [ ] Challenge 3: Mobile App
- [ ] Challenge 4: AI Features

---

## 💡 Tips for Success

1. **Start Small** - Complete beginner exercises first
2. **Read Code** - Understand existing code before modifying
3. **Test Often** - Test your changes in the browser
4. **Use DevTools** - React DevTools are your friend
5. **Ask Questions** - Research when stuck
6. **Have Fun** - Enjoy the learning process!

Good luck! 🚀
