import { useEffect, useMemo, useState } from "react";
import { HouseCard } from "./components/HouseCard/HouseCard";
import { SearchBar } from "./components/SearchBar/SearchBar";
import { fetchHouseData } from "./lib/fetchHouseData";
import type { House } from "./types/house";
import { useDebounce } from "use-debounce";

export const App = () => {
  const [houseData, setHouseData] = useState<House[] | null>(null);
  const [query, setQuery] = useState("");
  const [debouncedQuery] = useDebounce(query, 250);
  const [cardQuery, setCardQuery] = useState<Record<string, string>>({});

  useEffect(() => {
    fetchHouseData().then(data => setHouseData(data));
  }, []);

  const handleGlobalSearchChange = (data: string) => {
    setQuery(data);
  }

  const handleCardSearchChange = (data: string, id?: string) => {
    if (id === undefined) return;
    setCardQuery(prev => ({ ...prev, [id]: data }))
  }

  const visibleCards = useMemo(
    () =>
      houseData?.filter(house => house.name.toLowerCase().match(debouncedQuery.toLowerCase())),
    [houseData, debouncedQuery]
  );

  return (
    <div className="flex flex-col gap-1 items-center">
      <SearchBar handleChange={handleGlobalSearchChange} data={query} />
      {visibleCards && <ul className="grid grid-cols-2 gap-4">
        {visibleCards.map(house =>
          <li key={house.id}>
            <HouseCard houseData={house} handleChange={handleCardSearchChange} data={cardQuery[house.id] ? cardQuery[house.id] : ""} />
          </li>
        )}
      </ul>}
    </div>);
}