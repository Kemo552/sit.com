import { InputHTMLAttributes } from 'react';

export default function Checkbox({
    className = '',
    ...props
}: InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            {...props}
            type="checkbox"
            className={`
                rounded border border-black dark:border-white
                text-brand dark:text-brand
                bg-transparent
                focus:ring-offset-0 focus:ring-brand dark:focus:border-brand focus:border-brand focus:outline-none
                tr__0 ${className}
                `}
        />
    );
}
