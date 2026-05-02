import Counter from "./Counter";

export default function Odometer() {
    const insights: Record<string, [number, string, string]> = {
        years: [20, "Years in Market", "/assets/svg/exceptional.svg"],
        engineers: [900, "Expert Software engineers", "/assets/svg/experience.svg"],
        projects: [1500, "Projects launched", "/assets/svg/kick-off.svg"],
        clients: [200, "Clients trusting us", "/assets/svg/trust.svg"],
    }

    return (
        <div className="text-center grid gap-10 text-white py-10 px-5 rounded-3xl">
            <h3 className="border-b pb-5">Strength in numbers</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
                {
                    Object.entries(insights).map(([key, [number, label, url]]) => (
                        <div key={key} className="grid gap-3">
                            <div className="mx-auto">
                                <img src={url} alt={label} className="w-12 h-12 md:w-24 md:h-24 bg-black rounded-xl p-1" />
                            </div>
                            <div>
                                <p className="text-brand dark:text-brand font-bold text-lg">
                                    <Counter value={number} />+
                                </p>
                                <p className="text-xl">{label}</p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
}
