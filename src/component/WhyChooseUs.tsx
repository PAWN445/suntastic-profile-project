import southcal from '../assets/south-cal.jpg'

const reasons = [
    {
        title: 'Professional Engineers',
        text: 'Licensed and experienced engineers design every system for optimal performance.',
    },
    {
        title: 'Certified Installers',
        text: 'Our installation team is certified and trained to industry safety and quality standards.',
    },
    {
        title: 'High Quality Materials',
        text: 'We source only premium-grade panels, inverters, and components from trusted brands.',
    },
    {
        title: 'Warranty Support',
        text: 'Comprehensive warranty coverage on all materials and workmanship for your peace of mind.',
    },
    {
        title: 'Competitive Pricing',
        text: 'Fair and transparent pricing with flexible payment options to fit every budget.',
    },
    {
        title: 'After Sales Service',
        text: 'Dedicated support team available for maintenance, monitoring, and troubleshooting.',
    },
];

function WhyChooseUs(){
    return(
        <section className='relative w-full overflow-hidden mt-20 py-16 px-6'>
            <img className='absolute inset-0 h-full w-full object-cover' src={southcal} alt="Solar installation" />
            <div className="absolute inset-0 bg-black/70" />

            <div className='relative z-10 max-w-6xl mx-auto'>
                <h2 className='text-3xl font-bold text-white text-center mb-12'>
                    Why <span className='text-green-500'>Choose Us</span>
                </h2>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {reasons.map((reason) => (
                        <div
                            key={reason.title}
                            className='bg-white/10 border border-white/20 border-t-4 border-t-green-500 rounded-xl p-6 text-center backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white/20'
                        >
                            <h3 className='text-xl font-bold text-amber-500 mb-3'>{reason.title}</h3>
                            <p className='text-sm text-white leading-relaxed'>{reason.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default WhyChooseUs