import { ReactNode, createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Colors } from '../types/colors';
import { usePomodoroContext } from './PomodoroProvider';
import { PomodoroTypes } from '../types/pomodoro-types';

interface ContextProps {
    colors: Colors;
    setColors: React.Dispatch<React.SetStateAction<Colors>>;
    setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
    darkMode: boolean
}

interface Props {
    children: ReactNode
}

const ColorsContext = createContext<ContextProps | undefined>(undefined);

export function ColorsProvider(props: Props) {

    const { children } = props;

    const { current } = usePomodoroContext();

    const [darkMode, setDarkMode] = useState(false);

    const { type } = current;

    const [colors, setColors] = useState({} as Colors);

    useEffect(() => {
        document.documentElement.classList.remove(darkMode ? 'light' : 'dark');
        document.documentElement.classList.add(darkMode ? 'dark' : 'light');
    }, [darkMode])

    useEffect(() => {
        switch (type) {
            case PomodoroTypes.focus:
                setColors({
                    bgPrimary: 'bg-red-alpha-700 dark:bg-red-alpha-700',
                    bgSecondary: 'bg-red-alpha-100 dark:bg-red-alpha-100',
                    bgTertiary: 'bg-red-50 dark:bg-red-950',
                    textColor: 'text-red-900 dark:text-red-50',
                    bdPrimary: 'border-red-900 dark:border-red-50',
                });
                return;
            case PomodoroTypes.short_break:
                setColors({
                    bgPrimary: 'bg-green-alpha-700 dark:bg-green-alpha-700',
                    bgSecondary: 'bg-green-alpha-100 dark:bg-green-alpha-100',
                    bgTertiary: 'bg-green-50 dark:bg-green-950',
                    textColor: 'text-green-900 dark:text-green-50',
                    bdPrimary: 'border-green-900 dark:border-green-50',
                });
                return;
                case PomodoroTypes.long_break:
                    setColors({
                    bgPrimary: 'bg-blue-alpha-700 dark:bg-blue-alpha-700',
                    bgSecondary: 'bg-blue-alpha-100 dark:bg-blue-alpha-100',
                    bgTertiary: 'bg-blue-50 dark:bg-blue-950',
                    textColor: 'text-blue-900 dark:text-blue-50',
                    bdPrimary: 'border-blue-900 dark:border-blue-50',
                });
                return;
        }
    }, [setColors, type]);

    const value = useMemo(() => ({ colors, setColors, setDarkMode, darkMode }), [colors, darkMode]);

    return (
        <ColorsContext.Provider value={value}>
            {children}
        </ColorsContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useColorsContext() {
    const context = useContext(ColorsContext);

    if (!context) {
        throw new Error('useMyContext must be used within a MyContextProvider');
    }
    return context;
}
