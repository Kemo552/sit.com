import React, { Children, useState } from "react";
import Marquee from "./Marquee";

type HeroProps = {
    src: string;
    marquee?: boolean;
    children: React.ReactNode;
    className?: string;
}

const Title = ({ children }: { children: React.ReactNode }) => <>{children}</>;
Title.displayName = "title";
Hero.Title = Title;
const Content = ({ children }: { children: React.ReactNode }) => <>{children}</>;
Content.displayName = "content";
Hero.Content = Content;
const Links = ({ children }: { children: React.ReactNode }) => <>{children}</>;
Links.displayName = "links";
Hero.Links = Links;

export default function Hero({ children, src, marquee = false, className = '' }: HeroProps) {
    const [loaded, setLoaded] = useState(false);
    let title: React.ReactNode = null;
    let content: React.ReactNode = null;
    let links: React.ReactNode = null;

    Children.forEach(children, (child) => {
        if (!React.isValidElement(child)) return;

        const type = (child.type as any).displayName;

        if (type === "title") title = child.props.children;
        if (type === "content") content = child.props.children;
        if (type === "links") links = child.props.children;
    });

    return (
        <div className={`absolute top-0 left-0 w-full overflow-hidden h-screen ${className}`}>
            <img
                src={src}
                onLoad={() => setLoaded(true)}
                className={`object-cover h-full w-full brightness-75 tr tr__hero transform-gpu will-change-transform ${loaded ? "scale-105" : "scale-100"
                    }`}
                alt="Get in touch"
            />

            <div className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-black to-transparent" />
            <div>
                <div className="absolute bottom-6 left-0 px-4 md:py-8 md:px-16 w-full transition-all duration-500">
                    <div>
                        <h1 className="hero_head_w hero_head_t mb-6 md:mb-7">
                            {title}
                        </h1>
                        <p className="flex_w_lg mb-5 md:mb-6 hero_content">
                            {content}
                        </p>
                        <div>
                            {links}
                        </div>
                    </div>
                    {marquee && (
                        <div className="mt-5 md:mt-7">
                            <Marquee />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
