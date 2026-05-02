type GridProps = {
    children: React.ReactNode;
    className?: string;
    gap?: string;
}

export default function Grid({
    children,
    className = '',
    gap = '5',
    ...props
}: GridProps) {
    return (
        <div
            {...props}
            className={`grid gap-${gap}` + " " + className}>
            {children}
        </div>
    );
}
