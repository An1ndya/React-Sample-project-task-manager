# 🚀 Quick Start Guide

## Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm run dev
```

3. **Open browser:**
Navigate to `http://localhost:3000`

## Project Overview

This is a **Task Management App** that demonstrates advanced React concepts:

- ✅ Task CRUD operations (Create, Read, Update, Delete)
- 🎨 Light/Dark theme toggle
- 🔍 Search and filter functionality
- 💾 Automatic localStorage persistence
- ⚡ Performance optimizations

## How to Explore the Code

### 1. Start with Entry Point
**File:** `src/main.jsx`
- See how React app initializes
- Understand StrictMode

### 2. Explore Main App
**File:** `src/App.jsx`
- See component composition
- Understand provider pattern
- Notice error boundary

### 3. Study Context Files
**Files:** `src/context/ThemeContext.jsx`, `src/context/TaskContext.jsx`
- Learn Context API
- Understand useReducer
- See custom hooks

### 4. Review Custom Hooks
**Files:** `src/hooks/*.js`
- useLocalStorage - Data persistence
- useDebounce - Performance optimization
- useToggle - Boolean state management
- useFetch - Data fetching pattern

### 5. Examine Components
**Files:** `src/components/*.jsx`
- TaskForm - Controlled components
- TaskList - List rendering
- TaskItem - Memoization
- FilterBar - Multiple state updates
- ErrorBoundary - Error handling

### 6. Check Reducer
**File:** `src/reducers/taskReducer.js`
- Complex state management
- Immutable updates
- Action patterns

## Key Features to Try

### 1. Add Tasks
- Fill in the form
- Click "Add Task"
- See it appear in the list

### 2. Toggle Completion
- Click checkbox on any task
- Watch it get marked as complete
- Notice the styling change

### 3. Filter Tasks
- Click "Active" to see incomplete tasks
- Click "Completed" to see done tasks
- Click "All" to see everything

### 4. Search Tasks
- Type in the search box
- Notice the debouncing (waits for you to stop typing)
- Results filter in real-time

### 5. Toggle Theme
- Click the theme button in header
- Watch the entire app change colors
- Refresh page - theme persists!

### 6. Delete Tasks
- Click the trash icon on any task
- Task is removed immediately

## Learning Tips

### 1. Read Comments
Every file has detailed comments explaining:
- What the code does
- Why it's written that way
- When to use each pattern

### 2. Use Browser DevTools
- Open React DevTools
- Inspect component tree
- Watch state changes
- Profile performance

### 3. Experiment
- Modify the code
- Break things (it's okay!)
- Fix them
- Learn by doing

### 4. Follow the Console
- Check browser console
- Look for warnings
- Understand error messages

### 5. Use the Learning Guide
- Read `LEARNING_GUIDE.md`
- Follow the learning path
- Try the exercises

## Common Questions

### Q: Why use Context instead of props?
**A:** Context avoids "prop drilling" - passing props through many levels. It's perfect for global state like themes or auth.

### Q: When should I use useReducer vs useState?
**A:** Use useReducer when:
- State logic is complex
- Multiple related state values
- Next state depends on previous state

### Q: What's the difference between useMemo and useCallback?
**A:** 
- `useMemo` - Memoizes a **value**
- `useCallback` - Memoizes a **function**

### Q: Why React.memo?
**A:** Prevents unnecessary re-renders when props haven't changed. Use for components that render often with same props.

### Q: What are custom hooks?
**A:** Functions that use React hooks to encapsulate reusable logic. Must start with "use".

## Debugging Tips

### Component Not Updating?
- Check if state is being updated correctly
- Ensure you're not mutating state directly
- Verify dependencies in useEffect/useMemo

### Performance Issues?
- Use React DevTools Profiler
- Check for unnecessary re-renders
- Add React.memo where needed
- Memoize expensive calculations

### Context Not Working?
- Ensure component is inside Provider
- Check if context value is changing
- Verify custom hook is used correctly

## Next Steps

1. **Understand the code** - Read all comments
2. **Modify features** - Change colors, add fields
3. **Try exercises** - See LEARNING_GUIDE.md
4. **Build something new** - Apply what you learned

## Need Help?

- Read the comments in the code
- Check LEARNING_GUIDE.md
- Review React documentation
- Experiment and learn!

Happy coding! 🎉
