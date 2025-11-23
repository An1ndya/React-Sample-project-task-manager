# 🚀 Installation Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 16 or higher)
  - Download from: https://nodejs.org/
  - Check version: `node --version`

- **npm** (comes with Node.js)
  - Check version: `npm --version`

## Installation Steps

### Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install:
- React 18.2.0
- React DOM 18.2.0
- Vite 5.0.0
- @vitejs/plugin-react 4.2.0

**Expected output:**
```
added 150 packages, and audited 151 packages in 15s
```

### Step 2: Start Development Server

```bash
npm run dev
```

**Expected output:**
```
  VITE v5.0.0  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### Step 3: Open in Browser

Navigate to: **http://localhost:3000**

You should see the Task Manager app with:
- Header with theme toggle
- Task form
- Filter bar
- Sample tasks

## Troubleshooting

### Issue: "npm: command not found"

**Solution:** Install Node.js from https://nodejs.org/

---

### Issue: Port 3000 already in use

**Solution:** 
1. Stop the process using port 3000
2. Or change port in `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001 // Change to any available port
  }
});
```

---

### Issue: Module not found errors

**Solution:**
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

---

### Issue: React version conflicts

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Reinstall
npm install
```

---

### Issue: Vite not starting

**Solution:**
1. Check Node.js version (must be 16+)
2. Update npm: `npm install -g npm@latest`
3. Try: `npm run dev -- --force`

---

## Verify Installation

After starting the dev server, verify everything works:

### ✅ Checklist
- [ ] App loads in browser
- [ ] Can add new tasks
- [ ] Can toggle task completion
- [ ] Can delete tasks
- [ ] Can filter tasks (All, Active, Completed)
- [ ] Can search tasks
- [ ] Can toggle theme (Light/Dark)
- [ ] Theme persists on page refresh
- [ ] Tasks persist on page refresh

### Test Each Feature

1. **Add Task:**
   - Fill in title: "Test Task"
   - Fill in description: "Testing the app"
   - Click "Add Task"
   - Task should appear in list

2. **Toggle Completion:**
   - Click checkbox on any task
   - Task should get strikethrough
   - Filter should update counts

3. **Delete Task:**
   - Click trash icon on any task
   - Task should disappear

4. **Filter Tasks:**
   - Click "Active" - see only incomplete tasks
   - Click "Completed" - see only complete tasks
   - Click "All" - see all tasks

5. **Search Tasks:**
   - Type in search box
   - Wait 300ms (debounce)
   - Results should filter

6. **Toggle Theme:**
   - Click theme button in header
   - Colors should change
   - Refresh page - theme should persist

## Development Commands

### Start Development Server
```bash
npm run dev
```
Starts Vite dev server with hot reload

### Build for Production
```bash
npm run build
```
Creates optimized production build in `dist/` folder

### Preview Production Build
```bash
npm run preview
```
Preview the production build locally

## Project Structure After Installation

```
advanced-react-learning/
├── node_modules/          # Installed dependencies (created after npm install)
├── src/                   # Source code
├── package.json           # Dependencies and scripts
├── package-lock.json      # Locked dependency versions (created after npm install)
├── vite.config.js         # Vite configuration
└── index.html             # HTML entry point
```

## Browser Requirements

This app works in all modern browsers:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

**Note:** Internet Explorer is not supported.

## Development Tools

### Recommended Browser Extensions

1. **React Developer Tools**
   - Chrome: https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi
   - Firefox: https://addons.mozilla.org/en-US/firefox/addon/react-devtools/
   
   **Features:**
   - Inspect component tree
   - View props and state
   - Track re-renders
   - Profile performance

2. **Redux DevTools** (optional, for learning)
   - Useful for understanding state management
   - Works with useReducer pattern

### VS Code Extensions (Recommended)

1. **ES7+ React/Redux/React-Native snippets**
   - Quick component scaffolding
   - Code snippets

2. **ESLint**
   - Code quality
   - Error detection

3. **Prettier**
   - Code formatting
   - Consistent style

4. **Auto Rename Tag**
   - Rename paired tags
   - Saves time

## Next Steps

After successful installation:

1. **Read Documentation:**
   - Start with `README.md`
   - Follow `QUICK_START.md`
   - Study `LEARNING_GUIDE.md`

2. **Explore Code:**
   - Open `src/main.jsx` - Entry point
   - Check `src/App.jsx` - Main component
   - Review `src/context/` - State management
   - Study `src/hooks/` - Custom hooks

3. **Start Learning:**
   - Read code comments
   - Experiment with changes
   - Complete exercises
   - Build new features

## Getting Help

### Common Questions

**Q: How do I stop the dev server?**
A: Press `Ctrl + C` in the terminal

**Q: How do I restart the dev server?**
A: Stop it (Ctrl + C) and run `npm run dev` again

**Q: Where are tasks stored?**
A: In browser's localStorage (F12 → Application → Local Storage)

**Q: How do I reset all data?**
A: Open browser console and run: `localStorage.clear()`

**Q: Can I use yarn instead of npm?**
A: Yes! Replace `npm install` with `yarn` and `npm run dev` with `yarn dev`

### Resources

- **React Docs:** https://react.dev
- **Vite Docs:** https://vitejs.dev
- **MDN Web Docs:** https://developer.mozilla.org

## Success! 🎉

If you see the app running in your browser, you're all set!

**Start learning by:**
1. Reading the code comments
2. Following the learning guide
3. Completing exercises
4. Building new features

Happy coding! 🚀
