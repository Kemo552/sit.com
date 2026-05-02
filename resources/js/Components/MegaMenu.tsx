import { Link } from "@inertiajs/react";
import Grid from "./Grid";

type MegaMenuItem = {
    title: string;
    url: string;
    icon?: string;
    content?: string;
}

type MegaMenuProps = {
    items: MegaMenuItem[];
    className?: string;
}

export default function MegaMenu({ items = [], className = "" }: MegaMenuProps) {
    const itemsPerColumn = items.length > 3 ? 10 : 1;
    const columnCount = items.length > 3
        ? Math.min(3, Math.ceil(items.length / 8))
        : items.length;

    return (
        <div className={`absolute top-full right-0 left-0 pt-5 mx-48 flex ` + className}>
            <div
                className="mx-auto p-12 bg-black rounded-3xl grid gap-4"
                style={{
                    gridTemplateColumns: `repeat(${columnCount}, minmax(140px, auto))`,
                    gridTemplateRows: `repeat(${itemsPerColumn}, auto)`,
                    gridAutoFlow: 'column'
                }}
            >
                {
                    items.map((item: any) => (
                        <Link key={item.url} href={item.url} className="text-white/80 hover:text-white tr__300">
                            {
                                item.icon !== undefined ?
                                    (
                                        <Grid className="">
                                            <img src={item.icon} className="w-10" />
                                            <Grid gap="1">
                                                <p className="text-white">{item.title}</p>
                                                <span className="text-white/80 text-sm">{item.content}</span>
                                            </Grid>
                                        </Grid>
                                    )
                                    : (item.title)
                            }
                        </Link>
                    ))
                }
            </div>
        </div>
    );
}

// <div
//     className="min-w-32 w-auto mx-auto h-auto p-12 bg-black rounded-3xl grid grid-flow-col gap-x-10 gap-y-5"
//     style={{
//         gridTemplateColumns: `repeat(${Math.ceil(items.length / 5)}, minmax(120px, auto))`
//     }}
// ></div>
