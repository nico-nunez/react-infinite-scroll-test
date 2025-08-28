# Ultimate Music Catalog - React Developer Assessment

## 🎵 Project Overview

This repository contains a **React + TypeScript** music catalog application designed specifically for evaluating React developer candidates at different skill levels. The project serves as both a complete working solution (main branch) and a structured assessment tool with multiple test scenarios.

### **What It Is**
- **Domain**: Searchable, infinite-scrolling music album catalog
- **Tech Stack**: React 19, TypeScript, Tailwind CSS, Vite, MSW
- **Purpose**: Real-world React development assessment covering fundamentals through advanced patterns

### **Why This Project**
- **Realistic scenarios**: Infinite scroll, search, async data, race conditions
- **Progressive complexity**: Same codebase, different challenge levels
- **Production patterns**: Debouncing, performance optimization, error handling
- **Time respectful**: All tests designed for ~60 minutes

## 🔧 Technical Architecture

### **Core Features**
- ✅ **Infinite Scroll**: IntersectionObserver-based pagination
- ✅ **Search**: Debounced search with race condition handling
- ✅ **Performance**: Memoization, optimized re-renders
- ✅ **TypeScript**: Full type safety throughout
- ✅ **Mock API**: MSW with realistic delays (200-1200ms)
- ✅ **Modern React**: Hooks, functional components, latest patterns

### **Tech Stack**
```
Frontend:     React 19 + TypeScript + Tailwind CSS
Build:        Vite (fast dev/build)
API Mocking:  MSW (Mock Service Worker)  
Testing:      Ready for Jest/RTL integration
```

## 🎯 Assessment Branches

This repository contains **3 specialized branches**, each targeting different experience levels:

### **🟢 Junior Developer** (`junior-test`)
**Time**: 60 minutes | **Focus**: React fundamentals, basic patterns

**Challenges:**
- Fix API parameter bugs and typos
- Implement basic loading states
- Add simple error handling  
- Create debounced search (300ms)
- Replace "Load More" with working infinite scroll

**Skills Assessed:**
- React hooks usage (useState, useEffect)
- Event handling and controlled components
- Basic async operations
- Problem-solving and debugging

### **🟡 Mid-Level Developer** (`mid-level-test`) 
**Time**: 60 minutes | **Focus**: Complex patterns, performance, race conditions

**Challenges:**
- Fix race condition bugs in search
- Repair broken infinite scroll implementation
- Implement proper debounce hook with cleanup
- Fix performance issues (keys, unnecessary re-renders)
- Add request cancellation with AbortController

**Skills Assessed:**
- Advanced React patterns (useCallback, useMemo, refs)
- Async race condition handling
- Performance optimization
- Custom hook development
- Production debugging skills

### **🔴 Senior Developer** (`senior-test`)
**Time**: 60-90 minutes | **Focus**: Architecture, system design, leadership

**Challenges:**
- Architect complete solution from minimal structure
- Choose and implement 2-3 advanced features:
  - Client-side caching with TTL
  - Virtual scrolling for performance
  - URL state management  
  - Offline support with service workers
  - WCAG 2.1 accessibility compliance

**Skills Assessed:**
- System architecture and design thinking
- Technology choice justification
- Code organization and reusability
- Technical leadership and mentoring ability

## 🚀 Getting Started

### **For Hiring Teams**

#### **Option 1: Direct Git Usage**
1. **Clone the repository**
```bash
git clone [your-repo-url]
cd infinite-scroll
```

2. **Choose appropriate branch for candidate**
```bash
# Junior level
git checkout junior-test

# Mid level  
git checkout mid-level-test

# Senior level
git checkout senior-test
```

3. **Send to candidate with instructions**
   - Each branch contains detailed README with:
     - Time expectations (60-90 min)
     - Specific tasks and requirements
     - Evaluation criteria
     - Technical constraints

4. **Review submission**
   - Compare against working solution on `main` branch
   - Assess code quality, problem-solving approach
   - Conduct technical discussion based on their implementation

#### **Option 2: HackerRank Setup**
1. **HackerRank for Work** → Create new test → "Custom Question" → "Frontend"
2. **Environment**: Choose "React" template
3. **Upload**: ZIP file of desired branch OR connect GitHub repo + specify branch
4. **Configure**: Set time limit, add README as question description, use "Manual Review"
5. **Repeat**: Create separate tests for each skill level (junior/mid/senior branches)

### **For Developers Taking The Test**

1. **Install dependencies**
```bash
npm install
```

2. **Start development server**
```bash
npm run dev
```

3. **Follow branch-specific README**
   - Each test branch has detailed requirements
   - Time yourself appropriately (60-90 min)
   - Focus on production-ready solutions

## 📊 Assessment Criteria

### **Junior Level**
- ✅ Can fix basic React bugs
- ✅ Implements fundamental patterns correctly
- ✅ Handles async operations safely
- ✅ Writes clean, readable code

### **Mid Level**  
- ✅ Identifies and fixes complex bugs (race conditions)
- ✅ Implements custom hooks properly
- ✅ Optimizes performance effectively
- ✅ Handles edge cases and error scenarios

### **Senior Level**
- ✅ Makes sound architectural decisions
- ✅ Designs scalable, maintainable solutions
- ✅ Demonstrates technical leadership thinking
- ✅ Balances feature requirements with code quality

## 🔍 Key Assessment Areas

**All Levels:**
- React fundamentals and modern patterns
- TypeScript usage and type safety
- Code organization and readability
- Problem-solving approach

**Mid/Senior Additional:**
- Performance optimization strategies
- Async pattern mastery (race conditions, cancellation)
- Testing considerations and error boundaries
- Architectural thinking and scalability

## 🎁 Bonus Features

The complete solution (main branch) includes additional patterns that candidates might explore:

- **Custom Hooks**: Reusable debounce implementation
- **Performance**: Memoization and render optimization  
- **Type Safety**: Comprehensive TypeScript coverage
- **Developer Experience**: Clear component organization
- **Production Ready**: Error handling, loading states, cleanup

## 📝 Usage Notes

- **Time Respectful**: All tests designed for reasonable time commitments
- **Fair Assessment**: Progressive complexity prevents overwhelming junior developers
- **Production Focus**: Tests real-world patterns, not algorithmic puzzles
- **Discussion Ready**: Each test sets up meaningful technical conversations

---

**Perfect for assessing React developers who will work on:**
- Complex user interfaces with real-time data
- Performance-critical applications
- Production codebases requiring maintainability
- Teams needing strong React pattern knowledge