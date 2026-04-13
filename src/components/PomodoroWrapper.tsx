import { ReactNode } from "react";
import { useColorsContext } from "../context/ColorsProvider";

interface Props {
    children: ReactNode
}

export default function PomodoroWrapper({ children }: Props) {

    const { colors } = useColorsContext();

    return (
        <div className={`${colors.bgTertiary} p-4 sm:p-12 min-h-screen flex items-center justify-center`}>
            <div className='w-full max-w-[289px] mx-auto flex flex-col items-center justify-center gap-8'>
                {children}
            </div>
        </div>
    )
}
