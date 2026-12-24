import { useSelector } from "react-redux";
import SearchBar from "../components/SearchBar";
import Tabs from "../components/Tabs";
import ResultGrid from "../components/ResultGrid";

export default function HomePage() {
  const query = useSelector((state) => state.search.query);

  return (
    <div>
      <SearchBar />
      {query !== "" && (
        <>
          <Tabs />
          <ResultGrid />
        </>
      )}
    </div>
  );
}
