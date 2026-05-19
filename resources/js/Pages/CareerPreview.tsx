import Layout from "@/Layouts/Layout";
import Section from "@/Components/Section";
import Grid from "@/Components/Grid";
import Hero from "@/Components/Hero";
import { Head, Link, useForm } from "@inertiajs/react";
import TextInput from "@/Components/TextInput";
import ExpandingDropdown from "@/Components/ExpandedDropdown";
import Checkbox from "@/Components/Checkbox";
import { useEffect, useState } from "react";

export default function CareerPreview({ job, referral_sources }: any) {
    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
    } = useForm({
        name: "",
        email: "",
        comment: "",
        file: null as File | null,
        referral_source_id: null,
        consent: false,
    });

    const [uploaded, setUploaded] = useState("🔗 upload file");

    useEffect(() => {
        if (data.file) {
            const timer = setTimeout(() => {
                setUploaded("✅ file uploaded");
            }, 1000);

            return () => clearTimeout(timer);
        } else {
            setUploaded("🔗 upload file");
        }
    }, [data.file]);

    const changeHandler = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value, type } = e.target;

        setData(
            name as keyof typeof data,
            type === "checkbox"
                ? (e.target as HTMLInputElement).checked
                : value
        );

    };

    const sendApplication = (e: React.FormEvent) => {
        e.preventDefault();

        post(`/career/apply/${job.id}`, {
            forceFormData: true,
            onSuccess: () => {
                reset();
            }
        });
    };

    return (
        <Layout>
            <Head title={`Career | ${job.title}`} />

            <Section minHeight="h-screen">
                <Hero src="/images/career.webp">
                    <Hero.Title>
                        <Grid>
                            <Grid className="grid-flow-col w-fit mx-auto lg:mx-0" gap="2">
                                <span className="border rounded-full px-3 py-1 text-sm font-bold w-fit text-black bg-lime dark:text-white dark:border-white dark:bg-transparent border-lime capitalize">{job.position.title}</span>
                            </Grid>
                            <span>{job.title}</span>
                        </Grid>
                    </Hero.Title>
                    <Hero.Content>{job.brief}</Hero.Content>
                    <Hero.Links>
                        <Grid className="w-fit grid-flow-col items-center">
                            <Link href={`/career/${job.id}/#apply`} className="btn-primary btn-lg">Apply now</Link>
                            <span className="font-bold text-white capitalize border-s border-e border-white rounded-full px-2 py-1">🌎. {job.location.title}</span>
                        </Grid>
                    </Hero.Links>
                </Hero>
            </Section>

            <Section topLine={false}>
                <Grid className="bg-olive px-8 py-10 rounded-3xl text-white md:grid-flow-col items-center">
                    <h1 className="text-white flex_w_xs md:text-end lg:border-e lg:pe-3">Role purpose</h1>
                    <span className="flex_w_lg">{job.purpose}</span>
                </Grid>
            </Section>

            <Section topLine={false}>
                <div className="grid gap-10 grid-cols-1 lg:grid-cols-2">
                    <div className="space-y-8 border border-black dark:border-white h-full rounded-2xl rounded-br-[100px] p-8 overflow-hidden">
                        <div className="mx-auto w-fit lg:mx-0">
                            <img src="/assets/svg/quality.svg" className="w-32 bg-black rounded-[100px] p-2" />
                        </div>
                        <div className="space-y-4">
                            <h1 className="text-2xl lg:text-3xl">What you'll be doing:</h1>
                            <ul className="list-disc px-6 text-start">
                                {
                                    job.role_description.map((role: any) => (
                                        <li
                                            key={role.id}
                                        >
                                            <span>{role.description}</span>
                                        </li>
                                    ))
                                }
                            </ul>
                        </div>
                    </div>
                    <div className="space-y-8 border border-black dark:border-white h-full rounded-2xl rounded-br-[100px] p-8 overflow-hidden">
                        <div className="mx-auto w-fit lg:mx-0">
                            <img src="/assets/svg/trust.svg" className="w-32 bg-black rounded-[100px] p-2" />
                        </div>
                        <div className="space-y-4">
                            <h1 className="text-2xl lg:text-3xl">What we're looking for: </h1>
                            <ul className="list-disc px-6 text-start">
                                {
                                    job.job_preferences.map((pref: any) => (
                                        <li
                                            key={pref.id}
                                        >
                                            <span>{pref.preference}</span>
                                        </li>
                                    ))
                                }
                            </ul>
                        </div>
                    </div>
                </div>
            </Section>

            <Section topLine={false}>
                <Grid className="bg-purple px-8 py-10 rounded-3xl text-black md:grid-flow-col">
                    <Grid className="lg:place-items-end place-items-center lg:pe-5 lg:border-e border-black overflow-hidden rounded-tr-[150px]">
                        <div className="bg-black rounded-full">
                            <img src="/assets/svg/kick-off.svg" className="w-20 lg:w-32" />
                        </div>
                        <h1 className="text-black dark:text-black flex_w_sm text-2xl lg:text-3xl lg:text-end">Join us and make an impact from day one in our rapidly growing organization!</h1>
                    </Grid>
                    <Grid>
                        <ul className="list-disc mx-8 text-start">
                            <li>Highly competitive salary and bonus package – we value your expertise and reward your contributions.</li>
                            <li>Entrepreneurial, fast-paced environment – take ownership, innovate, and drive results.</li>
                            <li>Career growth and contribution – develop your skills and make a tangible impact.Global collaboration – work with clients in the UK and collaborate with teams across our offices in Serbia, Montenegro, and other locations.</li>
                            <li>Exciting projects – work on initiatives that create real value for clients.</li>
                            <li>Travel opportunities – visit onshore and offshore delivery centres</li>
                            <li>Thought leadership and industry events – share knowledge and represent SIT at professional events.</li>
                        </ul>
                        <span className="flex_w_lg">At SIT, we bring the brains and passion that drive digital-led progress.</span>
                    </Grid>
                </Grid>
            </Section>

            <Section id="apply">
                <Grid>
                    <div>
                        <span className="bg-lime rounded-full text-sm text-black px-3 py-2 w-fit">Work at SIT <b className="capitalize">{job.location.title}</b> office</span>
                    </div>

                    <Grid className="grid-cols-1 lg:grid-cols-2">
                        <Grid className="h-fit">
                            <h1>Start your career at SIT!</h1>
                            <p>
                                We are always on the lookout for talented and motivated individuals to join our team. If you want to work with a bunch of people who are up for any challenge, send us your CV and become part of SIT!
                            </p>
                        </Grid>

                        <form onSubmit={sendApplication} encType="multipart/form-data" className="px-8">
                            <Grid>
                                <div className="border-b pb-3 mb-4">
                                    <p className="text-base mb-3">Application for:</p>
                                    <p className="dark:bg-purple dark:text-black text-white bg-olive w-fit mx-auto lg:mx-0 px-3 py-1 rounded-full">{job.title}</p>
                                </div>

                                <p>
                                    Please enter these data to apply for this position.
                                </p>

                                <Grid className="grid-flow-row lg:grid-flow-col">
                                    <Grid className="text-center" gap="2">
                                        <TextInput
                                            name="name"
                                            type="text"
                                            isFocused={false}
                                            placeholder="Full Name*"
                                            onChange={changeHandler}
                                            value={data.name}
                                            className={`w-full ${(errors.name) && "border-brand-500 dark:border-brand-500 border-2"}`}
                                        />
                                        {
                                            (errors.name) && (
                                                <span className="text-brand lg:text-start px-4">
                                                    {errors.name}
                                                </span>
                                            )
                                        }
                                    </Grid>
                                    <Grid className="text-center" gap="2">
                                        <TextInput
                                            name="email"
                                            type="email"
                                            isFocused={false}
                                            placeholder="Email*"
                                            onChange={changeHandler}
                                            value={data.email}
                                            className={`w-full ${(errors.email) && "border-brand-500 dark:border-brand-500 border-2"}`}
                                        />
                                        {
                                            (errors.email) && (
                                                <span className="text-brand lg:text-start px-4">
                                                    {errors.email}
                                                </span>
                                            )
                                        }
                                    </Grid>
                                </Grid>
                                <Grid>
                                    <div className="relative">
                                        <textarea
                                            name="comment"
                                            className={`bg-transparent dark:placeholder-white placeholder-black dark:border-white border-black w-full rounded-3xl p-6
                                                    focus:outline-none focus:ring-brand focus:border-brand dark:focus:border-brand tr__0
                                                    ${errors.comment || errors.file ? "border-brand border-2 dark:border-brand-500" : ""}
                                                    `}
                                            placeholder="Comment"
                                            rows={8}
                                            onChange={changeHandler}
                                            value={data.comment}
                                        />
                                        {
                                            (errors.comment || errors.file) && (
                                                <Grid gap="3">
                                                    {errors.comment && <span className="text-brand-500 px-4">{errors.comment}</span>}
                                                    {errors.file && <span className="text-brand-500 px-4">{errors.file}</span>}
                                                </Grid>
                                            )
                                        }
                                        <label className="absolute top-5 right-5 flex flex-col items-center btn-md px-3 rounded-full dark:btn-glass dark:bg-white/10 btn-secondary cursor-pointer">
                                            <span>{uploaded}</span>
                                            <input
                                                type="file"
                                                className="hidden"
                                                name="file"
                                                onChange={(e) => setData('file', e.target.files?.[0] || null)}
                                            />
                                        </label>
                                    </div>
                                </Grid>

                                <Grid gap="2">
                                    <ExpandingDropdown
                                        title="How did you hear about us?"
                                        options={referral_sources}
                                        renderOption={(referral_sources) => referral_sources.title}
                                        value={
                                            referral_sources.find(
                                                (r: any) => r.id === data.referral_source_id
                                            ) || null
                                        }
                                        onSelect={(source: any) =>
                                            setData("referral_source_id", source.id)
                                        }
                                        className={`${errors.referral_source_id ? "border-2 border-brand-500 dark:border-brand-500" : ""}`}
                                    />
                                    {
                                        (errors.referral_source_id) && (
                                            <span className="text-brand px-4">{errors.referral_source_id}</span>
                                        )
                                    }
                                </Grid>

                                <Grid className="text-start px-4" gap="2">
                                    <label>Do you consent to your data being stored?</label>
                                    <Grid className="grid-flow-col" gap="3">
                                        <Checkbox name="consent" id="consent" onChange={changeHandler} checked={data.consent} />
                                        <label htmlFor="consent">
                                            Yes, I consent to my data being stored, including after the position has been filled, and to being notified about other relevant job opportunities.
                                        </label>
                                    </Grid>
                                </Grid>

                                <Grid className="md:grid-cols-2 mt-3">
                                    <div>
                                        <div className="opacity-0">
                                            {/*
                                            *
                                            *   We could add (reCAPTCHA) here
                                            *
                                            *  */}
                                        </div>
                                    </div>
                                    <div className="text-end">
                                        <button type="submit" className="btn-secondary btn-lg w-full" disabled={processing}>
                                            {
                                                processing ?
                                                    "Sending .." :
                                                    "Send"
                                            }
                                        </button>
                                    </div>
                                </Grid>
                            </Grid>
                        </form>
                    </Grid>
                </Grid>
            </Section>
        </Layout>
    );
}
