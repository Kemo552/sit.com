import React, { useState } from "react";
type Option = { label: string; value: string; }
type DropdownProps = { options: Option[]; className?: string; }
export default function ExpandingDropdown({ options, className = '' }: DropdownProps) {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(options[0]);
    return (
        <div className={`w-full border border-black dark:border-white rounded-3xl px-2 py-1 ${className}`}>
            <div className={`overflow-hidden tr tr__500 ease-in flex flex-col ${open ? "max-h-48" : "max-h-10"}`}>
                {/* Button */}
                <button type="button" onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-4 py-2 text-left text-lg md:text-xl focus:outline-none" >
                    <span>{selected.label}</span>
                    <span className={`tr__tr tr__500 font-bold ${open ? "rotate-180" : "rotate-0"}`}>◡</span>
                </button>
                {/* Options */}
                <div className="overflow-hidden overflow-y-auto custom-scroll me-5 focus:outline-none">
                    <ul className="flex-1 text-left">
                        {
                            options.slice(1).map((option) => (<li key={option.value} onClick={() => { setSelected(option); setOpen(false); }} className="px-4 py-2 hover:text-brand cursor-pointer text-lg" >
                                {option.label}
                            </li>))}
                    </ul>
                </div>
            </div>
        </div >
    );
}
