import { ReactNode } from "react"


interface Props {
    children: ReactNode,
    onClick?: () => void,
    className: string
}

export default function Button(props: Props) {

    const { children, onClick, className } = props;

    return (
        <button onClick={() => onClick?.()} className={`flex h-min items-center justify-center ${className}`}>
            {children}
        </button>
    )
}