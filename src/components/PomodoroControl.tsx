import { useColorsContext } from "../context/ColorsProvider";
import Button from "./Button";
import Next from "./icons/Next";
import ThreeDots from "./icons/ThreeDots";
import Pause from "./icons/Pause";
import Play from "./icons/Play";


interface Props {
    onPause: () => void;
    onOptions: () => void;
    onNext: () => void;
    paused:boolean
}

export default function PomodoroControl(props: Props) {

    const { onPause, onNext, onOptions ,paused} = props;
    const { colors } = useColorsContext();
    const buttonStyles = `p-6 rounded-3xl ${colors.bgSecondary}`;

    return (
        <div className="flex gap-4 items-center">

            <Button className={buttonStyles} onClick={onOptions}>
                <ThreeDots color={colors.textColor} />
            </Button>

            <Button className={`py-8 px-12 ${colors.bgPrimary} rounded-[32px]`} onClick={onPause}>
                {paused ?
                    <Play color={colors.textColor} />
                    :
                    <Pause color={colors.textColor} />
                }
            </Button>

            <Button className={buttonStyles} onClick={onNext}>
                <Next color={colors.textColor} />
            </Button>

        </div>
    )
}