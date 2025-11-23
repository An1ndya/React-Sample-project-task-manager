# 🗺️ React Concepts Map

Visual guide to understanding React concepts in this project.

## 🎯 Core React Concepts

```
┌─────────────────────────────────────────────────────────────┐
│                         REACT APP                            │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              COMPONENT TREE                         │    │
│  │                                                     │    │
│  │         App (Root Component)                        │    │
│  │              │                                      │    │
│  │              ├─ ThemeProvider (Context)            │    │
│  │              │   └─ TaskProvider (Context)         │    │
│  │              │       ├─ TaskForm                   │    │
│  │              │       ├─ FilterBar                  │    │
│  │              │       └─ TaskList                   │    │
│  │              │           └─ TaskItem (multiple)    │    │
│  │              │                                      │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## 🪝 React Hooks Hierarchy

```
Built-in Hooks (React provides)
│
├─ State Hooks
│  ├─ useState ────────────► Simple state
│  └─ useReducer ──────────► Complex state
│
├─ Effect Hooks
│  ├─ useEffect ───────────► Side effects (async)
│  └─ useLayoutEffect ─────► Side effects (sync)
│
├─ Context Hooks
│  └─ useContext ──────────► Consume context
│
├─ Ref Hooks
│  └─ useRef ──────────────► DOM refs, persistent values
│
└─ Performance Hooks
   ├─ useMemo ─────────────► Memoize values
   └─ useCallback ─────────► Memoize functions

Custom Hooks (You create)
│
├─ useLocalStorage ────────► Persist data
├─ useDebounce ────────────► Delay updates
├─ useToggle ──────────────► Boolean state
└─ useFetch ───────────────► Data fetching
```

## 🔄 State Management Flow

```
┌─────────────────────────────────────────────────────────┐
│                    STATE MANAGEMENT                      │
└─────────────────────────────────────────────────────────┘

Local State (useState)
┌──────────────┐
│  Component   │
│  ┌────────┐  │
│  │ State  │  │ ◄─── Only this component can access
│  └────────┘  │
└──────────────┘

Global State (Context)
┌─────────────────────────────────────────┐
│           Context Provider              │
│  ┌────────────────────────────────┐    │
│  │         Global State           │    │
│  └────────────────────────────────┘    │
│         │         │         │           │
│         ▼         ▼         ▼           │
│    ┌────┐    ┌────┐    ┌────┐         │
│    │ C1 │    │ C2 │    │ C3 │         │ ◄─── All children can access
│    └────┘    └────┘    └────┘         │
└─────────────────────────────────────────┘

Complex State (useReducer)
┌──────────────────────────────────────┐
│  Component                           │
│  ┌────────┐         ┌──────────┐   │
│  │ State  │ ◄────── │ Reducer  │   │
│  └────────┘         └──────────┘   │
│      ▲                   ▲          │
│      │                   │          │
│  ┌────────┐         ┌──────────┐   │
│  │  View  │ ──────► │ dispatch │   │
│  └────────┘         └──────────┘   │
└──────────────────────────────────────┘
```

## 🎨 Context API Pattern

```
Step 1: Create Context
┌─────────────────────────┐
│ const Ctx = createContext() │
└─────────────────────────┘

Step 2: Create Provider
┌──────────────────────────────────┐
│  function Provider({ children }) │
│    const [state, setState] = ... │
│    return (                      │
│      <Ctx.Provider value={...}>  │
│        {children}                │
│      </Ctx.Provider>             │
│    )                             │
└──────────────────────────────────┘

Step 3: Create Custom Hook
┌──────────────────────────────┐
│  function useCtx() {         │
│    return useContext(Ctx)    │
│  }                           │
└──────────────────────────────┘

Step 4: Use in Components
┌──────────────────────────────┐
│  function Component() {      │
│    const { state } = useCtx()│
│    return <div>{state}</div> │
│  }                           │
└──────────────────────────────┘
```

## ⚡ Performance Optimization

```
┌─────────────────────────────────────────────────────────┐
│              OPTIMIZATION TECHNIQUES                     │
└─────────────────────────────────────────────────────────┘

