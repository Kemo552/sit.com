import Checkbox from "@/Components/Checkbox";
import ExpandingDropdown from "@/Components/ExpandedDropdown";
import TextInput from "@/Components/TextInput";
import Label from "@/Components/Label";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import Grid from "@/Components/Grid";
import React, { useState } from "react";

export default function Contact({ msg_types, referral_sources }: any) {
    const [loaded, setLoaded] = useState(false);

    const [clientErrors, setClientErrors] = useState<any>({});

    const validate = () => {
        const newErrors: any = {};

        if (!data.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!data.email.trim()) {
            newErrors.email = "Email is required";
        }
        else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(data.email)
        ) {
            newErrors.email = "Invalid email address";
        }

        if (!data.company.trim()) {
            newErrors.company = "Company is required";
        }

        if (!data.country.trim()) {
            newErrors.country = "Country is required";
        }

        if (!data.msg_body.trim()) {
            newErrors.msg_body = "Message is required";
        }

        if (!data.checked) {
            newErrors.checked =
                "You must accept terms and conditions";
        }

        setClientErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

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
        company: "",
        country: "",
        msg_body: "",
        msg_type_id: 1,
        referral_source_id: 1,
        checked: false,
    });

    const sendReport = (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate) return;

        post("/contact/send", {
            onSuccess: () => {
                reset();
            },
        });
    };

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

        setClientErrors((prev: any) => ({
            ...prev,
            [name]: "",
        }));
    };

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
                            <form onSubmit={sendReport}>
                                <Grid className="lg:gap-5" gap="4">
                                    <Grid className="lg:grid-cols-2 lg:gap-5" gap="4">
                                        <Grid className="text-center">
                                            <TextInput
                                                name="name"
                                                isFocused={false}
                                                placeholder="Name*"
                                                onChange={changeHandler}
                                                value={data.name}
                                                className={`w-full ${(clientErrors.name || errors.name) && "border-brand dark:border-brand border-2"}`}
                                            />
                                            {
                                                (clientErrors.name || errors.name) && (
                                                    <span className="text-brand">
                                                        {clientErrors.name || errors.name}
                                                    </span>
                                                )
                                            }
                                        </Grid>
                                        <Grid className="text-center">
                                            <TextInput
                                                name="email"
                                                isFocused={false}
                                                placeholder="Email*"
                                                onChange={changeHandler}
                                                value={data.email}
                                                className={`w-full ${(clientErrors.email || errors.email) && "border-brand dark:border-brand border-2"}`}
                                            />
                                            {
                                                (clientErrors.email || errors.email) && (
                                                    <span className="text-brand">
                                                        {clientErrors.email || errors.email}
                                                    </span>
                                                )
                                            }
                                        </Grid>
                                        <Grid className="text-center">
                                            <TextInput
                                                name="company"
                                                isFocused={false}
                                                placeholder="Company*"
                                                onChange={changeHandler}
                                                value={data.company}
                                                className={`w-full ${(clientErrors.company || errors.company) && "border-brand dark:border-brand border-2"}`}
                                            />
                                            {
                                                (clientErrors.company || errors.company) && (
                                                    <span className="text-brand">
                                                        {clientErrors.company || errors.company}
                                                    </span>
                                                )
                                            }
                                        </Grid>
                                        <Grid className="text-center">
                                            <TextInput
                                                name="country"
                                                isFocused={false}
                                                placeholder="Country*"
                                                onChange={changeHandler}
                                                value={data.country}
                                                className={`w-full ${(clientErrors.country || errors.country) && "border-brand dark:border-brand border-2"}`}
                                            />
                                            {
                                                (clientErrors.country || errors.country) && (
                                                    <span className="text-brand">
                                                        {clientErrors.country || errors.country}
                                                    </span>
                                                )
                                            }
                                        </Grid>
                                    </Grid>
                                    <div>
                                        <ExpandingDropdown
                                            title="Type a message"
                                            options={msg_types}
                                            renderOption={(msg_type: any) => msg_type.type}
                                            value={
                                                msg_types.find(
                                                    (t: any) => t.id === data.msg_type_id
                                                ) || null
                                            }
                                            onSelect={(type: any) =>
                                                setData((prev) => ({
                                                    ...prev,
                                                    msg_type_id: type.id
                                                }))
                                            }
                                        />
                                    </div>
                                    <div>
                                        <Grid>
                                            <textarea
                                                name="msg_body"
                                                className={`bg-transparent dark:placeholder-white placeholder-black dark:border-white border-black w-full rounded-3xl p-6
                                                focus:outline-none focus:ring-brand focus:border-brand dark:focus:border-brand tr__0
                                                ${(clientErrors.msg_body || errors.msg_body) && "border-brand dark:border-brand border-2"}
                                                `}
                                                placeholder="Question/Note/Message"
                                                rows={4}
                                                onChange={changeHandler}
                                                value={data.msg_body}
                                            />
                                            {
                                                (clientErrors.msg_body || errors.msg_body) && (
                                                    <span className="text-brand">
                                                        {clientErrors.msg_body || errors.msg_body}
                                                    </span>
                                                )
                                            }
                                        </Grid>
                                    </div>
                                    <div>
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
                                                setData((prev) => ({
                                                    ...prev,
                                                    referral_source_id: source.id,
                                                }))
                                            }
                                        />
                                    </div>
                                    <div className="flex">
                                        <Checkbox id="checkbox" name="checked" onChange={changeHandler} checked={data.checked} />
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
                                            <button type="submit" className="btn-secondary btn-lg w-full" disabled={processing}>
                                                {
                                                    processing ?
                                                        "Submitting .." :
                                                        "Submit"
                                                }
                                            </button>
                                        </div>
                                    </Grid>
                                </Grid>
                            </form>
                        </div>
                    </Grid>
                </Grid>
            </Grid >
        </>
    );
}
