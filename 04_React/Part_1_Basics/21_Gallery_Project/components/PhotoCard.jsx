export default function PhotoCard({ author, imageUrl }) {
  return (
    <article className="bg-slate-900 rounded-lg overflow-hidden border border-slate-800">
      <img src={imageUrl} alt={author} className="w-full h-44 object-cover" loading="lazy" />
      <p className="p-3 text-sm font-medium truncate">{author}</p>
    </article>
  );
}
