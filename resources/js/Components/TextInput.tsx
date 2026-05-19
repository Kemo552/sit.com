import {
    forwardRef,
    InputHTMLAttributes,
    useEffect,
    useImperativeHandle,
    useRef,
} from 'react';

export default forwardRef(function TextInput(
    {
        type = 'text',
        className = '',
        isFocused = false,
        ...props
    }: InputHTMLAttributes<HTMLInputElement> & { isFocused?: boolean },
    ref,
) {
    const localRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(ref, () => ({
        focus: () => localRef.current?.focus(),
    }));

    useEffect(() => {
        if (isFocused) {
            localRef.current?.focus();
        }
    }, [isFocused]);

    return (
        <input
            {...props}
            type={type}
            className={
                `dark:border-white border-black dark:text-white text-black bg-transparent
                rounded-full px-6 dark:placeholder-white placeholder-black [&:not(:placeholder-shown)]:bg-transparent
                focus:outline-none focus:ring-2 focus:ring-brand focus:border-none tr__0 ` +
                className
            }
            ref={localRef}
        />
    );
});
