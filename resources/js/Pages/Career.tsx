import ExpandingDropdown from "@/Components/ExpandedDropdown";
import Grid from "@/Components/Grid";
import Hero from "@/Components/Hero";
import Section from "@/Components/Section";
import Layout from "@/Layouts/Layout";
import { Head } from "@inertiajs/react";
import ContactUs from "./Contact";
import CardFlip from "@/Components/CardFlip";

export default function Career() {
    const type = [
        {
            id: 1,
            label: "Job Type"
        },
        {
            id: 2,
            label: "Non-technical job"
        },
        {
            id: 3,
            label: "Technical job"
        },
        {
            id: 4,
            label: "Internship"
        },
    ];
    const area = [
        {
            id: 1,
            label: "Area"
        },
        {
            id: 2,
            label: "Software"
        },
        {
            id: 3,
            label: "Backend"
        },
        {
            id: 4,
            label: "Frontend"
        },
        {
            id: 5,
            label: "Full-stack"
        },
        {
            id: 6,
            label: "Service provider"
        },
    ];
    const location = [
        {
            id: 1,
            label: "Location"
        },
        {
            id: 2,
            label: "Non-technical job"
        },
        {
            id: 3,
            label: "Technical job"
        },
        {
            id: 4,
            label: "Internship"
        },
    ];

    const jobs = [
        {
            id: 1,
            type: "Technical job",
            area: "Backend",
            location: "Damascus",
            title: "PHP Laravel Backend developer",
            content: "Main job focuses on developing RESTful APIs for both governmental and private clients"
        },
        {
            id: 2,
            type: "Technical job",
            area: "Backend",
            location: "Damascus",
            title: "PHP Laravel Backend developer",
            content: "Main job focuses on developing RESTful APIs for both governmental and private clients"
        },
        {
            id: 3,
            type: "Technical job",
            area: "Backend",
            location: "Damascus",
            title: "PHP Laravel Backend developer",
            content: "Main job focuses on developing RESTful APIs for both governmental and private clients"
        },
        {
            id: 4,
            type: "Technical job",
            area: "Backend",
            location: "Damascus",
            title: "PHP Laravel Backend developer",
            content: "Main job focuses on developing RESTful APIs for both governmental and private clients"
        },
        {
            id: 5,
            type: "Technical job",
            area: "Backend",
            location: "Damascus",
            title: "PHP Laravel Backend developer",
            content: "Main job focuses on developing RESTful APIs for both governmental and private clients"
        },
    ];

    return (
        <Layout>
            <Head title="Job search" />
            <Section minHeight="h-screen" topLine={false}>
                <Hero src={"/images/career.webp"} marquee={false}>
                    <Hero.Title>Looking for a job?</Hero.Title>
                    <Hero.Content>
                        Are you ready to start your career at SIT? Check out our open positions and find out if we are a match. We can't wait to meet you!
                    </Hero.Content>
                    <Hero.Links>
                        <Grid className="grid-flow-row md:grid-flow-col items-start" gap="3">
                            <Grid className="grid-flow-row md:grid-flow-col min-h-52 items-start relative" gap="3">
                                <ExpandingDropdown options={type} mode="push" className="border-white text-white bg-black/80" />
                                <ExpandingDropdown options={area} mode="overlay" className="border-white text-white bg-black/80" />
                                <ExpandingDropdown options={location} mode="overlay" className="border-white text-white bg-black/80" />
                            </Grid>
                            <Grid className="grid-flow-col w-fit md:w-full mx-auto md:mx-0">
                                <button className="btn-glass glass-b-full btn-lg text-sm">Search</button>
                                <button className="btn-primary btn-lg text-sm">Reset</button>
                            </Grid>
                        </Grid>
                    </Hero.Links>
                </Hero>
            </Section>

            <Section topLine={false}>
                <Grid className="grid-flow-row" gap="10">
                    <Grid className="text-center">
                        <h1>Job search results</h1>
                    </Grid>
                    <Grid className="md:grid-cols-3">
                        {
                            jobs.map((job) => (
                                <CardFlip
                                    name={job.title}
                                    position={job.area}
                                    type={job.type}
                                    location={job.location}
                                    className="hover:shadow-lg hover:shadow-purple dark:hover:shadow-md dark:hover:shadow-purple"
                                >
                                    {job.content}
                                </CardFlip>
                            ))
                        }
                    </Grid>
                </Grid>
            </Section>
        </Layout>
    );
}
