import Grid from "@/Components/Grid";
import Hero from "@/Components/Hero";
import Section from "@/Components/Section";
import Layout from "@/Layouts/Layout";
import { Head, Link } from "@inertiajs/react";

export default function Error({ status }: { status: number }) {
    const messages: Record<number, string> = {
        403: "Forbidden",
        404: "Page Not Found",
        500: "Server Error",
        503: "Service Unavailable",
    }

    return (
        <Layout>
            <Head title={`${messages[status]}`} />
            <Section minHeight="h-screen">
                <Hero src="/assets/bgs/bg1.jpg">
                    <Hero.Title>
                        <Grid className="grid-flow-col w-fit place-items-center mx-auto lg:mx-0" gap="0">
                            <span className="text-brand">{status}</span>
                            <span className="text-white text-xl border-s-2 ps-3 ms-3">{messages[status]}</span>
                        </Grid>
                    </Hero.Title>
                    <Hero.Links>
                        <Link href="/" className="link-underline">back to Home</Link>
                    </Hero.Links>
                </Hero>
            </Section>
        </Layout>
    );
}
