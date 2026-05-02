import { links } from "@/data/navigation";
import { Link } from "@inertiajs/react";
import Logo from "./Logo";
import Grid from "./Grid";

export default function Footer() {
    return (
        <footer className="w-full">
            <div className="px-16">
                <Grid className="grid-flow-row md:grid-cols-3 py-8 glass-b-t" gap="0">
                    {
                        links.map((link) => (
                            link.sublinks.length > 0 ?
                                <>
                                    <Link href={link.href} className="link text-lg link-no-focus tr__300">{link.title}</Link>
                                    {link.sublinks.map((sub) => (
                                        <Link href={sub.href} className="link text-lg link-no-focus tr__300">{sub.title}</Link>
                                    ))}
                                </> :
                                <Link href={link.href} className="link text-lg link-no-focus tr__300">{link.title}</Link>
                        ))
                    }
                </Grid>
            </div>
            <Grid className="px-16 bg-black">
                <Grid className="grid-flow-col place-content-between items-center py-6 dark:glass-b-t">
                    <span className="text-white/80 text-sm">All rights reserved © {new Date().getFullYear()}</span>
                    <Logo />
                </Grid>
            </Grid>
        </footer>
    );
}
