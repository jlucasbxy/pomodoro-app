import { createPortal } from "react-dom";
import { useColorsContext } from "../../context/ColorsProvider";
import Close from "../icons/Close";
import PomodoroOptionItem from "../PomodoroOptionItem";
import Switch from "../Switch";
import NumberInput from "../NumberInput";
import { usePomodoroContext } from "../../context/PomodoroProvider";
import { ActionType } from "../../types/pomodoro-action-type";
import { MouseEventHandler, useCallback, useRef } from "react";

interface Props {
    onClose: () => void;
}

export function PomodoroOptions({ onClose }: Props) {


    const { colors, setDarkMode, darkMode } = useColorsContext();
    const { dispatch, options } = usePomodoroContext();
    const wrapperRef = useRef({} as HTMLDivElement);

    const portalRoot = document.getElementById("portal-root") as HTMLElement;
    const { focusLenght, untilLongBreak, shortBreakLenght, longBreakLenght, autoResumeTimer, sound ,notification} = options;

    const handleCloseWrapper: MouseEventHandler = ({ target }) => { target === wrapperRef.current && onClose(); };

    const handleDarkMode = useCallback((value: boolean) => setDarkMode(value), [setDarkMode]);
    const handleFocusLenght = useCallback((payload: number) => dispatch(ActionType.focus_length, payload), [dispatch]);
    const handleUntilLongBreak = useCallback((payload: number) => dispatch(ActionType.until_long_break, payload), [dispatch]);
    const handleShortBreakLenght = useCallback((payload: number) => dispatch(ActionType.short_break_length, payload), [dispatch]);
    const handleLongBreakLenght = useCallback((payload: number) => dispatch(ActionType.long_break_length, payload), [dispatch]);
    const handleAutoResumeTimer = useCallback((payload: boolean) => dispatch(ActionType.auto_resume_timer, payload), [dispatch]);
    const handleSound = useCallback((payload: boolean) => dispatch(ActionType.sound, payload), [dispatch]);
    const handleNotification = useCallback((payload: boolean) => dispatch(ActionType.notification, payload), [dispatch]);

    return createPortal(
        <div
            ref={wrapperRef}
            onClick={handleCloseWrapper}
            className={`fixed h-screen w-screen 
                        top-0 left-0 flex items-center 
                        justify-center bg-black-alpha-100 dark:bg-white-alpha-100
            `}>
            <div className={`modal h-[610px] w-[448px] ${colors.bgTertiary} rounded-3xl p-6 shadow-primary`}>

                <div className="flex justify-between items-center mb-6">
                    <span className={`font-bold text-2xl font-roboto ${colors.textColor}`}>
                        Settings
                    </span>
                    <span className="cursor-pointer" onClick={onClose}>
                        <Close color={colors.textColor} />
                    </span>
                </div>

                <PomodoroOptionItem label='Dark Mode'>
                    <Switch
                        value={darkMode}
                        onChange={handleDarkMode}
                        className={colors.bgTertiary}
                    />
                </PomodoroOptionItem>

                <PomodoroOptionItem label='Focus Length'>
                    <NumberInput
                        value={focusLenght}
                        color={colors.textColor}
                        onChange={handleFocusLenght}
                        min={1}
                        max={99}
                    />
                </PomodoroOptionItem>

                <PomodoroOptionItem label='Pomodoros until long break'>
                    <NumberInput
                        value={untilLongBreak}
                        color={colors.textColor}
                        onChange={handleUntilLongBreak}
                        min={1}
                        max={99}
                    />
                </PomodoroOptionItem>

                <PomodoroOptionItem label='Short break lenght'>
                    <NumberInput
                        value={shortBreakLenght}
                        color={colors.textColor}
                        onChange={handleShortBreakLenght}
                        min={1}
                        max={99}
                    />
                </PomodoroOptionItem>

                <PomodoroOptionItem label='Long break lenght'>
                    <NumberInput
                        value={longBreakLenght}
                        color={colors.textColor}
                        onChange={handleLongBreakLenght}
                        min={1}
                        max={99}
                    />
                </PomodoroOptionItem>

                <PomodoroOptionItem label='Auto resume timer'>
                    <Switch
                        value={autoResumeTimer}
                        onChange={handleAutoResumeTimer}
                        className={colors.bgTertiary}
                    />
                </PomodoroOptionItem>

                <PomodoroOptionItem label='Sound'>
                    <Switch
                        value={sound}
                        onChange={handleSound}
                        className={colors.bgTertiary}
                    />
                </PomodoroOptionItem>

                <PomodoroOptionItem label='Notifications'>
                    <Switch
                        value={notification}
                        onChange={handleNotification}
                        className={colors.bgTertiary}
                    />
                </PomodoroOptionItem>

            </div>
        </div>
        , portalRoot);

}
