import { Link } from "@inertiajs/react";

type LogoProps = {
    interchange?: boolean;
    small?: boolean;
    className?: string;
}

export default function Logo({
    interchange = false,
    small = false,
    className = '',
}: LogoProps) {
    return (
        <Link href={"/"}>
            <div className={`flex flex-row items-center ${className}`}>
                <span className={`me-3 logo ${interchange ? 'text-black dark:text-white' : 'text-white'}`}>S.I.T</span>
                {
                    !small &&
                    <span className={`border-s-2 border-brand ps-3 md:py-2 text-sm text-start ${interchange ? 'text-black/80 dark:text-white/80' : 'text-white/80'}`}>
                        Syrian Information Technology
                    </span>
                }
            </div>
        </Link>
    );
}
