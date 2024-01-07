import { useRef } from "react";
import Arrow from "./icons/Arrow";


interface Props {
    value: number;
    onChange: (value: number) => void;
    color: string;
    min?: number,
    max?: number
}

export default function NumberInput(props: Props) {

    const { value, onChange, color, min, max } = props;

    const inputRef = useRef({} as HTMLInputElement);

    function handleChange(num = 0) {
        const { value } = inputRef.current;
        let newValue = (value === '-' || !value) ? 0 : parseInt(value);
        if (isNaN(newValue)) return;
        newValue += num;
        if (min && max && !(min <= newValue && newValue <= max)) return;
        if (min && !(min <= newValue)) return;
        if (max && !(newValue <= max)) return;
        onChange(newValue);
    }

    const border = 'border-black-alpha-200 dark:border-white-alpha-200';

    return (
        <span className={`inline-flex items-center rounded-lg border border-solid ${border}`}>
            <input
                type="text"
                value={value}
                onChange={() => handleChange()}
                ref={inputRef}
                className={`w-[66px] font-roboto text-center h-[40px] ${color} dark:text-red-50 border-solid ${border} outline-none bg-transparent`}
                style={{
                    borderRightWidth: '1px'
                }}
            />
            <span className="inline-flex flex-col">
                <span
                    className={`cursor-pointer border-solid ${border} items-center justify-center`}
                    style={{
                        borderBottomWidth: '1px'
                    }}
                    onClick={() => handleChange(+1)}
                >
                    <Arrow
                        color={color}
                    />
                </span>
                <span className="inline-flex items-center justify-center" onClick={() => handleChange(-1)}>
                    <Arrow
                        color={color}
                        className='rotate-180 cursor-pointer'
                    />
                </span>
            </span>
        </span>
    )
}