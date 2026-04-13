import { useColorsContext } from "../context/ColorsProvider";
import { usePomodoroContext } from "../context/PomodoroProvider";


interface Props {
    minutes: number;
    seconds: number;
}

export default function PomodoroDisplay({ minutes, seconds }: Props) {

    const { colors } = useColorsContext();
    const { current: { paused } } = usePomodoroContext();

    const format = (value: number) => (value <= 9 ? `0${value}` : value);

    return (
        <span className={`inline-flex flex-col font-roboto text-[clamp(5rem,32vw,16rem)] 
                          leading-[0.85] ${colors.textColor} mb-4
                          transition-all duration-150 ease-out
                          ${paused ? 'font-extralight' : 'font-black'}`}>
            <span>
                {format(minutes)}
            </span>
            <span>
                {format(seconds)}
            </span>
        </span>
    )
}
