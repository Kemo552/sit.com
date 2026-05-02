import { Link } from "@inertiajs/react";

type ExpandedLink = {
    title: string;
    href: string;
    sublinks?: ExpandedLink[];
};

type ExpandedProps = {
    links: ExpandedLink[];
    expanded: string | null;
    setExpanded: (expanded: string | null) => void;
}

export default function ExpandedNavItems({ links, expanded, setExpanded }: ExpandedProps) {
    return (
        <div className="gap-5 grid text-left text-xl overflow-y-auto custom-scroll px-5 transition-all duration-500">
            {
                links.map((item: any) => {
                    const isExpanded = expanded === item.href;

                    return (
                        <div key={item.href}>
                            <div className="flex justify-between">
                                <Link href={item.href} className="link__white m-0 link-no-focus">
                                    <span>{item.title} </span>

                                </Link>
                                {
                                    item.sublinks.length > 0 && (
                                        <span
                                            className={`text-white text-sm font-bold self-center transition-all duration-500 ${isExpanded ? "rotate-180" : ""}`}
                                            onClick={() => setExpanded(isExpanded ? null : item.href)}
                                        >◡</span>
                                    )
                                }
                            </div>

                            {/* Sub links listing */}
                            {
                                item.sublinks.length > 0 && (
                                    <div
                                        className={`grid transition-all duration-500 ease-bezier ${isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                            }`}
                                    >
                                        <div className="overflow-hidden">
                                            <ul className="text-lg grid gap-2 mx-3 py-4">
                                                {item.sublinks.map((sub: any) => (
                                                    <li key={sub.href}>
                                                        <Link
                                                            href={sub.href}
                                                            className="link__white link-no-focus"
                                                            onClick={() => setExpanded(isExpanded ? null : item.href)}
                                                        >
                                                            {sub.title}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className={`border-y border-white/10 transition-opacity duration-300 border ${isExpanded ? "opacity-100 delay-500" : "opacity-0"}`} />
                                    </div>
                                )
                            }
                        </div>
                    )
                })
            }
        </div>
    );
}
