import { Link } from "@inertiajs/react";
import { useEffect, useState } from "react";
import ActiveLink from "./ActiveLink";
import MegaMenu from "./MegaMenu";
import Sidebar from "./Sidebar";
import Grid from "./Grid";
import ThemeToggler from "./ThemeToggler";
import { links } from "@/data/navigation";
import Logo from "./Logo";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [menuItems, setMenuItems] = useState([]);
    const [expandedLink, setExpandedLink] = useState<string | null>(null);
    const [visible, setVisible] = useState(true);

    const assignItemsToMegaMenu = (data: any, href: string) => {
        setVisible(false);

        setTimeout(() => {
            setOpen(true);
            setMenuItems(data);
            setExpandedLink(href);
            setVisible(true);
        }, 300);
    };

    const clear = () => {
        setOpen(false);
        setMenuItems([]);
        setExpandedLink(null);
    };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10 ? true : false);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll)
        }
    }, []);

    return (
        <Grid>
            <div
                className={`fixed inset-0 backdrop-blur-md z-20 transition-opacity duration-500 ease-bezier ${menuItems.length > 0 ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
                onClick={() => close()}
            />

            <nav className={`navbar z-40 ${scrolled ? "shadow-lg bg-black" : "bg-gradient-to-b from-black/80 to-transparent py-10"}`}>
                <Logo />

                <Grid className="hidden md:flex pt-3" gap="3">
                    {
                        links.map((link) => (
                            link.sublinks.length > 0 ?
                                (
                                    <ActiveLink
                                        href={link.href}
                                        expanded={expandedLink === link.href}
                                        expand={link.sublinks.length > 0}
                                        onMouseOver={() => assignItemsToMegaMenu(link.sublinks, link.href)}
                                    >
                                        {link.title}
                                    </ActiveLink>
                                )
                                : (
                                    <ActiveLink
                                        href={link.href}
                                        expanded={expandedLink === link.href}
                                        expand={link.sublinks.length > 0}
                                        onMouseOver={() => clear()}
                                    >
                                        {link.title}
                                    </ActiveLink>
                                )
                        ))
                    }
                </Grid>

                <div className="hidden md:block"
                    onMouseLeave={() => clear()}>
                    {
                        menuItems.length > 0 && (
                            <MegaMenu items={menuItems} className={`tr duration-200 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`} />
                        )
                    }
                </div>

                <Grid className="grid-flow-col items-center">
                    <ThemeToggler />
                    <Link href="/#contact" className="btn-secondary btn-primary text-white border-0 dark:border dark:bg-black/50 hidden md:flex md:btn-lg">
                        Get in touch
                    </Link>
                    <button
                        className="md:hidden text-lg text-white"
                        onClick={() => setOpen(true)}
                    >
                        ☰
                    </button>
                </Grid>
            </nav >

            <Sidebar open={open} setOpen={setOpen} links={links} />
        </Grid>
    );
}
