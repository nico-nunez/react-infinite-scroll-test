import type { AlbumData } from "@/types";

interface AlbumCardProps extends AlbumData {
  ref?: React.Ref<HTMLDivElement>;
}

function AlbumCard({ album, artist, released, genre, ref }: AlbumCardProps) {
  return (
    <div
      ref={ref}
      className="p-6 rounded-xl inset-ring-2 inset-ring-white/10 border-neutral-500 w-80 bg-white/10"
    >
      <p className="whitespace-nowrap truncate" title={artist}>
        <span className="font-bold me-1">Artist:</span> {artist}
      </p>
      <p className="whitespace-nowrap truncate" title={album}>
        <span className="font-bold me-1">Album:</span>
        {album}
      </p>
      <p className="whitespace-nowrap truncate" title={genre}>
        <span className="font-bold me-1">Genre:</span>
        {genre}
      </p>
      <p className="whitespace-nowrap truncate" title={released}>
        <span className="font-bold me-1">Released:</span>
        {released}
      </p>
    </div>
  );
}

export default AlbumCard;
