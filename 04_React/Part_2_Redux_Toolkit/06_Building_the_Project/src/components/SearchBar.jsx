import { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";

export default function SearchBar() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  function submitHandler(e) {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch(setQuery(text.trim()));
    setText("");
  }

  return (
    <form onSubmit={submitHandler} className="flex gap-4 px-8 py-6 bg-slate-900/60">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search photos, videos, or GIFs..."
        required
        className="w-full px-4 py-2.5 text-lg bg-slate-950 border-2 border-slate-700 rounded outline-none focus:border-sky-400"
      />
      <button
        type="submit"
        className="px-6 py-2.5 text-lg font-medium bg-sky-500 text-slate-950 rounded cursor-pointer active:scale-95 transition"
      >
        Search
      </button>
    </form>
  );
}
