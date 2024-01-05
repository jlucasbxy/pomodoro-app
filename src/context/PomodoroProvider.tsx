/* eslint-disable @typescript-eslint/restrict-plus-operands */
import {ReactNode, createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { PomodoroState } from '../types/pomodoro-state';
import { PomodoroTypes } from '../types/pomodoro-types';
import { ActionType } from '../types/pomodoro-action-type';



interface Props {
    children: ReactNode
}

interface Action {
    type: ActionType,
    payload?: unknown
}

interface PomodoroOptions {
    isPaused: boolean;
    focusLenght: number;
    shortBreakLenght: number;
    longBreakLenght: number;
    untilLongBreak: number;
}

interface State extends PomodoroState, PomodoroOptions {
    count: number;
    timer: number | undefined
}

type dispatchAction = (type: ActionType, payload: (number | boolean)) => void;

interface ContextProps {
    options: PomodoroOptions;
    current: PomodoroState;
    pausePomodoro: (value?: boolean) => void;
    nextPomodoro: () => void;
    dispatch: dispatchAction;
}

const PomodoroContext = createContext<ContextProps | undefined>(undefined);

function reducer(state: State, { type, payload }: Action) {

    switch (type) {
        case ActionType.timer_next: {

            state.seconds = state.seconds === 59 ? 0 : state.seconds + 1;
            !state.seconds && state.minutes++;

            const isEnd = (t: PomodoroTypes, m: number) => (t === state.type && state.minutes === m && state.seconds);

            if (isEnd(PomodoroTypes.focus, state.focusLenght)) {
                state.seconds = state.minutes = 0;
                state.count = state.count + 1 === state.untilLongBreak ? 0 : state.count + 1;
                state.type = state.count ? PomodoroTypes.short_break : PomodoroTypes.long_break;
            }

            if (isEnd(PomodoroTypes.short_break, state.shortBreakLenght) ||
                isEnd(PomodoroTypes.long_break, state.longBreakLenght)) {
                state.seconds = state.minutes = 0;
                state.type = PomodoroTypes.focus;
            }

            return { ...state };
        }
        case ActionType.timer:
            state.timer = payload as (number | undefined);
            return { ...state };
        case ActionType.minutes:
            state.minutes = payload as number;
            return { ...state };
        case ActionType.focus_length:
            state.focusLenght = payload as number;
            return { ...state }
        case ActionType.short_break_length:
            state.shortBreakLenght = payload as number;
            return { ...state }
        case ActionType.long_break_length:
            state.longBreakLenght = payload as number;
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
        focusLenght: 25,
        shortBreakLenght: 5,
        longBreakLenght: 15,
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
            [PomodoroTypes.focus]: state.focusLenght,
            [PomodoroTypes.long_break]: state.longBreakLenght,
            [PomodoroTypes.short_break]: state.shortBreakLenght
        };

        pausePomodoro(true);
        dispatch({ type: ActionType.minutes, payload: values[state.type] });
        dispatch({ type: ActionType.timer_next });

    }, [clearTimer, pausePomodoro, state.longBreakLenght, state.focusLenght, state.shortBreakLenght, state.type]);


    const value = useMemo<ContextProps>(() => {

        const {
            minutes,
            seconds,
            type,
            isPaused,
            focusLenght,
            shortBreakLenght,
            longBreakLenght,
            untilLongBreak
        } = state;

        const _dispatch:dispatchAction = (type,payload) => dispatch({ type, payload });

        return {
            current: { minutes, seconds, type },
            options: { focusLenght, shortBreakLenght, longBreakLenght, untilLongBreak, isPaused },
            nextPomodoro,
            pausePomodoro,
            dispatch: _dispatch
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
