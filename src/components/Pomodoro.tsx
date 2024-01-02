import { usePomodoroContext } from "../context/PomodoroProvider";
import PomodoroDisplay from "./PomodoroDisplay";
import PomodoroType from "./PomodoroType";
import PomodoroWrapper from "./PomodoroWrapper";
import PomodoroControl from "./PomodoroControl";

export default function Pomodoro() {

    const { current, pausePomodoro, nextPomodoro, isPaused } = usePomodoroContext();
    const { minutes, seconds, type } = current;

    return (
        <PomodoroWrapper>
            <PomodoroType
                type={type}
            />
            <PomodoroDisplay
                minutes={minutes}
                seconds={seconds}
            />
            <PomodoroControl
                onPause={pausePomodoro}
                onNext={nextPomodoro}
                onOptions={() => null}
                paused={isPaused}
            />
        </PomodoroWrapper>
    );
}
