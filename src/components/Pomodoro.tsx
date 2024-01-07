import { usePomodoroContext } from "../context/PomodoroProvider";
import PomodoroDisplay from "./PomodoroDisplay";
import PomodoroType from "./PomodoroType";
import PomodoroWrapper from "./PomodoroWrapper";
import PomodoroControl from "./PomodoroControl";
import { useCallback, useEffect, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { PomodoroOptions as IPomodoroOptions} from "../types/pomodoro-options";
import { ActionType } from "../types/pomodoro-action-type";
import { PomodoroOptions } from "./modal/PomodoroOptions";

export default function Pomodoro() {

    const { current, pausePomodoro, nextPomodoro, options, dispatch } = usePomodoroContext();
    const { minutes, seconds, type } = current;
    const { isPaused } = options;
    const [showModal, setShowModal] = useState(false);
    const handleOpenModal = useCallback(() => setShowModal(true), []);
    const handleCloseModal = useCallback(() => setShowModal(false), []);
    const [pomodoroOption, setPomodoroOptions] = useLocalStorage<IPomodoroOptions>('pomodoroOptions');

    useEffect(()=>{
        if(pomodoroOption) dispatch(ActionType.options,pomodoroOption);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    },[]);

    useEffect(()=>{
        setPomodoroOptions(options);
    },[options, setPomodoroOptions]);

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
