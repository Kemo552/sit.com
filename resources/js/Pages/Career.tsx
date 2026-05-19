import ExpandingDropdown from "@/Components/ExpandedDropdown";
import Grid from "@/Components/Grid";
import Hero from "@/Components/Hero";
import Section from "@/Components/Section";
import Layout from "@/Layouts/Layout";
import { Head, router } from "@inertiajs/react";
import CardFlip from "@/Components/CardFlip";
import { useState } from "react";

export default function Career({
    types,
    areas,
    locations,
    jobs,
    filters: initialFilters
}: any) {

    const [filters, setFilters] = useState({
        job_type_id: initialFilters?.job_type_id ?? null,
        position_id: initialFilters?.position_id ?? null,
        location_id: initialFilters?.location_id ?? null,
    });

    function applyFilters() {
        router.get('/career', filters, {
            preserveState: true,
            replace: true
        });
    }

    function resetFilters() {
        const cleared = {
            job_type_id: null,
            position_id: null,
            location_id: null,
        };

        setFilters(cleared);

        router.get('/career', cleared, {
            preserveState: true,
            replace: true,
        });
    }

    return (
        <Layout>
            <Head title="Job search" />

            <Section minHeight="h-screen" topLine={false}>
                <Hero src={"/images/career.webp"} marquee={false}>
                    <Hero.Title>Looking for a job?</Hero.Title>

                    <Hero.Content>
                        Are you ready to start your career at SIT? Check out our open positions and find out if we are a match.
                        We can't wait to meet you!
                    </Hero.Content>

                    <Hero.Links>
                        <Grid className="grid-flow-row md:grid-flow-col items-start" gap="3">

                            {/* Filters */}
                            <Grid className="grid-flow-row md:grid-flow-col min-h-52 items-start relative" gap="3">

                                <ExpandingDropdown
                                    title="Job type"
                                    options={types}
                                    value={types.find((t: any) => t.id === filters.job_type_id) || null}
                                    renderOption={(type: any) => type.title}
                                    className="border-white text-white bg-black/80"
                                    onSelect={
                                        (option: any) =>
                                            setFilters((prev) => ({
                                                ...prev,
                                                job_type_id: option.id
                                            }))
                                    }
                                />

                                <ExpandingDropdown
                                    title="Area"
                                    options={areas}
                                    value={areas.find((a: any) => a.id === filters.position_id) || null}
                                    renderOption={(area: any) => area.title}
                                    className="border-white text-white bg-black/80"
                                    onSelect={
                                        (option: any) =>
                                            setFilters((prev) => ({
                                                ...prev,
                                                position_id: option.id
                                            }))
                                    }
                                />

                                <ExpandingDropdown
                                    title="Location"
                                    options={locations}
                                    value={locations.find((l: any) => l.id === filters.location_id) || null}
                                    renderOption={(location: any) => location.title}
                                    className="border-white text-white bg-black/80"
                                    onSelect={
                                        (option: any) =>
                                            setFilters((prev) => ({
                                                ...prev,
                                                location_id: option.id
                                            }))
                                    }
                                />

                            </Grid>

                            {/* Buttons */}
                            <Grid className="grid-flow-col w-fit md:w-full mx-auto md:mx-0">

                                <button
                                    onClick={applyFilters}
                                    className="btn-glass glass-b-full btn-lg text-sm"
                                >
                                    Search
                                </button>

                                <button
                                    onClick={resetFilters}
                                    className="btn-primary btn-lg text-sm"
                                >
                                    Reset
                                </button>

                            </Grid>

                        </Grid>
                    </Hero.Links>
                </Hero>
            </Section>

            {/* Results */}
            <Section topLine={false} minHeight="min-h-screen">
                <Grid className="grid-flow-row" gap="10">

                    <Grid className="items-center">
                        <Grid className="grid-flow-col w-fit items-center mx-auto" gap="2">
                            <h1>Open positions</h1>
                            <span className="bg-purple text-black py-1 px-2.5 pb-0.5 rounded-full text-base md:text-3xl font-bold">{jobs.length}</span>
                        </Grid>
                    </Grid>
                    {
                        jobs.length > 0 ? (
                            <Grid className="md:grid-cols-3">
                                {
                                    jobs.map((job: any) => (
                                        <CardFlip
                                            key={job.id}
                                            name={job.title}
                                            position={job.position.title}
                                            type={job.job_type.title}
                                            location={job.location.title}
                                            href={`/career/${job.id}`}
                                            className="hover:shadow-lg hover:shadow-purple dark:hover:shadow-md dark:hover:shadow-purple"
                                        >
                                            {job.brief}
                                        </CardFlip>
                                    ))}
                            </Grid>
                        ) : (
                            <div className="text-center bg-yellow-100 p-3 dark:text-black">
                                Nothing to show
                            </div>
                        )
                    }
                </Grid>
            </Section>

        </Layout>
    );
}
