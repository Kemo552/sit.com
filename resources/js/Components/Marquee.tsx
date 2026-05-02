export default function Marquee() {
    const logos = [
        { src: "https://www.vegaitglobal.com/media/efmhn31y/howden_white.svg", alt: "Logo 1" },
        { src: "https://www.vegaitglobal.com/media/ck5b32r1/unicredit-bank_logo-1.svg", alt: "Logo 4" },
        { src: "https://www.vegaitglobal.com/media/efmhn31y/howden_white.svg", alt: "Logo 1" },
        { src: "https://www.vegaitglobal.com/media/ck5b32r1/unicredit-bank_logo-1.svg", alt: "Logo 4" },
        { src: "https://www.vegaitglobal.com/media/efmhn31y/howden_white.svg", alt: "Logo 1" },
        { src: "https://www.vegaitglobal.com/media/ck5b32r1/unicredit-bank_logo-1.svg", alt: "Logo 4" },
    ];

    return (
        <div className="items-center">
            <div className="overflow-hidden w-full">
                <ul className="flex w-max animate-marquee gap-10 md:gap-14 text-white">
                    {/* FIRST SET */}
                    {logos.map((logo, i) => (
                        <li key={`a-${i}`} className="flex-shrink-0">
                            <img src={logo.src} alt={logo.alt} className="h-4" />
                        </li>
                    ))}

                    {/* DUPLICATED SET (seamless loop) */}
                    {logos.map((logo, i) => (
                        <li key={`b-${i}`} className="flex-shrink-0">
                            <img src={logo.src} alt={logo.alt} className="h-4" />
                        </li>
                    ))}

                </ul>
            </div>
        </div>
    );
}
