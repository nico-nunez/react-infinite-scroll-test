import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import Textbox from "@/components/Textbox";
import AlbumCard from "@/components/AlbumCard";

import { useDebounceSync } from "@/hooks/useDebounce";

import type { AlbumData } from "@/types";
import { API_ROUTES } from "./constants";

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [isMoreItems, setIsMoreItems] = useState(false);
  const [albums, setAlbums] = useState<AlbumData[]>([]);

  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadingDivRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (isLoading || !node) return;

      if (observerRef.current) {
        observerRef.current.disconnect();
      }
      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && isMoreItems) {
          setCurrentPage((prev) => prev + 1);
        }
      });
      if (node) {
        observerRef.current.observe(node);
      }
    },
    [isLoading, isMoreItems],
  );

  const onChangeQuery = useDebounceSync(
    (evt: React.ChangeEvent<HTMLInputElement>) => {
      const { value } = evt.target;
      setQuery(value);
      setAlbums([]);
      setCurrentPage(1);
    },
  );

  const renderedData = useMemo(
    () =>
      albums.map((item, index) => (
        <div key={`${item.id}-${index}`}>
          <AlbumCard {...item} />
        </div>
      )),
    [albums],
  );

  useEffect(() => {
    setIsLoading(true);
    const params = new URLSearchParams({
      query,
      currentPage: currentPage.toString(),
      itemsPerPage: "20",
    });

    fetch(API_ROUTES.GET_CATALOG_ITEMS + `?${params}`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setAlbums((prev) => [...prev, ...data.items]);
        setIsMoreItems(data.currentPage * data.itemsPerPage < data.totalItems);
      })
      .finally(() => setIsLoading(false));
  }, [query, currentPage]);

  // JSX
  return (
    <div className="p-10 flex min-h-screen items-center flex-col gap-8">
      <h1 className="text-4xl font-bold italic underline">Ultimate Music</h1>
      <div className="py-8">
        <Textbox
          placeholder="Search catalog..."
          onChange={onChangeQuery}
          value={query}
        />
      </div>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 grid-flow-row lg:grid-cols-3 gap-8 ">
        {!renderedData?.length && !isLoading ? (
          <p className="col-span-3 text-center">No matches found.</p>
        ) : (
          renderedData
        )}
      </div>
      <div className="py-10" ref={loadingDivRef}>
        {isLoading ? <p className="italic text-lg">Loading...</p> : null}
      </div>
    </div>
  );
}

export default App;
