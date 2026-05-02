import Layout from "@/Layouts/Layout";
import Section from "@/Components/Section";
import Grid from "@/Components/Grid";
import CardFlip from "@/Components/CardFlip";
import { useEffect, useRef, useState } from "react";

export default function Test() {
    const items = [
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

    const chunk = [];
    for (let i = 0; i < items.length; i += 3) {
        chunk.push(items.slice(i, i + 3));
    }

    const [visible, setVisible] = useState<Set<number>>(new Set());
    const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const target = entry.target as HTMLElement;
                        const index = Number(target.dataset.index);
                        setVisible((prev) => {
                            const next = new Set(prev);
                            next.add(index);
                            return next;
                        });
                    }
                });
            },
            { threshold: 0.2 }
        );

        rowRefs.current.forEach((el: any) => {
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <Layout>
            <Section topLine={false}>
                <Grid className="grid-flow-row" gap="10">
                    <Grid className="text-center">
                        <h1>Job search results</h1>
                    </Grid>
                    {chunk.map((row, rowIndex) => (
                        <div
                            key={rowIndex}
                            className="grid md:grid-cols-3"
                            data-index={rowIndex}
                            ref={(el) => (rowRefs.current[rowIndex] = el)}
                        >
                            {visible.has(rowIndex) &&
                                row.map((job) => (
                                    <CardFlip
                                        key={job.id}
                                        name={job.title}
                                        position={job.area}
                                        type={job.type}
                                        location={job.location}
                                    >
                                        {job.content}
                                    </CardFlip>
                                ))}
                        </div>
                    ))}
                    {/* {
                        loading &&
                        <Grid className="grid-flow-col justify-center mx-auto" gap="2">
                            <span className="text-sm font-bold self-center mb-1.5 transition-all duration-500 animate-spins">◡</span>
                            <span className="">Loading</span>
                        </Grid>
                    } */}
                </Grid>
            </Section>
        </Layout>
    );
}
