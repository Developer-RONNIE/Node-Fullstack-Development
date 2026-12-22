import { useState } from "react";

export default function App() {
  const [heading, setHeading] = useState("");
  const [details, setDetails] = useState("");
  const [notes, setNotes] = useState([]);

  function handleAddNote(e) {
    e.preventDefault();
    if (!heading.trim() || !details.trim()) return;

    setNotes((prev) => [...prev, { id: Date.now(), heading: heading.trim(), details: details.trim() }]);
    setHeading("");
    setDetails("");
  }

  function handleDeleteNote(id) {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 grid md:grid-cols-2 gap-8">
      <form onSubmit={handleAddNote} className="space-y-4">
        <h1 className="text-2xl font-bold">Add Note</h1>
        <input
          type="text"
          value={heading}
          onChange={(e) => setHeading(e.target.value)}
          placeholder="Note Title"
          className="w-full p-3 rounded bg-slate-900 border border-slate-700"
        />
        <textarea
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Write note details..."
          rows={4}
          className="w-full p-3 rounded bg-slate-900 border border-slate-700"
        />
        <button type="submit" className="w-full py-2.5 bg-sky-500 text-slate-950 font-semibold rounded">
          Save Note
        </button>
      </form>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Your Notes ({notes.length})</h2>
        <div className="grid gap-3">
          {notes.map((note) => (
            <article key={note.id} className="bg-slate-900 border border-slate-800 p-4 rounded flex justify-between items-start gap-4">
              <div>
                <h3 className="font-semibold text-lg">{note.heading}</h3>
                <p className="text-sm text-slate-400">{note.details}</p>
              </div>
              <button
                onClick={() => handleDeleteNote(note.id)}
                className="px-3 py-1 bg-red-600 text-white text-xs rounded"
              >
                Delete
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
