import { Link } from "@inertiajs/react";
import { useState } from "react";
import ExpandedNavItems from "./ExpandedNavItems";

type SidebarLink = {
    title: string;
    href: string;
    sublinks?: SidebarLink[];
};

type SidebarProps = {
    links: SidebarLink[];
    open: boolean;
    setOpen: (open: boolean) => void;
};

export default function Sidebar({ links, open = false, setOpen }: SidebarProps) {
    const [expanded, setExpanded] = useState<string | null>(null);
    return (
        <div className={`md:hidden fixed inset-0 z-40 ${open ? "pointer-events-auto" : "pointer-events-none"}`}>

            {/* SIDEBAR */}
            <div className={`absolute right-0 top-0 h-full bg-black w-full glass glass-b-s shadow-xl px-4 py-6 flex flex-col gap-10 ease-bezier transform transition-transform duration-500 ${open ? "translate-x-0" : "translate-x-full"
                }`}
            >
                {/* Header */}
                <div className="flex flex-row justify-between border-b border-white/10 pb-5">
                    <Link href={"/"}>
                        <div className="flex flex-row items-center">
                            <span className="logo me-3">S.I.T</span>
                            <span className="border-s-2 border-brand ps-3 md:py-2 text-sm text-white/80">
                                Syrian Information Technology
                            </span>
                        </div>
                    </Link>

                    <button className="self-end btn-close text-xl" onClick={() => setOpen(false)}>
                        ✕
                    </button>
                </div>

                {/* Links listing */}
                <ExpandedNavItems links={links} expanded={expanded} setExpanded={setExpanded} />

                {/* Footer */}
                <div className="border-white/10 px-6 py-4 flex flex-col text-sm text-white/60 mt-auto border-t">
                    <span>© {new Date().getFullYear()} <span className="text-brand font-bold">SIT</span></span>
                    <div className="flex justify-around mt-2 md:mt-0">
                        <Link href="#" className="link__white link-no-focus">Privacy</Link>
                        <Link href="#" className="link__white link-no-focus">Terms</Link>
                    </div>
                </div>
            </div>
        </div >
    );
}
