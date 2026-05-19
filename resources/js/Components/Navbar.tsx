import { Link, usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";
import ActiveLink from "./ActiveLink";
import MegaMenu from "./MegaMenu";
import Sidebar from "./Sidebar";
import Grid from "./Grid";
import ThemeToggler from "./ThemeToggler";
import { links } from "@/data/navigation";
import Logo from "./Logo";

export default function Navbar() {
    // control navbar
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // mega menu & links
    const [menuItems, setMenuItems] = useState([]);
    const [expandedLink, setExpandedLink] = useState<string | null>(null);

    // backdrop blur effect
    const [visible, setVisible] = useState(true);

    // notifications & messages
    const { flash = {} } = usePage().props as any;
    const [notify, setNotify] = useState({
        show: false,
        type: '',
        message: '',
    });

    // control notifications and messages
    useEffect(() => {
        if (flash.error) {
            setNotify({
                show: true,
                type: 'error',
                message: flash.error
            });
        }

        if (flash.success) {
            setNotify({
                show: true,
                type: 'success',
                message: flash.success
            });
        }

    }, [flash.error, flash.success]);

    // set timer for notifications before disappear
    useEffect(() => {
        if (notify.show) {
            const timer = setTimeout(() => {
                setNotify(prev => ({
                    ...prev,
                    show: false,
                }));
            }, 10000)

            return () => clearTimeout(timer);
        }
    }, [notify.show]);

    // control mega menu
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

    // control navbar when scrolling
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
                className={`fixed inset-0 backdrop-blur-md z-20 transition-opacity duration-500 ease-bezier ${menuItems.length > 0 || open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
                onClick={() => close()}
            />

            {
                notify.show && (
                    <div className={`w-full text-start text-sm z-50 fixed top-0`}>
                        <div className={`py-3 px-5 md:px-16 flex flex-row justify-between
                            ${notify.type === 'success' ? "bg-green-800 text-white" : "bg-red-900 text-white"}`}>
                            {notify.message}
                            <button className="self-end btn-close text-white/80 hover:text-white"
                                onClick={
                                    () => setNotify(prev => ({ ...prev, show: false }))
                                }
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                )
            }

            <nav className={`navbar z-40
                ${scrolled ? "shadow-lg bg-black" : "bg-gradient-to-b from-black/80 to-transparent py-10"}
                ${notify.show ? "mt-8 md:mt-10" : ""}
                `}>
                <Logo />

                <Grid className="hidden lg:flex pt-3" gap="3">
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

                <div className="hidden lg:block"
                    onMouseLeave={() => clear()}>
                    {
                        menuItems.length > 0 && (
                            <MegaMenu items={menuItems} className={`tr duration-200 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`} />
                        )
                    }
                </div>

                <Grid className="grid-flow-col items-center">
                    <div className="hidden lg:block">
                        <ThemeToggler />
                    </div>
                    <Link href={links.find((link) => link.title === "Contact Us")?.href} className="btn-primary text-white border-0 dark:border dark:bg-black/50 hidden md:flex md:btn-lg">
                        Get in touch
                    </Link>
                    <button
                        className="lg:hidden text-lg text-white"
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
