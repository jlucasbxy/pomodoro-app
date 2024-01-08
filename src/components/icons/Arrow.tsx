import { IconProps } from "../../types/icon-props";

interface Props extends IconProps{
    className?: string,
}

export default function Arrow({ color, className }: Props) {

    return (
        <svg width="30" height="18" viewBox="0 0 30 18" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            <g id="Frame 15">
                <path id="Polygon 1" className={`${color} fill-current`} d="M15 5L20.1962 12.5H9.80385L15 5Z" fill="#471515" />
            </g>
        </svg>
    )
}