import { useDispatch, useSelector } from "react-redux";
import CollectionCard from "../components/CollectionCard";
import { clearCollection } from "../redux/features/collectionSlice";

export default function CollectionPage() {
  const collection = useSelector((state) => state.collection.items);
  const dispatch = useDispatch();

  return (
    <div className="px-8 py-6">
      {collection.length > 0 ? (
        <>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">Your Collection</h2>
            <button
              onClick={() => dispatch(clearCollection())}
              className="px-5 py-2 bg-red-600 hover:bg-red-500 text-white text-sm font-medium rounded cursor-pointer active:scale-95"
            >
              Clear Collection
            </button>
          </div>

          <div className="flex flex-wrap justify-start gap-6">
            {collection.map((item) => (
              <CollectionCard key={item.id} item={item} />
            ))}
          </div>
        </>
      ) : (
        <h2 className="text-2xl font-semibold text-slate-400">
          Your collection is empty.
        </h2>
      )}
    </div>
  );
}
