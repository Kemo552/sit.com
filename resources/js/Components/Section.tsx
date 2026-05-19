type SectionProps = {
    children: React.ReactNode;
    className?: string;
    minHeight?: string;
    topLine?: boolean;
    id?: string | null;
}

export default function Section({
    children,
    className = '',
    minHeight = '',
    topLine = true,
    id = null,
}: SectionProps) {
    return (
        <div id={`${id || ''}`}>
            <div className={`${topLine ? "glass-b-t mb-7 mx-4 md:mx-16" : ""}`} />
            <div className={`px-4 py-24 lg:px-16 lg:py-20 ${minHeight}` + className}>
                {children}
            </div>
        </div>
    );
}
