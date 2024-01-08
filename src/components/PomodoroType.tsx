import { useColorsContext } from "../context/ColorsProvider";
import { PomodoroTypes } from "../types/pomodoro-types";
import Brain from "./icons/Brain";
import Coffee from "./icons/Coffee";


interface Props {
    type: PomodoroTypes
}

export default function PomodoroType({ type }: Props) {

    const { colors } = useColorsContext();

    const typesInfo = {
        [PomodoroTypes.focus]: ['Focus', <Brain color={colors.textColor} />],
        [PomodoroTypes.long_break]: ['Long Break', <Coffee color={colors.textColor} />],
        [PomodoroTypes.short_break]: ['Short Break', <Coffee color={colors.textColor} />]
    }

    const [name, icon] = typesInfo[type];

    return (
        <span className={
            `${colors.bgSecondary}
                rounded-full px-4 py-2 text-2xl 
                font-medium border-2 border-solid
                inline-flex
                gap-2 
                font-roboto
                ${colors.textColor}
                ${colors.bdPrimary}`}
        >
            {icon}{name}
        </span>
    )
}