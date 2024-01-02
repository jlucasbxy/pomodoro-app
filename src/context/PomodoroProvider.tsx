/* eslint-disable @typescript-eslint/restrict-plus-operands */
import { ReactNode, createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { PomodoroState } from '../types/pomodoro-state';
import { PomodoroTypes } from '../types/pomodoro-types';

interface ContextProps {
    current: PomodoroState,
    isPaused: boolean,
    pausePomodoro: (value?: boolean) => void;
    nextPomodoro: () => void;
}

interface Props {
    children: ReactNode
}

enum ActionType {
    timer_next,
    timer,
    minutes,
    pomodoro_lenght,
    short_break,
    long_break,
    until_long_break,
    count,
    paused
}

interface Action {
    type: ActionType,
    payload?: unknown
}

interface State extends PomodoroState {
    isPaused: boolean;
    pomodoroLenght: number;
    shortBreak: number;
    longBreak: number;
    untilLongBreak: number;
    count: number;
    timer: number | undefined
}



const PomodoroContext = createContext<ContextProps | undefined>(undefined);

function reducer(state: State, { type, payload }: Action) {

    switch (type) {
        case ActionType.timer_next: {

            if (state.seconds === 59) {
                state.minutes++;
                state.seconds = 0;
            } else {
                state.seconds++;
            }

            if (state.type === PomodoroTypes.focus && state.minutes === state.pomodoroLenght) {
                state.minutes = 0;
                state.seconds = 0;
                state.count++;
                const isLongBreak = state.count === state.untilLongBreak;
                if (isLongBreak) state.count = 0;
                state.type = isLongBreak ? PomodoroTypes.long_break : PomodoroTypes.short_break;
            }

            const isEndShortBreak = state.type === PomodoroTypes.short_break && state.minutes === state.shortBreak;
            const isEndLongBreak = state.type === PomodoroTypes.long_break && state.minutes === state.longBreak;

            if (isEndLongBreak || isEndShortBreak) {
                state.type = PomodoroTypes.focus;
                state.minutes = 0;
                state.seconds = 0;
            }

            return { ...state };
        }
        case ActionType.timer:
            state.timer = payload as (number | undefined);
            return { ...state };
        case ActionType.minutes:
            state.minutes = payload as number;
            return { ...state };
        case ActionType.pomodoro_lenght:
            state.pomodoroLenght = payload as number;
            return { ...state }
        case ActionType.short_break:
            state.shortBreak = payload as number;
            return { ...state }
        case ActionType.long_break:
            state.longBreak = payload as number;
            return { ...state }
        case ActionType.until_long_break:
            state.untilLongBreak = payload as number;
            return { ...state };
        case ActionType.count:
            state.count = payload as number;
            return { ...state }
        case ActionType.paused:
            state.isPaused = payload as boolean;
            return { ...state }
        default:
            throw new Error("reducer not found");
    }

}

export function PomodoroProvider({ children }: Props) {

    const [state, dispatch] = useReducer(reducer, {
        minutes: 0,
        seconds: 0,
        type: PomodoroTypes.focus,
        pomodoroLenght: 25,
        shortBreak: 5,
        longBreak: 15,
        untilLongBreak: 4,
        count: 0,
        isPaused: true,
        timer: undefined
    });


    const createTimer = useCallback(() => {
        const interval = setInterval(() => dispatch({ type: ActionType.timer_next }), 1000);
        dispatch({ type: ActionType.timer, payload: interval });
    }, []);

    const clearTimer = useCallback(() => {
        state.timer !== undefined && clearInterval(state.timer);
        dispatch({ type: ActionType.timer, payload: undefined });
    }, [state.timer]);

    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => clearTimer, []);

    const pausePomodoro = useCallback((value?: boolean) => {
        value = value === undefined ? !state.isPaused : value
        value ? clearTimer() : createTimer();
        dispatch({ type: ActionType.paused, payload: value });
    }, [clearTimer, createTimer, state.isPaused]);


    const nextPomodoro = useCallback(() => {
        clearTimer();

        const values = {
            [PomodoroTypes.focus]: state.pomodoroLenght,
            [PomodoroTypes.long_break]: state.longBreak,
            [PomodoroTypes.short_break]: state.shortBreak
        };

        pausePomodoro(true);
        dispatch({ type: ActionType.minutes, payload: values[state.type] });
        dispatch({ type: ActionType.timer_next });

    }, [clearTimer, pausePomodoro, state.longBreak, state.pomodoroLenght, state.shortBreak, state.type]);

    const value = useMemo<ContextProps>(() => {
        const { minutes, seconds, type, isPaused } = state;
        return {
            current: { minutes, seconds, type },
            isPaused,
            nextPomodoro,
            pausePomodoro
        }
    }, [nextPomodoro, pausePomodoro, state]);

    return (
        <PomodoroContext.Provider value={value}>
            {children}
        </PomodoroContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePomodoroContext() {

    const context = useContext(PomodoroContext);

    if (!context) {
        throw new Error('useMyContext must be used within a MyContextProvider');
    }

    return context;
}
