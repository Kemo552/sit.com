import Layout from "@/Layouts/Layout";
import { Head } from "@inertiajs/react";
import Contact from "./Contact";
import Section from "@/Components/Section";

export default function ContactUs({ msg_types, referral_sources }: any) {
    return (
        <Layout>
            <Head title="Contact us" />
            <Section topLine={false}>
                <Contact msg_types={msg_types} referral_sources={referral_sources} />
            </Section>
        </Layout>
    );
}