1. React.memo (Component Level)
   ┌──────────────┐
   │  Component   │ ──► Only re-renders if props change
   └──────────────┘

2. useMemo (Value Level)
   ┌──────────────┐
   │ Calculation  │ ──► Only recalculates if deps change
   └──────────────┘

3. useCallback (Function Level)
   ┌──────────────┐
   │   Function   │ ──► Same reference if deps unchanged
   └──────────────┘

4. Debouncing (Update Level)
   Input ──► Wait ──► Update
   (Reduces frequency of updates)

WHEN TO USE:
├─ React.memo ────────► Pure components, expensive renders
├─ useMemo ───────────► Expensive calculations
├─ useCallback ───────► Functions passed to children
└─ Debouncing ────────► Search inputs, API calls
```

## 🔄 useEffect Lifecycle

```
┌─────────────────────────────────────────────────────────┐
│                    useEffect FLOW                        │
└─────────────────────────────────────────────────────────┘

Component Mounts
      │
      ▼
┌──────────────┐
│   Render     │
└──────────────┘
      │
      ▼
┌──────────────┐
│ useEffect    │ ──► Run effect
└──────────────┘

Dependency Changes
      │
      ▼
┌──────────────┐
│   Cleanup    │ ──► Run cleanup (if exists)
└──────────────┘
      │
      ▼
┌──────────────┐
│   Render     │
└──────────────┘
      │
      ▼
┌──────────────┐
│ useEffect    │ ──► Run effect again
└──────────────┘

Component Unmounts
      │
      ▼
┌──────────────┐
│   Cleanup    │ ──► Run cleanup (if exists)
└──────────────┘

DEPENDENCY ARRAY:
├─ []           ──► Run once on mount
├─ [dep]        ──► Run when dep changes
└─ (no array)   ──► Run on every render
```

## 🎯 Reducer Pattern

```
┌─────────────────────────────────────────────────────────┐
│                    REDUCER PATTERN                       │
└─────────────────────────────────────────────────────────┘

User Action
    │
    ▼
┌──────────────┐
│   dispatch   │ ──► { type: 'ACTION', payload: data }
└──────────────┘
    │
    ▼
┌──────────────────────────────────────┐
│           Reducer Function           │
│                                      │
│  switch (action.type) {              │
│    case 'ACTION':                    │
│      return { ...state, ...update }  │
│  }                                   │
└──────────────────────────────────────┘
    │
    ▼
┌──────────────┐
│  New State   │
└──────────────┘
    │
    ▼
┌──────────────┐
│  Re-render   │
└──────────────┘

BENEFITS:
├─ Predictable ──► Same input = same output
├─ Testable ────► Pure function
├─ Scalable ────► Easy to add actions
└─ Debuggable ──► Clear action history
```

## 📊 Data Flow in This App

```
┌─────────────────────────────────────────────────────────┐
│                  TASK MANAGEMENT FLOW                    │
└─────────────────────────────────────────────────────────┘

Add Task Flow:
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│TaskForm  │───►│ addTask  │───►│ dispatch │───►│ Reducer  │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
                                                       │
                                                       ▼
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│Re-render │◄───│ Context  │◄───│localStorage│◄───│New State │
└──────────┘    └──────────┘    └──────────┘    └──────────┘

Filter Flow:
┌──────────┐    ┌──────────┐    ┌──────────┐
│FilterBar │───►│setFilter │───►│ Context  │
└──────────┘    └──────────┘    └──────────┘
                                      │
                                      ▼
┌──────────┐    ┌──────────────────────────┐
│TaskList  │◄───│ filteredTasks (useMemo)  │
└──────────┘    └──────────────────────────┘

Search Flow:
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│ Input    │───►│Debounce  │───►│setSearch │───►│ Context  │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
  (instant)      (300ms delay)                        │
                                                       ▼
                                            ┌──────────────────┐
                                            │ filteredTasks    │
                                            └──────────────────┘
