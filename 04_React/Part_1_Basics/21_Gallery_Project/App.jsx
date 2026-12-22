import { useState, useEffect } from "react";
import PhotoCard from "./components/PhotoCard";

export default function App() {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGallery() {
      setLoading(true);
      try {
        const res = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=8`);
        const data = await res.json();
        setPhotos(data);
      } catch (err) {
        console.error("Gallery fetch failed:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchGallery();
  }, [page]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Photo Gallery (Page {page})</h1>
        <div className="flex gap-3">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 bg-slate-800 rounded disabled:opacity-40"
          >
            Prev
          </button>
          <button
            onClick={() => setPage((p) => p + 1)}
            className="px-4 py-2 bg-sky-500 text-slate-950 font-semibold rounded"
          >
            Next
          </button>
        </div>
      </div>

      {loading ? (
        <p className="text-slate-400">Loading photos...</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {photos.map((photo) => (
            <PhotoCard key={photo.id} author={photo.author} imageUrl={photo.download_url} />
          ))}
        </div>
      )}
    </div>
  );
}
