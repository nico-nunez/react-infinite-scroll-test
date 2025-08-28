import { useEffect, useMemo, useState } from "react";

import Textbox from "@/components/Textbox";
import AlbumCard from "@/components/AlbumCard";

import type { AlbumData } from "@/types";
import { API_ROUTES } from "./constants";

function App() {
  const [albumns, setAlbums] = useState<AlbumData[]>([]);
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // TODO: Add loading state management here

  const onChangeQuery = (evt: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = evt.target;
    setQuery(value);
    setAlbums([]);
    setCurrentPage(1);
  };

  const renderedData = useMemo(
    () =>
      albumns.map((item, index) => (
        <div key={index}>
          <AlbumCard {...item} />
        </div>
      )),
    [albumns],
  );

  useEffect(() => {
    const params = new URLSearchParams({
      query,
      currentPage: currentPage.toString(),
      itemsPerPage: "10",
    });

    fetch(API_ROUTES.GET_CATALOG_ITEMS + `?${params}`)
      .then((res) => res.json())
      .then((data) => {
        if (currentPage === 1) {
          setAlbums(data.items);
        } else {
          setAlbums((prev) => [...prev, ...data.items]);
        }
      });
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
        {!renderedData?.length ? (
          <p className="col-span-3 text-center">No matches found.</p>
        ) : (
          renderedData
        )}
      </div>
      <div className="py-10">
        <button 
          onClick={() => setCurrentPage(prev => prev + 1)}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Load More
        </button>
      </div>
    </div>
  );
}

export default App;
