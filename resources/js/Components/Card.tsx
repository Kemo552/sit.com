import { Link } from "@inertiajs/react";
import Grid from "./Grid";

type CardProps = {
    className?: string;
    title: string;
    header?: string;
    content: React.ReactNode;
    link: string;
    icon?: string;
    actions: boolean;
};

export default function Card({
    title,
    header,
    content,
    actions = true,
    className = "",
    link = "/",
    icon = "",
}: CardProps) {
    return (
        <Grid className={`border border-black dark:border-white h-full rounded-2xl p-8 overflow-hidden ` + className}>
            <Grid className="relative">
                <div>
                    {
                        icon === '' &&
                        (
                            <div className="absolute inset-0 opacity-20 dark:opacity-100">
                                <div className="absolute inset-x-0 top-24 md:right-0 md:top-0 md:text-end uppercase italic blur-[5px] hidden dark:block">
                                    <p className="opacity-90 text-base md:text-2xl font-bold dark:text-brand">{header}</p>
                                    <p className="opacity-80 text-base md:text-2xl font-semibold">{header}</p>
                                    <p className="opacity-60 text-base md:text-2xl font-light">{header}</p>
                                    <p className="opacity-40 text-base md:text-2xl font-extralight">{header}</p>
                                </div>
                                <div className="absolute inset-x-0 top-24 md:right-0 md:top-0 md:text-end uppercase italic blur-[1px]">
                                    <p className="opacity-90 text-base md:text-2xl font-bold dark:text-brand">{header}</p>
                                    <p className="opacity-80 text-base md:text-2xl font-semibold">{header}</p>
                                    <p className="opacity-60 text-base md:text-2xl font-light">{header}</p>
                                    <p className="opacity-40 text-base md:text-2xl font-extralight">{header}</p>
                                </div>
                            </div>
                        )
                    }
                </div>
            </Grid>

            {
                icon !== '' ? (
                    <div className="mx-auto md:mx-0 ">
                        <img src={icon} className="w-20 md:w-36 bg-black rounded-[100px] p-2" />
                    </div>
                ) : (
                    <Grid className="mb-10 z-10" gap="2">
                        <span className="text-sm">{title}</span>
                        <h1 className="flex_w_xs text-black dark:text-white hero_head_t min-h-[2lh]">{header}</h1>
                    </Grid>
                )
            }

            <Grid className="overflow-y-auto custom-scroll h-[8lh] mb-10">
                <div className="me-3">
                    {content}
                </div>
            </Grid>

            <Grid className="mt-auto md:mx-0 mx-auto">
                <Link href={link} className="btn-secondary btn-md md:btn-lg w-fit">
                    {header}
                </Link>
            </Grid>
        </Grid>
    );
}
