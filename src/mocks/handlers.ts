// ======== DON'T TOUCH =========
import { http, delay, HttpResponse } from "msw";

import { catalog } from "./data";
import { API_ROUTES } from "@/constants/index";

const ITEMS_PER_PAGE = 10;

export const handlers = [
  http.get(API_ROUTES.TEST, async () => {
    await delay(Math.floor(Math.random() * 1000) + 200);

    return HttpResponse.json({
      message: "this is a testing api :)",
    });
  }),

  http.get(API_ROUTES.GET_CATALOG_ITEMS, async ({ request }) => {
    const url = new URL(request.url);

    // Get param values
    let currentPage = parseInt(url.searchParams.get("currentPage") ?? "");
    if (isNaN(currentPage)) {
      currentPage = 1;
    }

    let itemsPerPage = parseInt(url.searchParams.get("itemsPerPage") ?? "");
    if (isNaN(itemsPerPage)) {
      itemsPerPage = ITEMS_PER_PAGE;
    }

    const searchQuery = url.searchParams.get("query") ?? "";
    const queryLower = searchQuery.toLowerCase();

    await delay(Math.floor(Math.random() * 1000) + 200);

    // Filter the data based on the search query
    const filteredData = catalog.filter(
      (item) =>
        item.genre.toLowerCase().includes(queryLower) ||
        item.released.includes(queryLower) ||
        item.artist.toLowerCase().includes(queryLower) ||
        item.album.toLowerCase().includes(queryLower),
    );

    // Calculate pagination
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = filteredData.slice(
      startIndex,
      startIndex + itemsPerPage,
    );

    return HttpResponse.json({
      currentPage,
      itemsPerPage,
      items: paginatedData,
      totalItems: filteredData.length,
    });
  }),
];
// ======== DON'T TOUCH =========
