import React, { useState } from "react";

type DropdownProps<T extends { id: number }> = {
    options: T[];
    value?: T | null;
    renderOption: (option: T) => React.ReactNode;
    className?: string;
    title: string;
    onSelect: (option: T) => void;
};

export default function ExpandingDropdown<T extends { id: number }>({
    options,
    value = null,
    renderOption,
    className = '',
    title,
    onSelect
}: DropdownProps<T>) {

    const [open, setOpen] = useState(false);

    return (
        <div className={`w-full border border-black dark:border-white rounded-3xl px-2 py-1 ${className}`}>
            <div className={`overflow-hidden flex flex-col transition-all duration-300 ${open ? "max-h-48" : "max-h-10"}`}>

                {/* Button */}
                <button
                    type="button"
                    onClick={() => setOpen(!open)}
                    className="w-full flex items-center justify-between px-4 py-2 text-left text-lg md:text-xl capitalize"
                >
                    <span>
                        {value ? renderOption(value) : title}
                    </span>

                    <span className={`transition-transform duration-300 ${open ? "rotate-180" : "rotate-0"}`}>
                        ◡
                    </span>
                </button>

                {/* Options */}
                <div className="overflow-y-auto custom-scroll me-5">
                    <ul className="text-left">
                        {options.map((option) => (
                            <li
                                key={option.id}
                                onClick={() => {
                                    setOpen(false);
                                    onSelect(option);
                                }}
                                className={`px-4 py-2 cursor-pointer text-lg capitalize hover:text-brand
                                    ${value?.id === option.id ? "text-brand font-semibold" : ""}
                                `}
                            >
                                {renderOption(option)}
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </div>
    );
}
