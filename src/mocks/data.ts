// ======== DON'T TOUCH =========
import { faker } from "@faker-js/faker";
import type { AlbumData } from "../types";

const generateMusicCatalog = (num: number) => {
  return Array.from(
    { length: num },
    (_, index): AlbumData => ({
      id: index + 1,
      album: faker.music.album(),
      artist: faker.music.artist(),
      released: faker.date
        .between({ from: "1950-01-01", to: Date.now() })
        .toLocaleDateString(undefined, {
          year: "numeric",
        }),
      genre: faker.music.genre(),
    }),
  );
};

export const catalog = generateMusicCatalog(1000);
// ======== DON'T TOUCH =========
