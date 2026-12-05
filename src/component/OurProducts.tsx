import { Sun, Zap, BatteryCharging, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

// Kapag may transparent PNG ka na, i-uncomment ito at ilagay sa "image" ng product
// import panelImg from "../assets/panel.png";
// import inverterImg from "../assets/inverter.png";
// import batteryImg from "../assets/battery.png";

type Product = {
    title: string;
    headline: [string, string];
    icon: LucideIcon;
    image?: string;
    highlight: string;
    description: string;
};

const products: Product[] = [
    {
        title: "Solar Panels",
        headline: ["SOLAR", "PANELS"],
        icon: Sun,
        // image: panelImg,
        highlight: "Up to 720W",
        description:
            "High-efficiency monocrystalline and polycrystalline panels with 25-year performance warranty.",
    },
    {
        title: "Inverters",
        headline: ["SMART", "INVERTER"],
        icon: Zap,
        // image: inverterImg,
        highlight: "Up to 98%",
        description:
            "String and hybrid inverters from trusted brands, with built-in monitoring.",
    },
    {
        title: "Lithium Batteries",
        headline: ["POWER", "BATTERY"],
        icon: BatteryCharging,
        // image: batteryImg,
        highlight: "LiFePO4",
        description:
            "Safe, long-lasting energy storage for day and night power independence.",
    },
];

function OurProducts() {
    return (
        <section className="w-full bg-stone-50 px-6 py-16 text-center">
            <p className="text-sm font-bold tracking-widest text-green-700">PREMIUM EQUIPMENT</p>
            <h2 className="mt-2 text-3xl font-black">Our Products</h2>

            <div className="mx-auto mt-10 grid max-w-6xl gap-8 md:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                    <article
                        key={product.title}
                        className="group mx-auto flex w-full max-w-sm flex-col overflow-hidden rounded-3xl bg-white p-6 text-left shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
                    >
                        {/* Malaking text sa likod + product sa harap */}
                        <div className="relative h-80">
                            <p
                                aria-hidden="true"
                                className="text-center text-5xl font-black leading-tight tracking-tight text-green-600"
                            >
                                {product.headline[0]}
                                <br />
                                {product.headline[1]}
                            </p>

                            <div className="absolute inset-x-0 bottom-5 z-10 flex h-56 items-center justify-center">
                                {product.image ? (
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        loading="lazy"
                                        className="h-full w-full -rotate-12 object-contain drop-shadow-2xl transition duration-500 group-hover:-rotate-6 group-hover:scale-105"
                                    />
                                ) : (
                                    <product.icon
                                        aria-hidden="true"
                                        className="h-44 w-44 -rotate-12 text-lime-500 drop-shadow-2xl transition duration-500 group-hover:-rotate-6 group-hover:scale-105"
                                    />
                                )}
                            </div>

                            {/* Anino sa ilalim ng product */}
                            <div className="absolute bottom-2 left-1/2 h-4 w-3/4 -translate-x-1/2 rounded-full bg-black/20 blur-md" />
                        </div>

                        <p className="mt-4 text-4xl font-black text-green-600">{product.highlight}</p>
                        <h3 className="mt-1 text-xl font-bold text-gray-900">{product.title}</h3>
                        <p className="mt-1 mb-6 text-sm text-green-700">{product.description}</p>

                        <Link
                            to="/contact"
                            className="mt-auto block rounded-2xl bg-black py-4 text-center font-bold text-white transition hover:bg-green-700"
                        >
                            Get a Quote
                        </Link>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default OurProducts;