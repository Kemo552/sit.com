import Card from "@/Components/Card";
import CardFlip from "@/Components/CardFlip";
import Grid from "@/Components/Grid";
import Odometer from "@/Components/Odometer";
import Section from "@/Components/Section";
import Layout from "@/Layouts/Layout";
import { Head, Link } from "@inertiajs/react";
import { useState } from "react";

export default function AboutUs() {
    const items = [
        {
            id: 1,
            title: "Environmental",
            header: "Our planet. Our future.",
            content: <Grid gap="5">
                <span>
                    At SIT, we recognise the need to address climate change, pollution and other environmental
                    impacts of the world we live in. We are dedicated and committed to protecting the environment
                    by mitigating the negative impact of our own operations.
                </span>
                <span>
                    Throughout numerous tree planting campaigns and active involvement with our local communities, we have proudly planted over 700 trees.
                </span>
            </Grid>,
            link: "",
            icon: "assets/svg/exceptional.svg",
        },
        {
            id: 2,
            title: "Social",
            header: "Happiness is working with amazing people.",
            content: <Grid gap="5">
                <span>
                    We invest significantly in our people
                    and their working environment, and are encouraged and supported in their ongoing
                    personal and professional development. Involved. Accepted. Valued.
                </span>
                <span>
                    We embrace and
                    value diversity in all forms. Our recruitment process ensures fair and equal opportunity,
                    free from discrimination, irrespective of age, gender, ethnicity or cultural background.
                </span>
            </Grid>,
            link: "",
            icon: "assets/svg/quality.svg",
        },
        {
            id: 3,
            title: "Governance",
            header: "Accountability. Transparency. Fairness.",
            content: <Grid gap="5">
                <span>
                    We believe in leading by example. Our co-founders,
                    including all employees, guide themselves in accordance with the highest moral and ethical
                    standards.
                </span>
                <span>
                    SIT is committed to preserving the highest standards of corporate governance and is responsible
                    to ensure that we implement effective, clear, and transparent corporate governance for all of
                    our team members.
                </span>
            </Grid>,
            link: "",
            icon: "assets/svg/together.svg",
        },
    ];

    const team_items = [
        {
            id: 1,
            name: "Bassam Mouhammad",
            position: "Co-founder & CEO",
            href: "www.linkedin.com",
            src: "/images/myth-book.webp",
            type: "linkedin",
            content: "Strategic. Creative. Practical. An entrepreneur who strongly believes in the power of partnering with smart people and benefiting from collective knowledge. Meet Bassam – SIT’s co-founder and CEO.",
        },
        {
            id: 1,
            name: "Bassam Mouhammad",
            position: "Co-founder & CEO",
            href: "www.gmail.com",
            src: "/images/myth-book.webp",
            type: "linkedin",
            content: "Strategic. Creative. Practical. An entrepreneur who strongly believes in the power of partnering with smart people and benefiting from collective knowledge. Meet Bassam – SIT’s co-founder and CEO.",
        },
        {
            id: 1,
            name: "Bassam Mouhammad",
            position: "Co-founder & CEO",
            href: "www.facebook.com",
            src: "/images/myth-book.webp",
            type: "linkedin",
            content: "Strategic. Creative. Practical. An entrepreneur who strongly believes in the power of partnering with smart people and benefiting from collective knowledge. Meet Bassam – SIT’s co-founder and CEO.",
        },
    ];

    const [active, setActive] = useState(items[0]);
    const [visible, setVisible] = useState(true);

    const selectedItem = items.find((item) => item.id === active.id);

    const handleMotion = (item: any) => {
        setVisible(false);

        setTimeout(() => {
            setActive(item);
            setVisible(true);
        }, 500)
    }

    return (
        <Layout>
            <Head title="About us" />

            <Section>
                <Grid className="grid-cols-1 lg:grid-cols-2" gap="10">
                    <Grid>
                        <h1 className="flex_head_w">Innovators, not just problem solvers</h1>
                        <Grid>
                            <div className="flex_w_lg">
                                <p>
                                    We’re more than just a software development company — we’re your <b>digital product development and system integration partner.</b>
                                </p>
                                <p>Our focus? Creating digital products that generate lasting value for your business. Because we don’t just write code, we find the most <b>innovative solutions</b> to your <b>unique problems</b>, as well as your greatest dreams.</p>
                            </div>
                        </Grid>
                    </Grid>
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
                </Grid>
            </Section>

            <Section>
                <Odometer />
            </Section>

            <Section>
                <Grid className="grid-cols-1 lg:grid-cols-3" gap="10">
                    <Card
                        title="Life at SIT"
                        header="Meet our team"
                        content="
                                We bring the brains and passion that drive digital-led progress with 900+
                            in-house innovators. We match your ambition, extend your team and drive your
                            success. And beneath the technical expertise, the complexity and variety,
                            we’re united by a single vision: to co-create the world's best digital products
                            with the world's most innovative businesses.
                        "
                        actions={true}
                        link="/" />

                    <Card
                        title="History"
                        header="Our story"
                        content="
                            Explore some of our biggest achievements and milestones since 2008.
                            From our humble beginnings in a university dorm room in Novi Sad, to a
                            global company with offices in London, New York and Riyadh – our story
                            is one of ambition, hard work, passion and partnership.
                        "
                        actions={true}
                        link="/" />

                    <Card
                        title="Culture Book"
                        header="The taste of SIT"
                        content="
                            Our company culture is rooted in our creativity. We’re here to do
                            fulfilling work – and have fun while we’re doing it.
                            Get a little taste of what it’s like to work at SIT by downloading our culture book.
                    "
                        actions={true}
                        link="/" />
                </Grid>
            </Section>

            <Section>
                <Grid className="grid-cols-1 lg:grid-cols-2 items-end" gap="12">
                    <div className="relative overflow-hidden rounded-3xl">
                        <img
                            className="object-cover w-full h-full"
                            src="/images/myth-book.webp"
                        />
                    </div>
                    <Grid className="h-fit" gap="10">
                        <h1 className="flex_head_w">Overnight success: Myth or Reality</h1>
                        <Grid>
                            <p>This isn’t just another tale of overnight success. In his new book, Sasa Popovic, Vega IT’s CEO, pulls back the curtain on the story of his journey, introducing us to a boy with a dream who becomes a businessman leading a global team of 900+ people. This origin story will reveal the true power of progress, discipline and embracing the underdog mentality.</p>
                            <p>All proceeds from the book will be donated to the Vega IT Foundation to fund scholarships for young, talented students.</p>
                            <button className="btn-secondary btn-lg w-fit">Get our book</button>
                        </Grid>
                    </Grid>
                </Grid>
            </Section>

            <Section>
                <Grid className="grid-cols-1 md:grid-cols-2">
                    <Grid>
                        <Grid className="h-fit" gap="10">
                            <h1 className="flex_head_w">Our sustainable journey</h1>
                            <Grid className="md:me-6 h-fit">
                                <span>
                                    <b>Commitment. Responsibility. Sustainable society.</b> Creating premium, innovative digital solutions for our clients is at the core of what we do at SIT. As a responsible company, we’re also committed to continuous implementation of strategies to our sustainability journey
                                </span>
                                <span>
                                    <b>Integrity. Trust. Unity.</b> We collaborate with our clients and partners to help them meet their own commitments, working continuously towards a more sustainable society. Together we are making a difference for future generations.
                                </span>
                            </Grid>
                        </Grid>
                        <Grid className="grid-flow-col mt-auto w-fit" gap="2">
                            {
                                items.map((item) => (
                                    selectedItem && (
                                        <button
                                            key={item.id}
                                            onClick={() => handleMotion(item)}
                                            className={`btn-secondary btn-sm text-sm ${selectedItem.id === item.id ? "btn-secondary__active" : ""}`}>
                                            {item.title}
                                        </button>
                                    )
                                ))
                            }
                        </Grid>
                    </Grid>

                    <Grid className="h-[80vh]">
                        {
                            selectedItem &&
                            <Card
                                title={selectedItem.title}
                                header={selectedItem.header}
                                content={selectedItem.content}
                                actions={true}
                                link={selectedItem.link}
                                icon={selectedItem.icon}
                                className={`rounded-tl-[100px] rounded-br-[100px] mx-10
                                tr duration-200 ease-out
                                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
                            `}
                            />
                        }
                    </Grid>
                </Grid>
            </Section>

            {/* Our leadership team */}
            <Section>
                <Grid gap="12">
                    <Grid>
                        <h1 className="flex_head_w">Our leadership team</h1>
                        <Grid className="grid-flow-col items-end">
                            <p className="flex_w_lg">
                                Behind every story, there is a team of visionaries who inspire us to dream
                                big and push technological boundaries to create resilient solutions for the
                                future. Passionate. Proactive. Expert. Meet the people who turn your ideas
                                into a reality.
                            </p>
                            <Grid className="grid-flow-col">
                                <button className="btn-secondary btn-md">Prev</button>
                                <button className="btn-secondary btn-md">Next</button>
                            </Grid>
                        </Grid>
                    </Grid>

                    <Grid className="grid-cols-1 lg:grid-cols-3">
                        {
                            team_items.map((item) => (
                                <CardFlip
                                    name={item.name}
                                    position={item.position}
                                    href={item.href}
                                    src={item.src}
                                    type={item.type}
                                >
                                    {item.content}
                                </CardFlip>
                            ))
                        }
                    </Grid>
                </Grid>
            </Section>
        </Layout >
    );
}
