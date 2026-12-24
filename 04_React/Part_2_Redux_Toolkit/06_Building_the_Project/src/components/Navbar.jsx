import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between py-5 px-8 bg-slate-900 border-b border-slate-800">
      <Link to="/" className="text-2xl font-semibold tracking-tight text-sky-400">
        MediaSearch
      </Link>
      <nav className="flex items-center gap-4">
        <Link
          to="/"
          className="px-4 py-2 text-sm font-medium rounded bg-slate-800 hover:bg-slate-700 transition"
        >
          Search
        </Link>
        <Link
          to="/collection"
          className="px-4 py-2 text-sm font-medium rounded bg-sky-500 text-slate-950 hover:bg-sky-400 transition"
        >
          Collection
        </Link>
      </nav>
    </header>
  );
}
