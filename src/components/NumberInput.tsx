import { useRef } from "react";
import Arrow from "./icons/Arrow";


interface Props {
    value: number;
    onChange: (value: number) => void;
    color: string
}

export default function NumberInput(props: Props) {

    const { value, onChange, color } = props;

    const inputRef = useRef({} as HTMLInputElement);


    function handleChange(num = 0) {
        const value = parseInt(inputRef.current.value);
        onChange(value + num);
    }

    const border = 'border-black-alpha-200 dark:border-white-alpha-200';

    return (
        <span className={`inline-flex items-center rounded-lg border border-solid ${border}`}>
            <input
                type="text"
                value={value}
                onChange={() => handleChange()}
                min={1}
                max={99}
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