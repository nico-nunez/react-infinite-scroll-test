# Mid-Level Developer Test - Music Catalog

## Overview
Welcome to the Ultimate Music catalog application! This React + TypeScript project has an infinite-scrolling, searchable music catalog, but there are several complex issues that need to be identified and fixed.

## Getting Started
```bash
npm install
npm run dev
```

## Your Tasks (60 minutes)

### 🐛 **Critical Issues** (25 minutes)
1. **Race Condition Bug**: Search functionality has race condition issues - try typing quickly and observe unexpected behavior
2. **Infinite Scroll Broken**: The infinite scroll mechanism is not working correctly 
3. **API Integration Issue**: There's a parameter mismatch causing pagination to break

### 🔧 **Performance & Architecture** (25 minutes)
1. **Performance Problems**: Identify and fix unnecessary re-renders and missing optimizations
2. **Debounce Implementation**: The debounce hook is incomplete - implement proper debouncing with cleanup
3. **State Management**: Fix issues with pagination state and loading indicators
4. **React Best Practices**: Fix React anti-patterns (keys, dependencies, etc.)

### 🎯 **Bonus Challenges** (10 minutes)
1. **Error Boundaries**: Add error boundary for graceful failure handling
2. **Request Cancellation**: Implement proper cleanup for race conditions using AbortController
3. **TypeScript**: Improve type safety and add missing types
4. **React Key Warnings**: Check browser console - you might find React warnings about duplicate keys. Solve this without using array indices.

## What We're Looking For
- **Complex Problem Solving**: Can you identify subtle bugs and race conditions?
- **React Expertise**: Understanding of hooks, lifecycle, performance optimizations
- **Async Patterns**: Proper handling of async operations and race conditions
- **Architecture**: Clean code patterns and performance-conscious decisions
- **Testing Mindset**: Ability to reproduce issues and validate fixes

## Technical Notes
- The project uses MSW (Mock Service Worker) with artificial delays
- API responses have 200-1200ms random delays to simulate real-world conditions
- Don't modify files marked with `// ======== DON'T TOUCH =========`

## Tips
- **Test rapidly**: Type quickly in the search box to trigger race conditions
- **Check Network tab**: Observe request/response timing in DevTools
- **Watch console**: Look for warnings about dependencies, state updates, and React keys
- **Scroll behavior**: Test infinite scroll at different scroll speeds

## Expected Behavior
When working correctly:
- Search should be debounced (300ms delay)
- No race conditions in search results
- Smooth infinite scrolling with proper loading states
- No unnecessary re-renders or memory leaks
- Clean console with no React warnings

Good luck! 🚀