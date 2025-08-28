export const API_ROUTES = Object.freeze({
  BASE_URL: "https://api.ultimate.music.com",
  get GET_CATALOG_ITEMS() {
    return this.BASE_URL + "/catalog";
  },
  get TEST() {
    return this.BASE_URL + "/test";
  },
});
