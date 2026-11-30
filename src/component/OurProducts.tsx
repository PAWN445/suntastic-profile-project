import { Sun, Zap, BatteryCharging } from 'lucide-react';

const products = [
    {
        title: "Solar Panels",
        icon: Sun,
        description:
            "High-efficiency monocrystalline and polycrystalline panels from leading global manufacturers. Built to withstand harsh weather with 25-year performance warranty.",
        highlight: "Up to 720W per panel",
    },
    {
        title: "Inverters",
        icon: Zap,
        description:
            "String and hybrid inverters from trusted brands. Converts DC solar energy to AC power with maximum efficiency and built-in monitoring capabilities.",
        highlight: "Up to 98% efficiency",
    },
    {
        title: "Lithium Batteries",
        icon: BatteryCharging,
        description:
            "LiFePO4 lithium iron phosphate battery storage systems. Safe, long-lasting energy storage for day and night power independence.",
    },
];

function OurProducts(){
    return(
        <section className="w-full bg-stone-50 px-6 py-16 text-center">
            <p className="text-sm font-bold tracking-widest text-green-700">PREMIUM EQUIPMENT</p>
            <h2 className="mt-2 text-3xl font-black">Our Products</h2>

            <div className="mx-auto mt-10 grid max-w-6xl gap-8 md:grid-cols-3">
                {products.map((product) => (
                    <div key={product.title} className="flex flex-col items-center rounded-xl border-t-4 border-green-600 bg-white p-8 shadow">
                        <product.icon className="h-12 w-12 text-green-700" />
                        <h3 className="mt-4 text-2xl font-bold">{product.title}</h3>
                        <p className="mt-3 mb-6 text-gray-600">{product.description}</p>
                        {product.highlight && (
                            <span className="mt-auto rounded-full bg-green-100 px-4 py-2 font-semibold text-green-800">
                                {product.highlight}
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default OurProducts