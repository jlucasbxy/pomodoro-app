import { ReactNode } from "react";
import { useColorsContext } from "../context/ColorsProvider";

interface Props {
    children: ReactNode
}

export default function PomodoroWrapper(props: Props) {

    const { children } = props;

    const {colors} = useColorsContext();

    return (
        <div className={`${colors.bgTertiary} p-12 h-screen flex items-center justify-center`}>
            <div className='w-[289px] mx-auto flex flex-col items-center justify-center gap-8'>
                {children}
            </div>
        </div>
    )
}