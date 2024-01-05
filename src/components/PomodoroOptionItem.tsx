import { ReactNode } from "react"
import { useColorsContext } from "../context/ColorsProvider"


interface Props {
    children: ReactNode,
    label: string
}

export default function PomodoroOptionItem({ children, label }: Props) {

    const { colors } = useColorsContext();

    return (
        <div className="flex items-center justify-between h-16">
            <span className={`font-roboto ${colors.textColor}`}>
                {label}
            </span>
            {children}
        </div>
    )
}