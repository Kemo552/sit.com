import Checkbox from "@/Components/Checkbox";
import ExpandingDropdown from "@/Components/ExpandedDropdown";
import TextInput from "@/Components/TextInput";
import Label from "@/Components/Label";
import { Head, Link } from "@inertiajs/react";
import Grid from "@/Components/Grid";
import { useState } from "react";
import InputError from "@/Components/InputError";

export default function ContactUs() {
    const [loaded, setLoaded] = useState(false);

    const type_of_message = [
        { label: "Type of message", value: 0 },
        { label: "Make an enquiry", value: "enq" },
        { label: "I have a question", value: "qst" },
    ]

    const hear_about_us = [
        { label: "How did you hear about us?", value: 0 },
        { label: "LinkedIn", value: "ln" },
        { label: "Personal Contact", value: "sm" },
        { label: "Social Media", value: "sm" },
        { label: "ChatGPT", value: "chat-gpt" },
        { label: "Google", value: "google" },
        { label: "Other", value: "other" },
    ];

    return (
        <>
            <Head title="Contact us" />
            <Grid className="grid-cols-1 lg:grid-cols-2">
                <div>
                    <div className="relative overflow-hidden rounded-3xl rounded-tl-[100px] rounded-br-[100px]">
                        <img
                            src="/images/contact.webp"
                            onLoad={() => setLoaded(true)}
                            className={`object-cover animated__scale h-full w-full hover:brightness-50 brightness-75 transform-gpu will-change-transform ${loaded ? "scale-105" : "scale-100"
                                }`}
                        />

                        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/80 to-transparent" />

                        <div className="absolute bottom-0 z-10 p-10 md:text-xl text-white">
                            Bassam co-founded SIT 20+ years ago. His dream of founding an IT company
                            has grown into the premier software company with more than 900+ engineers
                            globally. Feel free to reach out at bassam@sit.com.
                        </div>
                    </div>
                </div>

                <Grid className="lg:px-6 pt-5">
                    <div>
                        <Label text="New Business" />
                    </div>
                    <Grid>
                        <div>
                            <h1 className="flex_w_sm mb-7">Real people. Real pros.</h1>
                            <p className="uppercase text-xs md:text-sm mb-4">Book a call today.</p>
                            <p className="mb-4 text-xs md:text-sm">
                                Send us your contact details and a brief outline of
                                what you might need, and we’ll be in touch within 12 hours.
                            </p>
                        </div>
                        <div>
                            <form>
                                <Grid className="lg:gap-5" gap="4">
                                    <Grid className="lg:grid-cols-2 lg:gap-5" gap="4">
                                        <TextInput isFocused={false} placeholder="Name*" />
                                        <TextInput isFocused={false} placeholder="Email*" />
                                        <TextInput isFocused={false} placeholder="Company*" />
                                        <TextInput isFocused={false} placeholder="Country*" />
                                    </Grid>
                                    <div>
                                        <ExpandingDropdown options={type_of_message} />
                                    </div>
                                    <div>
                                        <textarea
                                            className="bg-transparent dark:placeholder-white placeholder-black dark:border-white border-black w-full rounded-3xl p-6
                                                focus:outline-none focus:ring-brand focus:border-brand dark:focus:border-brand tr__0"
                                            placeholder="Question/Note/Message" rows={4} />
                                    </div>
                                    <div>
                                        <ExpandingDropdown options={hear_about_us} />
                                    </div>
                                    <div className="flex">
                                        <Checkbox id="checkbox" />
                                        <label htmlFor="checkbox" className="ms-2">
                                            I have read and agreed to the
                                            <Link href={'/'} className="link__sm ms-1">privacy policy</Link>,
                                            <Link href={'/'} className="link__sm ms-1">terms of use</Link>.
                                        </label>
                                    </div>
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
                                            <button className="btn-secondary btn-lg w-full">Submit</button>
                                        </div>
                                    </Grid>
                                </Grid>
                            </form>
                        </div>
                    </Grid>
                </Grid>
            </Grid>
        </>
    );
}
