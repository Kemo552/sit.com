type LabelProps = {
    text: string;
};

export default function Label({ text }: LabelProps) {
    return (
        <span className="bg-brand text-white rounded-full text-xs px-3 py-2">
            {text}
        </span>
    );
}
