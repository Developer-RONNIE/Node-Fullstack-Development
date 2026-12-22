// Drop into src/App.jsx of a Vite + Tailwind CSS React project
export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="max-w-md bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
        <h1 className="text-2xl font-bold text-sky-400">Tailwind CSS in React</h1>
        <p className="text-slate-300 text-sm">
          Utility classes like <code>flex</code>, <code>p-6</code>, and <code>rounded-xl</code> style components directly inside JSX.
        </p>
        <button className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold rounded-lg">
          Get Started
        </button>
      </div>
    </div>
  );
}
