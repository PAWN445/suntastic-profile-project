import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import battery from '../assets/suness-battery.png';
import inverter from '../assets/deye-inverter.png';
import panel from '../assets/canadian-panel.png';

type Product = {
  number: string;
  title: string;
  category: string;
  image?: string;
  highlight: string;
  description: string;
};

const products: Product[] = [
  {
    number: '01',
    title: 'Solar Panels',
    category: 'PV Modules',
    image: panel,
    highlight: 'Up to 720W',
    description:
      'High-efficiency monocrystalline and polycrystalline panels with 25-year performance warranty.',
  },
  {
    number: '02',
    title: 'Inverters',
    category: 'Power Conversion',
    image: inverter,
    highlight: 'Up to 98%',
    description:
      'String and hybrid inverters from trusted brands, with built-in smart monitoring.',
  },
  {
    number: '03',
    title: 'Lithium Batteries',
    category: 'Energy Storage',
    image: battery,
    highlight: 'LiFePO4',
    description:
      'Safe, long-lasting energy storage for reliable day and night power independence.',
  },
];

function OurProducts() {
  return (
    <section className="border-t border-[#E5E7EB] bg-white px-6 py-24 text-[#1A1A1A] md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5E7EB] pb-12 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-emerald-700">
              Premium Equipment
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-tight text-[#1A1A1A] md:text-5xl">
              Our <span className="italic text-amber-600">products.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-neutral-600">
            Tier-1 solar hardware carefully selected for durability, high yield, and long-term
            reliability in Philippine weather conditions.
          </p>
        </div>

        {/* Product Grid */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
          {products.map((product) => (
            <article key={product.title} className="group flex flex-col">
              {/* Minimalist Image Stage */}
              <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-md bg-[#F9F9F7] p-8">
                <span className="absolute left-4 top-4 font-mono text-xs text-neutral-400">
                  {product.number}
                </span>
                <span className="absolute right-4 top-4 text-[11px] font-medium uppercase tracking-[0.15em] text-neutral-500">
                  {product.category}
                </span>

                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    className="h-4/5 w-4/5 object-contain transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="text-xs uppercase tracking-widest text-neutral-400">
                    No Image
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="mt-6 flex flex-1 flex-col border-t border-[#E5E7EB] pt-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-xl font-medium text-[#1A1A1A]">{product.title}</h3>
                  <span className="font-mono text-xs font-medium text-emerald-700">
                    {product.highlight}
                  </span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                  {product.description}
                </p>

                <Link
                  to="/contact"
                  className="mt-6 inline-flex items-center gap-1.5 self-start border-b border-[#1A1A1A] pb-1 text-xs font-medium uppercase tracking-[0.15em] text-[#1A1A1A] transition hover:border-emerald-700 hover:text-emerald-700"
                >
                  Get a Quote
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OurProducts;