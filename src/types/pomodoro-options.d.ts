

export interface PomodoroOptions {
    isPaused: boolean;
    focusLenght: number;
    shortBreakLenght: number;
    longBreakLenght: number;
    untilLongBreak: number;
    autoResumeTimer: boolean;
    sound: boolean;
    notification: boolean
}