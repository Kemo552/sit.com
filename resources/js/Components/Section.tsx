type SectionProps = {
    children: React.ReactNode;
    className?: string;
    minHeight?: string;
    topLine?: boolean;
}

export default function Section({ children, className = '', minHeight = '', topLine = true }: SectionProps) {
    return (
        <div>
            <div className={`${topLine ? "glass-b-t mb-7 mx-4 md:mx-16" : ""}`} />
            <div className={`px-4 py-24 lg:px-16 lg:py-20 ${minHeight}` + className}>
                {children}
            </div>
        </div>
    );
}
