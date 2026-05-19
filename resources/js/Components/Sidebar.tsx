import { Link } from "@inertiajs/react";
import { useState } from "react";
import ExpandedNavItems from "./ExpandedNavItems";
import Logo from "./Logo";
import Grid from "./Grid";
import ThemeToggler from "./ThemeToggler";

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
        <div className={`lg:hidden fixed inset-0 z-50 ${open ? "pointer-events-auto" : "pointer-events-none"}`}>

            {/* SIDEBAR */}
            <div className={`absolute right-0 top-0 h-full bg-black w-full md:w-3/5 glass glass-b-s shadow-xl px-4 py-6 flex flex-col gap-10 ease-bezier transform transition-transform duration-500 ${open ? "translate-x-0" : "translate-x-full"
                }`}
            >
                {/* Header */}
                <Grid className="grid-flow-col place-content-between items-center border-b border-white/10 pb-5">
                    <Logo />

                    <div className="w-fit">
                        <ThemeToggler />
                    </div>

                    <button className="ml-auto btn-close text-xl" onClick={() => setOpen(false)}>
                        ✕
                    </button>
                </Grid>

                {/* Links listing */}
                <ExpandedNavItems links={links} expanded={expanded} setExpanded={setExpanded} />

                {/* Footer */}
                <div className=" px-6 py-0 flex flex-col text-sm text-white/60 mt-auto text-center md:text-end">
                    <span className="border-b border-white/10 mb-2">© {new Date().getFullYear()} <span className="text-brand font-bold">SIT</span></span>
                    <Grid className="grid-flow-col md:mt-0 md:justify-start" gap="0">
                        <Link href="#" className="link__white link-no-focus">Privacy policy</Link>
                        <Link href="#" className="link__white link-no-focus">Terms of use</Link>
                    </Grid>
                </div>
            </div>
        </div >
    );
}