```

## 🎨 Component Patterns

```
┌─────────────────────────────────────────────────────────┐
│                  COMPONENT PATTERNS                      │
└─────────────────────────────────────────────────────────┘

1. Container/Presentational
   ┌─────────────────┐
   │   Container     │ ──► Logic, state, data fetching
   │   ┌─────────┐   │
   │   │Presenter│   │ ──► UI, props, no logic
   │   └─────────┘   │
   └─────────────────┘

2. Compound Components
   <Parent>
     <Child1 />
     <Child2 />
   </Parent>
   └─► Components work together

3. Controlled Components
   ┌──────────────────┐
   │  React State     │ ──► Single source of truth
   │       ▲          │
   │       │          │
   │   ┌───┴───┐      │
   │   │ Input │      │
   │   └───────┘      │
   └──────────────────┘

4. Higher-Order Components (HOC)
   Component ──► HOC ──► Enhanced Component
   └─► Adds functionality
```

## 🧩 Custom Hooks Pattern

```
┌─────────────────────────────────────────────────────────┐
│                  CUSTOM HOOKS PATTERN                    │
└─────────────────────────────────────────────────────────┘

Problem: Reusable Logic
┌──────────┐  ┌──────────┐  ┌──────────┐
│Component1│  │Component2│  │Component3│
│ ┌──────┐ │  │ ┌──────┐ │  │ ┌──────┐ │
│ │Logic │ │  │ │Logic │ │  │ │Logic │ │ ◄─ Duplicated!
│ └──────┘ │  │ └──────┘ │  │ └──────┘ │
└──────────┘  └──────────┘  └──────────┘

Solution: Custom Hook
        ┌──────────────┐
        │ Custom Hook  │
        │  ┌────────┐  │
        │  │ Logic  │  │ ◄─ Centralized!
        │  └────────┘  │
        └──────────────┘
          ▲    ▲    ▲
          │    │    │
    ┌─────┘    │    └─────┐
    │          │          │
┌────────┐ ┌────────┐ ┌────────┐
│  Comp1 │ │  Comp2 │ │  Comp3 │
└────────┘ └────────┘ └────────┘

RULES:
├─ Must start with "use"
├─ Can use other hooks
├─ Returns values/functions
└─ Reusable across components
```

## 🎯 Learning Path Visualization

```
┌─────────────────────────────────────────────────────────┐
│                    LEARNING PATH                         │
└─────────────────────────────────────────────────────────┘

Level 1: Basics
├─ Components
├─ Props
├─ State (useState)
└─ Events

Level 2: Effects
├─ useEffect
├─ Lifecycle
├─ Side effects
└─ Cleanup

Level 3: Context
├─ Context API
├─ Provider pattern
├─ useContext
└─ Global state

Level 4: Advanced Hooks
├─ useReducer
├─ useMemo
├─ useCallback
└─ Custom hooks

Level 5: Optimization
├─ React.memo
├─ Performance
├─ Profiling
└─ Best practices

Level 6: Patterns
├─ Reducer pattern
├─ Compound components
├─ Error boundaries
└─ Advanced patterns

YOU ARE HERE ──► Master all levels with this project!
```

## 🔍 Where to Find Each Concept

```
useState ──────────► TaskForm.jsx, FilterBar.jsx
useEffect ─────────► ThemeContext.jsx, useLocalStorage.js
useContext ────────► All components using context
useReducer ────────► TaskContext.jsx, taskReducer.js
useMemo ───────────► TaskContext.jsx (filteredTasks)
useCallback ───────► TaskItem.jsx, useToggle.js
React.memo ────────► TaskList.jsx, TaskItem.jsx
Custom Hooks ──────► hooks/ directory
Context API ───────► context/ directory
Reducer Pattern ───► reducers/ directory
Error Boundary ────► ErrorBoundary.jsx
Debouncing ────────► useDebounce.js, FilterBar.jsx
LocalStorage ──────► useLocalStorage.js
```

---

Use this map as a reference while learning! 🗺️
