# 🏗️ Project Architecture

## Component Tree Structure

```
App (ErrorBoundary)
├── ThemeProvider (Context)
│   └── TaskProvider (Context)
│       ├── Header
│       │   └── ThemeToggle
│       ├── Main
│       │   ├── TaskForm
│       │   ├── FilterBar
│       │   └── TaskList
│       │       └── TaskItem (multiple)
│       └── Footer
```

## Data Flow

### 1. Theme Management
```
ThemeContext
    ↓
[theme, toggleTheme]
    ↓
ThemeToggle Component
    ↓
User clicks button
    ↓
toggleTheme() called
    ↓
Theme state updates
    ↓
localStorage updated
    ↓
All components re-render with new theme
```

### 2. Task Management
```
TaskContext (useReducer)
    ↓
[state, dispatch]
    ↓
Action Creators (addTask, toggleTask, etc.)
    ↓
Components (TaskForm, TaskList, FilterBar)
    ↓
User interaction
    ↓
dispatch(action)
    ↓
taskReducer processes action
    ↓
New state returned
    ↓
localStorage updated
    ↓
Components re-render
```

## State Management Layers

### Layer 1: Local Component State
```
TaskForm
├── title (useState)
└── description (useState)

FilterBar
└── localSearch (useState)
```

**Use for:** UI-specific state that doesn't need to be shared

### Layer 2: Context State
```
ThemeContext
└── theme (useState)

TaskContext
├── tasks (useReducer)
├── filter (useReducer)
└── searchQuery (useReducer)
```

**Use for:** Global state shared across components

### Layer 3: Persistent State
```
localStorage
├── theme
└── tasks
```

**Use for:** Data that persists across sessions

## Hook Dependencies

### Custom Hooks
```
useLocalStorage
├── Uses: useState, useEffect
└── Used by: ThemeContext

useDebounce
├── Uses: useState, useEffect
└── Used by: FilterBar

useToggle
├── Uses: useState, useCallback
└── Used by: (Available for any component)

useFetch
├── Uses: useState, useEffect
└── Used by: (Available for data fetching)
```

## Performance Optimization Strategy

### 1. Component Level
```
TaskList (React.memo)
└── Only re-renders when filteredTasks changes

TaskItem (React.memo with custom comparison)
└── Only re-renders when task data changes
```

### 2. Value Level
```
TaskContext
└── filteredTasks (useMemo)
    └── Only recalculates when tasks, filter, or searchQuery changes
```

### 3. Function Level
```
TaskItem
├── handleToggle (useCallback)
└── handleDelete (useCallback)
    └── Same function reference maintained
```

## Reducer Pattern

### Action Flow
```
Component
    ↓
dispatch({ type: 'ADD_TASK', payload: task })
    ↓
taskReducer(state, action)
    ↓
switch (action.type)
    ↓
case 'ADD_TASK':
    return { ...state, tasks: [...state.tasks, newTask] }
    ↓
New state
    ↓
Context updates
    ↓
Components re-render
```

### State Shape
```javascript
{
  tasks: [
    {
      id: number,
      title: string,
      description: string,
      completed: boolean,
      createdAt: string
    }
  ],
  filter: 'all' | 'active' | 'completed',
  searchQuery: string
}
```

## Context Pattern

### Provider Setup
```
1. Create Context
   const MyContext = createContext()

2. Create Provider Component
   function MyProvider({ children }) {
     const [state, setState] = useState(initialValue)
     return (
       <MyContext.Provider value={{ state, setState }}>
         {children}
       </MyContext.Provider>
     )
   }

3. Create Custom Hook
   function useMyContext() {
     const context = useContext(MyContext)
     if (!context) throw new Error('Must use within Provider')
     return context
   }

4. Use in Components
   function MyComponent() {
     const { state, setState } = useMyContext()
     // Use state and setState
   }
```

## File Organization

```
src/
├── main.jsx              # Entry point
├── App.jsx               # Root component
│
├── components/           # UI Components
│   ├── TaskList.jsx      # Container component
│   ├── TaskItem.jsx      # Presentational component
│   ├── TaskForm.jsx      # Form component
│   ├── FilterBar.jsx     # Filter controls
│   ├── ThemeToggle.jsx   # Theme switcher
│   └── ErrorBoundary.jsx # Error handling
│
├── context/              # Global State
│   ├── TaskContext.jsx   # Task state + actions
│   └── ThemeContext.jsx  # Theme state + actions
│
├── hooks/                # Custom Hooks
│   ├── useLocalStorage.js
│   ├── useDebounce.js
│   ├── useToggle.js
│   └── useFetch.js
│
├── reducers/             # State Logic
│   └── taskReducer.js    # Task state reducer
│
└── styles/               # Styling
    └── App.css           # Global styles
```

## Rendering Flow

### Initial Render
```
1. main.jsx renders App
2. ErrorBoundary wraps everything
3. ThemeProvider initializes
   - Reads theme from localStorage
   - Applies theme to body
4. TaskProvider initializes
   - Reads tasks from localStorage
   - Sets up reducer
5. Components render
   - TaskForm
   - FilterBar
   - TaskList
     - TaskItem (for each task)
```

### Update Flow (Add Task)
```
1. User fills form in TaskForm
2. User clicks "Add Task"
3. handleSubmit called
4. addTask(taskData) called
5. dispatch({ type: 'ADD_TASK', payload: taskData })
6. taskReducer processes action
7. New state with added task
8. useEffect saves to localStorage
9. TaskContext value updates
10. TaskList re-renders
11. New TaskItem rendered
```

### Update Flow (Toggle Theme)
```
1. User clicks theme button
2. toggleTheme() called
3. setTheme(newTheme) called
4. Theme state updates
5. useEffect applies theme to body
6. useEffect saves to localStorage
7. All components re-render with new theme
```

## Key Concepts Demonstrated

### 1. Separation of Concerns
- **Components**: UI and user interaction
- **Context**: State management
- **Hooks**: Reusable logic
- **Reducers**: State update logic

### 2. Unidirectional Data Flow
```
State → Props → UI → Events → Actions → State
```

### 3. Composition over Inheritance
- Small, focused components
- Combine components to build features
- Reuse through composition

### 4. Single Responsibility
- Each component has one job
- Each hook has one purpose
- Each file has one concern

## Performance Considerations

### What's Optimized
✅ Filtered tasks memoized with useMemo
✅ Components memoized with React.memo
✅ Callbacks memoized with useCallback
✅ Search debounced to reduce updates
✅ Context value memoized

### What Could Be Optimized Further
- Code splitting with React.lazy
- Virtual scrolling for large lists
- Suspense for loading states
- Web Workers for heavy calculations

## Testing Strategy (Future)

### Unit Tests
- Custom hooks
- Reducer functions
- Utility functions

### Integration Tests
- Context providers
- Component interactions
- Form submissions

### E2E Tests
- Complete user flows
- Add/edit/delete tasks
- Filter and search

This architecture provides a solid foundation for learning and building React applications! 🚀
