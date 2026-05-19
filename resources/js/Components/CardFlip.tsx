import { Link } from "@inertiajs/react";
import Grid from "./Grid";

type CardFlipProps = {
    src?: string;
    name: string;
    position: string;
    team?: string;
    href?: string;
    children: React.ReactNode;
    type?: string;
    location?: string;
    className?: string;
}

export default function CardFlip({
    src,
    name,
    position,
    team,
    href,
    children,
    type = "linkedin",
    location,
    className = '',
}: CardFlipProps) {

    return (
        <div className={`w-full relative h-[90vh] overflow-hidden rounded-2xl group ${className}`}>
            {
                src ?
                    <>
                        <img
                            src={src}
                            className="w-full h-full object-cover"
                            alt="Hero"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent pointer-events-none" />
                    </> : (
                        <div className="dark:border-white border dark:bg-transparent rounded-2xl bg-olive w-full h-full" />
                    )
            }


            <div className="absolute inset-0 flex flex-col px-8 py-16">
                <div className="mt-auto">
                    {
                        location ? (
                            <Grid className="w-fit grid-flow-row text-white text-left" gap="1">
                                <Grid className="grid-flow-col w-fit">
                                    <span className="capitalize">{type}</span>
                                    <span className="md:hidden dark:text-lime">#{position}</span>
                                    <span className="md:hidden dark:text-purple">@{location}</span>
                                </Grid>
                                <h1 className="text-white mb-5">{name}</h1>
                                <Grid className="grid-flow-col w-fit hidden md:grid" gap="1">
                                    <span className="border rounded-full px-2 py-1 text-sm w-fit text-black bg-white bg-transparent dark:text-black dark:border-purple dark:bg-purple">{location}</span>
                                    <span className="border rounded-full px-2 py-1 text-sm w-fit text-black bg-white bg-transparent dark:text-black dark:border-lime dark:bg-lime">{position}</span>
                                </Grid>
                                <Grid className="md:hidden w-fit">
                                    <Link href={href} className="btn-secondary__w btn-md capitalize">Learn more</Link>
                                </Grid>
                            </Grid>
                        ) : (
                            <Grid className="grid-flow-row" gap="3">
                                <span className="text-white">{team}</span>
                                <h3 className="text-white mb-3">{name}</h3>
                                <span className="text-white border rounded-full px-2 py-1 text-sm w-fit">{position}</span>
                            </Grid>
                        )
                    }
                </div>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 px-8 py-16 flex flex-col rounded-2xl bg-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {
                    location ? (
                        <Grid className="w-fit grid-flow-row dark:text-black text-black">
                            <span className="capitalize">{type} / {position}</span>
                            <h1 className="dark:text-black text-black">{name}</h1>
                            <span>{location}</span>
                        </Grid>
                    ) : (
                        <Grid className="grid-flow-row" gap="3">
                            <span className="dark:text-black">{team}</span>
                            <h1 className="dark:text-black text-black mb-3">{name}</h1>
                            <span className="dark:text-black text-black border border-black rounded-full px-2 py-1 text-sm w-fit">{position}</span>
                        </Grid>
                    )
                }
                <div className="mt-auto">
                    <div className="dark:text-black text-black">
                        {children}
                    </div>
                    {
                        location ? (
                            <div className="mt-8">
                                <Link href={href} className="btn-secondary__b btn-md capitalize">Learn more</Link>
                            </div>
                        ) : (
                            <div className="mt-8">
                                <Link href={href} className="btn-secondary__b btn-md capitalize">{type}</Link>
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    );
}
