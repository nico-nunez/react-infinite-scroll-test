# Senior Developer Test - Music Catalog Architecture

## Overview
Welcome to the Ultimate Music catalog architectural challenge! You've been given a minimal React + TypeScript structure and need to design and implement a production-ready, infinite-scrolling music catalog application.

## Getting Started
```bash
npm install  
npm run dev
```

## Your Challenge (60-90 minutes)

### 🏗️ **Core Architecture** (40-50 minutes)
Design and implement a complete solution with:

1. **Infinite Scrolling System**
   - IntersectionObserver-based infinite scroll
   - Proper cleanup and performance optimization
   - Smooth UX with loading states

2. **Search Architecture**  
   - Debounced search implementation (300ms)
   - Race condition prevention with proper cancellation
   - URL state management for shareable search links

3. **Performance & Reliability**
   - Memoization and render optimization
   - Error boundaries and graceful failure handling
   - Robust async pattern implementation

### 🎯 **Advanced Features** (Choose 2-3, 20-30 minutes)
Select and implement advanced features that demonstrate senior-level thinking:

- **Caching Strategy**: Implement client-side caching with TTL
- **Virtual Scrolling**: Handle large datasets with windowing
- **Advanced Filtering**: Multi-criteria filtering with URL persistence  
- **Offline Support**: Service worker with cache-first strategy
- **Accessibility**: Full WCAG 2.1 compliance
- **Dark Mode**: System preference detection with toggle
- **Testing Strategy**: Unit/integration test structure

### 💼 **Code Review Discussion** (10-15 minutes)
Be prepared to discuss:
- Architectural decisions and trade-offs
- Performance considerations for scale
- Testing strategy and error handling approaches
- Future extensibility and maintainability

## What We're Evaluating

### **Technical Leadership**
- System design and architectural thinking
- Technology choice justification
- Scalability and performance considerations

### **Code Quality**
- Clean, maintainable, and well-documented code
- Proper abstraction and separation of concerns
- TypeScript usage and type safety

### **Product Mindset**
- User experience considerations
- Performance optimization priorities
- Error handling and edge case management

### **Engineering Maturity**  
- Testing approach and quality assurance
- Code organization and reusability
- Documentation and team handoff readiness

## Technical Resources

### **Available Tools**
- **MSW**: Mock Service Worker for API simulation
- **TypeScript**: Full type safety support
- **Tailwind CSS**: Utility-first styling
- **React 19**: Latest React features available
- **Vite**: Fast development and build tooling

### **API Reference**
```typescript
// GET /catalog?query=string&currentPage=number&itemsPerPage=number
interface APIResponse {
  items: AlbumData[];
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
}
```

### **Constraints**
- Don't modify files marked with `// ======== DON'T TOUCH =========`
- API responses include 200-1200ms artificial delays
- Focus on production-ready patterns, not quick hacks

## Success Criteria

**Minimum Viable Solution:**
- ✅ Working infinite scroll with proper performance
- ✅ Debounced search without race conditions  
- ✅ Clean error handling and loading states
- ✅ Proper TypeScript implementation

**Senior-Level Solution:**
- ✅ All MVP criteria plus architectural excellence
- ✅ 2+ advanced features implemented thoughtfully
- ✅ Production-ready code quality and organization
- ✅ Clear documentation and reasoning for decisions

## Tips for Success
- **Start with architecture** - Sketch out your approach before coding
- **Focus on patterns** - Demonstrate reusable, maintainable solutions  
- **Consider scale** - How would this work with 100k+ items?
- **Think like a team lead** - Code others can extend and maintain

Good luck! We're excited to see your architectural approach. 🚀