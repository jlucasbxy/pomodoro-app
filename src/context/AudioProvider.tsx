import { ReactNode, createContext, useCallback, useContext, useMemo, useRef } from 'react';
import alarmWood from '../assets/alarm-wood.mp3';

interface ContextProps {
    playAudio: () => void
}

interface Props {
    children: ReactNode
}

const AudioContext = createContext<ContextProps | undefined>(undefined);

export function AudioProvider({ children }: Props) {

    const audioRef = useRef({} as HTMLAudioElement);
    const playAudio = useCallback(() => { void audioRef.current.play() }, []);
    const value = useMemo(() => ({ playAudio }), [playAudio]);

    return (
        <AudioContext.Provider value={value}>
            <>
                <audio
                    src={alarmWood}
                    ref={audioRef}
                    className='mb-4'
                />
                {children}
            </>
        </AudioContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAudioContext() {
    const context = useContext(AudioContext);

    if (!context) {
        throw new Error('useMyContext must be used within a MyContextProvider');
    }
    return context;
}
