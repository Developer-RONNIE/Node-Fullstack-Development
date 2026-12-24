import { useDispatch } from "react-redux";
import { addCollection, addedToast } from "../redux/features/collectionSlice";

export default function ResultCard({ item }) {
  const dispatch = useDispatch();

  function handleSave() {
    dispatch(addCollection(item));
    dispatch(addedToast());
  }

  return (
    <article className="relative w-72 h-80 bg-slate-900 rounded-xl overflow-hidden border border-slate-800">
      <a href={item.url} target="_blank" rel="noreferrer" className="block w-full h-full">
        {item.type === "video" ? (
          <video
            src={item.src}
            autoPlay
            loop
            muted
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <img
            src={item.src}
            alt={item.title}
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
        )}
      </a>

      <div
        id="bottom-gradient"
        className="absolute bottom-0 left-0 w-full px-4 py-4 flex items-center justify-between gap-3"
      >
        <h2 className="text-sm font-semibold capitalize line-clamp-2">{item.title}</h2>
        <button
          onClick={handleSave}
          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium rounded cursor-pointer active:scale-95 shrink-0"
        >
          Save
        </button>
      </div>
    </article>
  );
}
