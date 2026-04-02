import { useDebounce } from "use-debounce";
import type { House } from "../../types/house"
import { SearchBar } from "../SearchBar/SearchBar"
import { memo, useMemo } from "react";

interface HouseCardProps {
    houseData: House;
    handleChange: (data: string, id?: string) => void;
    data?: string;
}

export const HouseCard = memo(({ houseData, handleChange, data }: HouseCardProps) => {
    const query = data ? data : "";
    const [debouncedQuery] = useDebounce(query, 250);
    const visibleTraits = useMemo(
        () =>
            houseData.traits.filter(trait => trait.name.toLowerCase().match(debouncedQuery.toLowerCase())),
        [houseData, debouncedQuery]
    );

    return (
        <div className="border px-4 py-5 rounded-[16px]">
            <h2 className="text-[16px] semibold text-center mb-2">{houseData.name}</h2>
            <SearchBar handleChange={handleChange} id={houseData.id} data={data} />
            {visibleTraits && <ul className="flex flex-col gap-2">
                {visibleTraits.map(trait =>
                    <li key={trait.id}>
                        <p className="text-[14px]">{trait.name}</p>
                    </li>)}
            </ul>}
        </div>);
});