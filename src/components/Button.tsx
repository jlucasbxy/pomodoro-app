import { ReactNode } from "react"


interface Props {
    children: ReactNode,
    onClick?: () => void,
    className: string
}

export default function Button({ children, onClick, className }: Props) {

    return (
        <button onClick={() => onClick?.()} className={`flex h-min items-center justify-center ${className}`}>
            {children}
        </button>
    )
}