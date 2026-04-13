import { ReactNode, createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from 'react';
import { PomodoroState } from '../types/pomodoro-state';
import { PomodoroTypes } from '../types/pomodoro-types';
import { ActionType } from '../types/pomodoro-action-type';
import { useAudioContext } from './AudioProvider';
import { useNotification } from '../hooks/useNotification';
import PomoIcon from '../assets/PomoIcon.svg';

interface Props {
    children: ReactNode
}

interface Action {
    type: ActionType,
    payload?: unknown
}

interface PomodoroOptions {
    focusLenght: number;
    shortBreakLenght: number;
    longBreakLenght: number;
    untilLongBreak: number;
    autoResumeTimer: boolean;
    sound: boolean;
    notification: boolean
}

interface State extends PomodoroState, PomodoroOptions {
    count: number;
    timer: number | null
}

type dispatchAction = (type: ActionType, payload: (number | boolean | PomodoroOptions)) => (void);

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
            if (!state.seconds) state.minutes++;

            const isEnd = (t: PomodoroTypes, m: number) => (t === state.type && state.minutes === m && state.seconds === 0);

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
            state.timer = payload as number;
            return { ...state };
        case ActionType.timer_clear:
            state.timer && clearInterval(state.timer);
            state.timer = null;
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
            state.paused = payload as boolean;
            return { ...state }
        case ActionType.auto_resume_timer:
            state.autoResumeTimer = payload as boolean;
            return { ...state }
        case ActionType.sound:
            state.sound = payload as boolean;
            return { ...state }
        case ActionType.notification:
            state.notification = payload as boolean;
            return { ...state }
        case ActionType.options:
            return { ...state, ...payload as PomodoroOptions }
        default:
            return state;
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
        paused: true,
        timer: null,
        autoResumeTimer: false,
        sound: true,
        notification: true
    });

    const { playAudio } = useAudioContext();
    const { notify } = useNotification();
    const oldTypeRef = useRef(state.type);
    const timerRef = useRef<number | null>(null);

    const createTimer = useCallback(() => {
        if (timerRef.current) return;
        const interval = setInterval(() => dispatch({ type: ActionType.timer_next }), 1000);
        timerRef.current = interval;
        dispatch({ type: ActionType.timer, payload: interval });
    }, []);

    const clearTimer = useCallback(() => {
        timerRef.current = null;
        dispatch({ type: ActionType.timer_clear });
    }, []);

    const notifyPomodoro = useCallback((type: PomodoroTypes) => {

        const messages = {
            [PomodoroTypes.focus]: {
                title: 'Focus',
                body: 'O pomodoro acabou'
            },
            [PomodoroTypes.short_break]: {
                title: 'Short Break',
                body: 'A pausa acabou'
            },
            [PomodoroTypes.long_break]: {
                title: 'Long Break',
                body: 'A pausa acabou'
            }
        }

        notify({ icon: PomoIcon, ...messages[type] });
    }, [notify]);

    useEffect(() => clearTimer, [clearTimer]);

    useEffect(() => {
        if (oldTypeRef.current !== state.type && state.timer) {
            if (!state.autoResumeTimer) {
                clearTimer();
                dispatch({ type: ActionType.paused, payload: true });
            }
            if (state.sound) playAudio();
            if (state.notification) notifyPomodoro(state.type);
            oldTypeRef.current = state.type;
        }
    }, [clearTimer, notify, notifyPomodoro, playAudio, state.autoResumeTimer, state.notification, state.sound, state.timer, state.type]);

    const pausePomodoro = useCallback((value?: boolean) => {
        value = value === undefined ? !state.paused : value
        value ? clearTimer() : createTimer();
        dispatch({ type: ActionType.paused, payload: value });
    }, [clearTimer, createTimer, state.paused]);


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

    const _dispatch: dispatchAction = useCallback((type, payload) => dispatch({ type, payload }), []);

    const value = useMemo<ContextProps>(() => {

        const {
            minutes,
            seconds,
            type,
            paused,
            focusLenght,
            shortBreakLenght,
            longBreakLenght,
            untilLongBreak,
            autoResumeTimer,
            sound,
            notification
        } = state;


        return {
            current: { minutes, seconds, type, paused },
            options: { focusLenght, shortBreakLenght, longBreakLenght, untilLongBreak, autoResumeTimer, sound, notification },
            nextPomodoro,
            pausePomodoro,
            dispatch: _dispatch
        }
    }, [_dispatch, nextPomodoro, pausePomodoro, state]);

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
