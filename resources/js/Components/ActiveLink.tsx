import { Link, usePage } from "@inertiajs/react";
import React, { ComponentProps } from "react";

type ActiveLinkProps = {
    href: string;
    children: React.ReactNode;
    expanded?: boolean;
    expand?: boolean;
    className?: string;
} & ComponentProps<typeof Link>;

export default function ActiveLink({
    href,
    children,
    expanded = false,
    expand = false,
    className = "",
    ...props
}: ActiveLinkProps) {
    const { url } = usePage();
    const isActive = url === href;

    return (
        <Link
            href={href}
            className={`link__white link-no-focus link-underline text-sm ${isActive || expanded ? "active text-white" : ""} ${className}`}
            {...props}
        >
            <div className="flex flex-row">
                {children}
                {expand && (<span className={`text-sm font-bold self-center ms-2 mb-1.5 transition-all duration-500 ${expanded ? "rotate-180" : ""}`}>◡</span>)}
            </div>
        </Link>
    );
}
