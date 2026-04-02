import type { ChangeEvent } from "react";

interface SearchBarProps {
    handleChange: (data: string, id?: string) => void;
    id?: string;
    data?: string;
}


export const SearchBar = ({ handleChange, data, id }: SearchBarProps) => {
    const handleInput = (event: ChangeEvent<HTMLInputElement>) => {
        return handleChange(event.target.value, id || undefined);
    }

    return <input onChange={handleInput} value={data} className="border p-1 mb-2" />
}