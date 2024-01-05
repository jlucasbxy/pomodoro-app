import { usePomodoroContext } from "../context/PomodoroProvider";
import PomodoroDisplay from "./PomodoroDisplay";
import PomodoroType from "./PomodoroType";
import PomodoroWrapper from "./PomodoroWrapper";
import PomodoroControl from "./PomodoroControl";
import { PomodoroOptions } from "./modal/PomodoroOptions";
import { useCallback, useState } from "react";

export default function Pomodoro() {

    const { current, pausePomodoro, nextPomodoro, options } = usePomodoroContext();
    const { minutes, seconds, type } = current;
    const { isPaused } = options;
    const [showModal, setShowModal] = useState(false);
    const handleOpenModal = useCallback(() => setShowModal(true), []);
    const handleCloseModal = useCallback(() => setShowModal(false), []);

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
                onOptions={handleOpenModal}
                paused={isPaused}
            />
            {showModal && <PomodoroOptions onClose={handleCloseModal} />}
        </PomodoroWrapper>
    );
}
