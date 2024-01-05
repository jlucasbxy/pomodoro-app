
interface Props {
    value: boolean;
    onChange: (value: boolean) => void;
    className?: string;
}

export default function Switch(props: Props) {

    const { onChange, className, value } = props;

    const enabled = value ? 'translate-x-[14px]' : 'translate-x-0';

    return (
        <span
            className={`bg-black-alpha-200 dark:bg-white-alpha-200 w-[34px] h-[20px] rounded-full 
                        inline-flex items-center p-[2px]`}
            onClick={() => onChange(!value)}
        >
            <span className={`w-[16px] h-[16px] trasition-all duration-150
                              ease-out inline-block rounded-full ${enabled} ${className || ''}`}>
            </span>
        </span>
    )
}