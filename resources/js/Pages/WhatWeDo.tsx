import Grid from "@/Components/Grid";
import Hero from "@/Components/Hero";
import Section from "@/Components/Section";
import Layout from "@/Layouts/Layout";
import { Head, Link } from "@inertiajs/react";

export default function WhatWeDo() {
    return (
        <Layout>
            <Head title="About us" />
            <Section minHeight="h-screen" topLine={false}>
                <Hero src="/images/what-we-do.png" marquee={false}>
                    <Hero.Title>Just the right digital product development partner</Hero.Title>
                    <Hero.Content>
                        Whether you need a full product team or just a few top engineers, we’ve got you covered.
                        You bring the vision, we bring the expertise, passion, and drive to make it real. No middlemen.
                        Just our A-team. You’ll work directly with our in-house experts across Syria, UAE, Saudi Arabia,
                        the US, and the Middle East, a tight-knit team fully invested in your success.
                    </Hero.Content>

                    <Hero.Links>
                        <button className="btn-primary btn-lg me-3">Get in touch</button>
                        <button className="btn-secondary btn-lg">Our work</button>
                    </Hero.Links>
                </Hero>
            </Section>

            <Section>
                <Grid className="grid-cols-1 lg:grid-cols-2" gap="10">
                    <Grid className="place-items-center">
                        <div className="relative">
                            <video
                                className="rounded-3xl w-full"
                                src="/videos/who-we-are.webm"
                                autoPlay
                                loop
                                muted
                                playsInline
                            />
                            <Link href={"/"} className="absolute bottom-3 right-3 btn-glass btn-sm font-bold glass-b-full z-0">@SIT</Link>
                        </div>
                    </Grid>
                    <Grid>
                        <h1 className="flex_head_w">Big enough to deliver. Small enough to care.</h1>
                        <Grid>
                            <p className="flex_w_lg">
                                We take time to understand your business, your goals, challenges, and
                                opportunities, so we can build digital products that truly move the needle.
                            </p>
                            <button className="btn-secondary btn-lg w-48">Get to know us</button>
                        </Grid>
                    </Grid>
                </Grid>
            </Section>

            <Section className="items-center">
                <Grid>
                    <h1 className="flex_head_w">Countless success stories. Across 15+ industries.</h1>
                    <Grid>
                        <p className="flex_w_lg">
                            We’re proud to deliver success for clients in Europe, the USA,
                            and the UAE. And even prouder that many clients have chosen to work with us for years.
                            Our key areas of expertise include FinTech, InsurTech, HealthTech, PharmaTech, EdTech,
                            FoodTech, transportation & logistics, enterprise blockchain, and more.
                        </p>
                        <button className="btn-secondary btn-lg w-48">Our work</button>
                    </Grid>
                </Grid>
            </Section>
        </Layout >
    );
}
