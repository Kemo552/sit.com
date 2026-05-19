import { links } from "@/data/navigation";
import { Link } from "@inertiajs/react";
import Logo from "./Logo";
import Grid from "./Grid";
import TextInput from "./TextInput";
import Checkbox from "./Checkbox";

export default function Footer() {
    const partners = [
        {
            id: 1,
            src: "/assets/partners/google-cloud.svg",
            title: "Google Cloud",
        },
        {
            id: 2,
            src: "/assets/partners/acquia.svg",
            title: "Aquia",
        },
        {
            id: 3,
            src: "/assets/partners/adobe_solution.svg",
            title: "Adobe Solution",
        },
        {
            id: 4,
            src: "/assets/partners/optimizely.svg",
            title: "Optimizely",
        },
        {
            id: 5,
            src: "/assets/partners/certification.svg",
            title: "Mark ISO Certification",
        },
        {
            id: 6,
            src: "/assets/partners/sitecore.svg",
            title: "Sitecore",
        },
        {
            id: 7,
            src: "/assets/partners/silver_horizontal.svg",
            title: "Silver Horizontal",
        },
        {
            id: 8,
            src: "/assets/partners/liberoassurance.svg",
            title: "Liberoassurance ISO",
        },
    ];

    return (
        <footer className="w-full space-y-8">
            <div className="px-16">
                <Grid className="grid-cols-1 lg:grid-cols-3 py-8 border-t lg:border-none" gap="10">
                    <form className="grid space-y-6 px-8 h-fit">
                        <div className="flex flex-row items-center">
                            <Logo interchange={true} small={true} className="hidden lg:block" />
                            <div className="flex flex-col items-start lg:border-s-2 border-brand lg:ps-3">
                                <Logo interchange={true} small={true} className="lg:hidden" />
                                <p className="text-base hidden lg:block">Follow us</p>
                                <p className="text-sm font-light">Want to receive our newsletter?</p>
                            </div>
                        </div>
                        <Grid gap="3">
                            <TextInput placeholder="First Name" />
                            <TextInput placeholder="Last Name" />
                            <TextInput placeholder="Email" />
                            <div className="flex">
                                <Checkbox id="checkbox" name="checked" className="lg:mt-1" />
                                <label htmlFor="checkbox" className="ms-1 lg:ms-2 lg:text-lg text-sm">
                                    I have read and agreed to the
                                    <Link href={'/'} className="link__sm ms-1">privacy policy</Link>,
                                    <Link href={'/'} className="link__sm ms-1">terms of use</Link>.
                                </label>
                            </div>
                        </Grid>
                        <Link href="/" className="btn-primary btn-lg w-fit mx-auto lg:mx-0">Submit</Link>
                    </form>

                    <Grid className="lg:glass-b-e lg:glass-b-s lg:border-t-0 glass-b-t py-8 lg:py-0 px-8 h-fit">
                        <div>Partnerships & certifications</div>
                        <Grid className="grid-cols-2">
                            {
                                partners.map((p: any) => (
                                    <Grid gap="0" className="place-content-center place-items-center" key={p.id}>
                                        <img
                                            src={p.src}
                                            className="w-32 bg-white p-2 rounded-xl"
                                        />
                                    </Grid>
                                ))
                            }
                        </Grid>
                    </Grid>

                    <Grid className="lg:border-t-0 glass-b-t py-8 lg:py-0 px-8 h-fit w-fit">
                        <div>Want to learn more about us?</div>
                        <p className="text-sm font-light">Send us a message, or call us if you prefer. Also feel free to book a tour. We are happy to share our experiences with you and let you feel a part of the adventure called Life at SIT.</p>
                        <Grid className="grid-flow-col w-fit h-fit mx-auto lg:mx-0" gap="3">
                            <Link href='www.facebook.com' className="rounded-full text-black dark:text-white hover:text-brand text-3xl font-bold">f</Link>
                            <Link href='www.linkedin.com' className="rounded-full text-black dark:text-white hover:text-brand text-3xl font-bold">in</Link>
                            <Link href='www.linkedin.com' className="rounded-full text-black dark:text-white hover:text-brand text-3xl font-bold">x</Link>
                        </Grid>
                        <Link href={links.find((link) => link.title === "Contact Us")?.href} className="btn-secondary__b btn-lg w-fit mx-auto lg:mx-0">Contact</Link>
                        <Grid className="w-fit h-fit font-light text-sm" gap="1">
                            <Link className="hover:text-brand">contact@sit.com</Link>
                            <Link className="hover:text-brand flex_w_sm">Al-Mazzeh Al-Fattaleh building no.15, 1st floor, Damascus, Syria</Link>
                            <Link className="hover:text-brand">+963 11 2121915 / +963 11 2126636</Link>
                        </Grid>
                    </Grid>
                </Grid>
            </div>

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
            <Grid className="px-16">
                <Grid className="grid-flow-col place-content-between items-center py-6 border-t dark:glass-b-t">
                    <span className="text-black/80 dark:text-white/80 text-sm">All rights reserved © {new Date().getFullYear()}</span>
                    <Logo interchange={true} />
                </Grid>
            </Grid>
        </footer>
    );
}
