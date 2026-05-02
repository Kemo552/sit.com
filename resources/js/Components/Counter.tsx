import { useEffect, useState } from "react";

type CounterProps = {
    value: number;
    duration?: number;
}
export default function Counter({ value, duration = 2000 }: CounterProps) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let start = 0;
        const increment = value / (duration / 16);
        const step = () => {
            start += increment;
            if (start < value) {
                setCount(Math.floor(start));
                requestAnimationFrame(step)
            } else {
                setCount(value);
            }
        };
        step();
    }, [value, duration]);

    return (
        <span>{count}</span>
    );
}
