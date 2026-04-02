import { houseUrl } from "../const";
import type { House } from "../types/house";

const parseHouseData = (data: House[]) => {
    const newData = data.map(house =>
        structuredClone({
            id: house.id,
            name: house.name,
            traits: house.traits,
        })
    );
    return newData;
};

export const fetchHouseData = async () => {
    const response = await fetch(houseUrl);
    const data = (await response.json()) as House[];

    return parseHouseData(data);
};
