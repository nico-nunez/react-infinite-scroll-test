import { useState } from "react";

import Textbox from "@/components/Textbox";
import AlbumCard from "@/components/AlbumCard";

import type { AlbumData } from "@/types";
import { API_ROUTES } from "./constants";

/**
 * SENIOR DEVELOPER CHALLENGE
 * 
 * This is a basic starting structure for a music catalog application.
 * Your task is to architect and implement a production-ready solution with the following requirements:
 * 
 * CORE REQUIREMENTS:
 * - Infinite scrolling catalog of music albums
 * - Real-time search with proper debouncing  
 * - Optimized performance for large datasets
 * - Robust error handling and loading states
 * - Race condition prevention
 * 
 * ARCHITECTURAL REQUIREMENTS:
 * - Clean separation of concerns
 * - Reusable, testable components and hooks
 * - Proper TypeScript usage throughout
 * - Performance optimizations (memoization, virtualization considerations)
 * - URL state management for search queries
 * 
 * BONUS FEATURES (choose 2-3):
 * - Client-side caching strategy
 * - Virtual scrolling for performance
 * - Advanced filtering/sorting options
 * - Offline support with service workers
 * - Dark mode toggle
 * - Accessibility compliance (WCAG 2.1)
 */

function App() {
  const [albums, setAlbums] = useState<AlbumData[]>([]);
  const [query, setQuery] = useState("");

  // TODO: Implement your solution here

  return (
    <div className="p-10 flex min-h-screen items-center flex-col gap-8">
      <h1 className="text-4xl font-bold italic underline">Ultimate Music</h1>
      <div className="py-8">
        <Textbox
          placeholder="Search catalog..."
          // TODO: Implement search handler
          onChange={() => {}}
          value={query}
        />
      </div>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 grid-flow-row lg:grid-cols-3 gap-8">
        {albums.length === 0 ? (
          <p className="col-span-3 text-center">Start by implementing the search and infinite scroll functionality!</p>
        ) : (
          albums.map((album) => (
            <div key={album.id}>
              <AlbumCard {...album} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
