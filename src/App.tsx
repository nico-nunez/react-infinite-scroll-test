import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import Textbox from "@/components/Textbox";
import AlbumCard from "@/components/AlbumCard";

import { useDebounceSync } from "@/hooks/useDebounce";

import type { AlbumData } from "@/types";
import { API_ROUTES } from "./constants";

const ABORT_REASON = "prevent race condition";

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [isMoreItems, setIsMoreItems] = useState(false);
  const [albums, setAlbums] = useState<AlbumData[]>([]);

  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const controllerRef = useRef<AbortController>(null);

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

      if (value !== query) {
        setAlbums([]);
        setCurrentPage(1);
      }
    },
  );

  const renderedData = useMemo(
    () =>
      albums.map((item, index) => {
        if (index + 1 === albums.length) {
          return (
            <AlbumCard
              key={`${item.id}-${index}`}
              ref={loadingDivRef}
              {...item}
            />
          );
        }

        return <AlbumCard key={`${item.id}-${index}`} {...item} />;
      }),
    [albums, loadingDivRef],
  );

  useEffect(() => {
    setErrorMsg(null);
    setIsLoading(true);
    const params = new URLSearchParams({
      query,
      currentPage: currentPage.toString(),
      itemsPerPage: "20",
    });

    if (controllerRef.current) {
      controllerRef.current.abort(ABORT_REASON);
    }
    const controller = new AbortController();
    controllerRef.current = controller;

    fetch(API_ROUTES.GET_CATALOG_ITEMS + `?${params}`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => {
        setAlbums((prev) => [...prev, ...data.items]);
        setIsMoreItems(data.currentPage * data.itemsPerPage < data.totalItems);
      })
      .catch((err) => {
        if (err === ABORT_REASON) return;

        let msg = "An unknown error occurred :(";
        if (err instanceof Error) {
          msg = err.message || msg;
        }
        setErrorMsg(msg);
      })
      .finally(() => {
        setIsLoading(false);
      });

    return () => { };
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
      {errorMsg ? <p className="text-red-400 pb-8">{errorMsg}</p> : null}
      <div className="grid sm:grid-cols-1 md:grid-cols-2 grid-flow-row lg:grid-cols-3 gap-8 ">
        {!renderedData?.length && !isLoading ? (
          <p className="col-span-3 text-center">No matches found.</p>
        ) : (
          renderedData
        )}
      </div>
      <div className="py-10">
        {isLoading ? <p className="italic text-lg">Loading...</p> : null}
      </div>
    </div>
  );
}

export default App;
