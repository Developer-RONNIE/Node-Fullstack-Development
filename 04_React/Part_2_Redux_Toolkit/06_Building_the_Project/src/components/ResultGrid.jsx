import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPhotos, fetchVideos, fetchGifs } from "../api/mediaApi";
import { setLoading, setResults, setError } from "../redux/features/searchSlice";
import ResultCard from "./ResultCard";

export default function ResultGrid() {
  const dispatch = useDispatch();
  const { query, activeTab, results, loading, error } = useSelector(
    (state) => state.search
  );

  useEffect(() => {
    if (!query) return;

    async function getData() {
      dispatch(setLoading());
      try {
        let normalized = [];

        if (activeTab === "photos") {
          const data = await fetchPhotos(query);
          normalized = data.results.map((item) => ({
            id: item.id,
            type: "photo",
            title: item.alt_description || "Photo",
            thumbnail: item.urls.small,
            src: item.urls.full,
            url: item.links.html
          }));
        } else if (activeTab === "videos") {
          const data = await fetchVideos(query);
          normalized = data.videos.map((item) => ({
            id: item.id,
            type: "video",
            title: item.user?.name || "Video",
            thumbnail: item.image,
            src: item.video_files?.[0]?.link,
            url: item.url
          }));
        } else if (activeTab === "gif") {
          const data = await fetchGifs(query);
          normalized = data.results.map((item) => ({
            id: item.id,
            type: "gif",
            title: item.content_description || "GIF",
            thumbnail: item.media_formats?.tinygif?.url,
            src: item.media_formats?.gif?.url,
            url: item.url
          }));
        }

        dispatch(setResults(normalized));
      } catch (err) {
        dispatch(setError(err.message));
      }
    }

    getData();
  }, [query, activeTab, dispatch]);

  if (error) return <p className="px-8 text-red-400">Error: {error}</p>;
  if (loading) return <p className="px-8 text-slate-400">Loading {activeTab}...</p>;

  return (
    <div className="flex flex-wrap justify-start gap-6 px-8 py-4">
      {results.map((item) => (
        <ResultCard key={item.id} item={item} />
      ))}
    </div>
  );
}
