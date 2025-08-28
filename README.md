# Junior Developer Test - Music Catalog

## Overview
Welcome to the Ultimate Music catalog application! This is a React + TypeScript project that displays a searchable catalog of music albums. However, there are several issues that need to be fixed and features that need to be implemented.

## Getting Started
```bash
npm install
npm run dev
```

## Your Tasks (60 minutes)

### 🐛 **Bug Fixes** (20 minutes)
1. **Search not working**: The search functionality appears broken - typing in the search box doesn't filter results
2. **Load More not working**: The "Load More" button doesn't load additional results
3. **Visual issues**: There might be some display or state management issues

### ✨ **Feature Implementation** (30 minutes)
1. **Loading States**: Add proper loading indicators when data is being fetched
2. **Error Handling**: Add basic error handling for failed API requests
3. **Search Improvement**: Implement debounced search (300ms delay) so we don't make API calls on every keystroke

### 🎯 **Bonus Tasks** (10 minutes)
1. **Empty State**: Improve the "No matches found" message styling
2. **Accessibility**: Add basic ARIA labels where appropriate

## What We're Looking For
- **Problem-solving**: Can you identify and fix the bugs?
- **React fundamentals**: Proper use of hooks, state management, and component patterns
- **Code quality**: Clean, readable code with good practices
- **User experience**: Thoughtful implementation of loading states and interactions

## Technical Notes
- The project uses MSW (Mock Service Worker) for API mocking
- Tailwind CSS for styling
- TypeScript for type safety
- Don't modify files marked with `// ======== DON'T TOUCH =========`

## Tips
- Use the browser DevTools to inspect network requests
- Check the console for any errors
- Test the app by typing in the search box and clicking "Load More"

Good luck! 🚀