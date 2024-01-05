import { useColorsContext } from "../context/ColorsProvider";
import { usePomodoroContext } from "../context/PomodoroProvider";


interface Props {
    minutes: number;
    seconds: number;
}

export default function PomodoroDisplay(props: Props) {

    const { minutes, seconds } = props;

    const { colors } = useColorsContext();
    const { options: { isPaused } } = usePomodoroContext();

    const format = (value: number) => (value <= 9 ? `0${value}` : value);

    return (
        <span className={`inline-flex flex-col font-roboto text-[256px] 
                          leading-[217.60px] ${colors.textColor} mb-4
                          trasition-all duration-150 ease-out
                          ${isPaused ? 'font-extralight' : 'font-black'}`}>
            <span>
                {format(minutes)}
            </span>
            <span>
                {format(seconds)}
            </span>
        </span>
    )
}