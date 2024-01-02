import { ReactNode, createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Colors } from '../types/colors';
import { usePomodoroContext } from './PomodoroProvider';
import { PomodoroTypes } from '../types/pomodoro-types';

interface ContextProps {
    colors: Colors,
    setColors: React.Dispatch<React.SetStateAction<Colors>>
}

interface Props {
    children: ReactNode
}

const ColorsContext = createContext<ContextProps | undefined>(undefined);

export function ColorsProvider(props: Props) {

    const { children } = props;

    const { current } = usePomodoroContext();

    const { type } = current;

    const [colors, setColors] = useState<Colors>({
        bgPrimary: 'bg-red-alpha-700',
        bgSecondary: 'bg-red-alpha-100',
        bgTertiary: 'bg-red-50',
        textColor: 'text-red-900',
        borderColor: 'border-red-900',
    });

    useEffect(() => {
        switch (type) {
            case PomodoroTypes.focus:
                setColors({
                    bgPrimary: 'bg-red-alpha-700',
                    bgSecondary: 'bg-red-alpha-100',
                    bgTertiary: 'bg-red-50',
                    textColor: 'text-red-900',
                    borderColor: 'border-red-900',
                });
                break;
            case PomodoroTypes.short_break:
                setColors({
                    bgPrimary: 'bg-green-alpha-700',
                    bgSecondary: 'bg-green-alpha-100',
                    bgTertiary: 'bg-green-50',
                    textColor: 'text-green-900',
                    borderColor: 'border-green-900',
                });
                break;
            case PomodoroTypes.long_break:
                setColors({
                    bgPrimary: 'bg-blue-alpha-700',
                    bgSecondary: 'bg-blue-alpha-100',
                    bgTertiary: 'bg-blue-50',
                    textColor: 'text-blue-900',
                    borderColor: 'border-blue-900',
                });
                break;
        }
    }, [setColors, type]);

    const value = useMemo(() => ({ colors, setColors }), [colors]);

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
