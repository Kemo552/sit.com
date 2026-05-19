import Layout from "@/Layouts/Layout";
import Section from "@/Components/Section";
import Grid from "@/Components/Grid";
import Hero from "@/Components/Hero";
import { Link, useForm } from "@inertiajs/react";
import TextInput from "@/Components/TextInput";
import ExpandingDropdown from "@/Components/ExpandedDropdown";
import Checkbox from "@/Components/Checkbox";

export default function Test({ referral_sources }: any) {


    return (
        <Layout>
            <span className="text-white">
                {
                    referral_sources.name
                }
            </span>
        </Layout>
    );
}
