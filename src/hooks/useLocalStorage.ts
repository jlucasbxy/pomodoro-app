import { Dispatch, SetStateAction, useEffect, useState } from "react";




export function useLocalStorage<T>(key: string): [T | null, Dispatch<SetStateAction<T | null>>] {

    const [item, setItem] = useState<T | null>(() => {
        try {

            const serialized = <string>localStorage.getItem(key);
            const deserialized = <T>JSON.parse(serialized);
            if (deserialized) return deserialized;
            return null;
        } catch {
            return null;
        }
    });

    useEffect(() => {
        const serialized = JSON.stringify(item);
        localStorage.setItem(key, serialized);
    }, [item, key]);

    return [item, setItem];
}