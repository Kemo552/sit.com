import Hero from "@/Components/Hero";
import Layout from "@/Layouts/Layout";
import { Head, Link } from "@inertiajs/react";
import Section from "@/Components/Section";
import Contact from "./Contact";

export default function Home({ msg_types, referral_sources }: any) {
    return (
        <Layout>
            <Head title="Home" />
            <Section minHeight="h-screen" topLine={false}>
                <Hero src={"/images/hero.avif"} marquee={true}>
                    <Hero.Title>Built on industry knowledge. Driven by engineering.</Hero.Title>
                    <Hero.Content>
                        In complex environments, software must be secure, scalable, and built for real-word
                        performance. That requires deep understanding before execution. We partner with you to
                        build technology that strengthens resilience and enables long-term competitive advantage.
                    </Hero.Content>
                    <Hero.Links>
                        <div className="flex flex-col items-center md:flex-row gap-3">
                            <Link href="/contact/#contact" className="btn-primary btn-md md:btn-lg">Get in touch</Link>
                            <Link href="" className="btn-secondary__w btn-md md:btn-lg">Our work</Link>
                        </div>
                    </Hero.Links>
                </Hero>
            </Section>

            <Section>
                <div id="contact" />
                <Contact msg_types={msg_types} referral_sources={referral_sources} />
            </Section>
        </Layout>
    );
}
