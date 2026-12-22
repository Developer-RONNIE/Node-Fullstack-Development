export default function FeatureCard({ tag, title, desc }) {
  return (
    <article className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-6">
      <span className="w-9 h-9 rounded-full bg-sky-500/20 text-sky-400 font-bold flex items-center justify-center text-sm">
        {tag}
      </span>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-slate-400">{desc}</p>
      </div>
    </article>
  );
}
