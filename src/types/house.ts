import type { Trait } from "./trait";

export interface House {
    id: string;
    name: string;
    traits: Trait[];
}
