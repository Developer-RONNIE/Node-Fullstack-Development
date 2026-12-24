import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../redux/features/searchSlice";

const TABS = ["photos", "videos", "gif"];

export default function Tabs() {
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activeTab);

  return (
    <div className="flex gap-4 px-8 py-4">
      {TABS.map((tab) => (
        <button
          key={tab}
          onClick={() => dispatch(setActiveTab(tab))}
          className={`px-5 py-2 rounded uppercase text-sm font-semibold cursor-pointer active:scale-95 transition ${
            activeTab === tab
              ? "bg-sky-600 text-white"
              : "bg-slate-800 text-slate-300 hover:bg-slate-700"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
