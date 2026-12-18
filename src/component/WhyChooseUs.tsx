import southcal from '../assets/south-cal.jpg';

const reasons = [
  {
    number: '01',
    title: 'Professional Engineers',
    text: 'Licensed and experienced engineers design every system for optimal performance.',
  },
  {
    number: '02',
    title: 'Certified Installers',
    text: 'Our installation team is certified and trained to industry safety and quality standards.',
  },
  {
    number: '03',
    title: 'High Quality Materials',
    text: 'We source only premium-grade panels, inverters, and components from trusted brands.',
  },
  {
    number: '04',
    title: 'Warranty Support',
    text: 'Comprehensive warranty coverage on all materials and workmanship for your peace of mind.',
  },
  {
    number: '05',
    title: 'Competitive Pricing',
    text: 'Fair and transparent pricing with flexible payment options to fit every budget.',
  },
  {
    number: '06',
    title: 'After Sales Service',
    text: 'Dedicated support team available for maintenance, monitoring, and troubleshooting.',
  },
];

function WhyChooseUs() {
  return (
    <section className="relative w-full overflow-hidden bg-[#141414] px-6 py-24 text-white md:px-12 lg:px-20">
      <img
        className="absolute inset-0 h-full w-full object-cover opacity-20"
        src={southcal}
        alt="Suntastic Solar installation"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/80 via-[#141414]/70 to-[#141414]/90" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-12 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-amber-400">
              Our Advantage
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-tight text-white md:text-5xl">
              Why <span className="italic text-emerald-400">choose us.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-neutral-400">
            Built on engineering precision, certified workmanship, and long-term support for every
            Filipino home and business.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="group border-t border-white/15 pt-6 transition hover:border-emerald-400"
            >
              <span className="font-mono text-xs text-neutral-500 transition group-hover:text-amber-400">
                {reason.number}
              </span>
              <h3 className="mt-3 text-lg font-medium text-white">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;