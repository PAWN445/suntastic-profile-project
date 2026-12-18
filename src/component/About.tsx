import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import aboutbg from '../assets/aboutbg.jpg';
import image4 from '../assets/ianairshot.jpg';
import Footer from './Footer';
import WhyChooseUs from './WhyChooseUs';

const coreValues = [
  {
    number: '01',
    title: 'Integrity',
    description:
      'We operate with honesty, transparency, accountability and ethical standards in everything we do and in all our dealings.',
  },
  {
    number: '02',
    title: 'Innovation',
    description:
      'We embrace new technologies and creative solutions to deliver the best solar systems.',
  },
  {
    number: '03',
    title: 'Excellence',
    description:
      'We maintain the highest standards in quality, workmanship, and professional service.',
  },
  {
    number: '04',
    title: 'Sustainability',
    description:
      'We are committed to protecting the environment through clean, renewable solar energy.',
  },
  {
    number: '05',
    title: 'Customer Satisfaction',
    description:
      "Our clients' success and satisfaction are at the heart of every project we undertake.",
  },
];

function About() {
  return (
    <div className="bg-[#F9F9F7] text-[#1A1A1A] selection:bg-[#1A1A1A] selection:text-[#F9F9F7]">
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[55vh] w-full flex-col justify-end overflow-hidden bg-[#1A1A1A] px-6 pb-16 pt-32 md:px-12 lg:px-20">
        <img
          className="absolute inset-0 h-full w-full object-cover opacity-45"
          src={aboutbg}
          alt="About Suntastic Solar Corp"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-amber-400">
            About Suntastic Solar Corp
          </p>
          <h1 className="max-w-3xl text-4xl font-light leading-tight tracking-tight text-white md:text-6xl">
            Solar to <span className="italic text-emerald-400">every Filipino.</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm font-light leading-relaxed text-white/80 md:text-base">
            A better future where every household in the Philippines runs on solar power which is
            sustainable, less expensive, and clean.
          </p>
          <div className="mt-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-medium text-[#1A1A1A] transition hover:bg-emerald-500 hover:text-white"
            >
              Contact Us
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. COMPANY STORY */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-700">
              Your Most Reliable Solar Partner
            </p>
            <h2 className="text-3xl font-light tracking-tight text-[#1A1A1A] md:text-5xl">
              Suntastic Solar Corp
            </h2>
            <div className="space-y-4 pt-2 text-sm leading-relaxed text-neutral-600 md:text-base">
              <p>
                A trusted renewable energy company dedicated to delivering high-quality solar energy
                solutions to residential, commercial, and industrial clients across the Philippines.
                Established in April 2026, Suntastic Solar Corporation is committed to making clean,
                reliable, and sustainable energy accessible to Filipino homes and businesses.
              </p>
              <p>
                We specialize in providing comprehensive solar energy solutions through quality
                solar products, professional installation, and carefully designed systems that meet
                the unique energy needs of every client.
              </p>
              <p>
                Our commitment goes beyond installation. We value customer satisfaction by providing
                reliable service, proper system commissioning, and dedicated after-sales support
                to ensure long-term performance and peace of mind.
              </p>
              <p>
                Guided by our commitment to People, Planet, and Progress, we strive to contribute to
                a more sustainable future by promoting renewable energy and reducing dependence on
                conventional electricity.
              </p>
            </div>
            <p className="border-l-2 border-amber-500 pl-4 pt-1 text-sm font-medium text-[#1A1A1A]">
              Our Vision: &ldquo;Solar to Every Filipino.&rdquo;
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-4/3 w-full overflow-hidden rounded-lg bg-neutral-200 lg:aspect-5/4">
              <img
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
                src={image4}
                alt="Aerial view of Suntastic Solar Corp installation"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION */}
      <section className="border-t border-[#E5E7EB] bg-white px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-2 md:gap-20">
          <div className="border-t border-[#1A1A1A] pt-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-700">
              01 &mdash; Purpose
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-tight text-[#1A1A1A]">Our Mission</h2>
            <p className="mt-5 text-sm leading-relaxed text-neutral-600 md:text-base">
              To be the leading renewable energy provider in the Philippines, bringing sustainable
              solar solutions to every home, business, and community &mdash; making clean energy
              accessible and affordable for all. To advocate solar power and accelerate the
              Philippines&apos; transition to a renewable energy center in the world.
            </p>
          </div>

          <div className="border-t border-[#1A1A1A] pt-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-600">
              02 &mdash; Direction
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-tight text-[#1A1A1A]">Our Vision</h2>
            <p className="mt-5 text-sm leading-relaxed text-neutral-600 md:text-base">
              To deliver high-quality, affordable, and reliable solar energy systems through
              professional installation, excellent customer service, and continuous innovation
              &mdash; while building long-term partnerships with every client we serve. A better
              future where the Philippines uses solar energy which is sustainable, less expensive,
              and clean.
            </p>
          </div>
        </div>
      </section>

      {/* 4. CORE VALUES */}
      <section className="border-t border-[#E5E7EB] bg-[#F9F9F7] px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
              What Guides Us
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-tight text-[#1A1A1A] md:text-4xl">
              Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {coreValues.map((value) => (
              <div key={value.title} className="border-t border-neutral-300 pt-6">
                <span className="font-mono text-xs text-neutral-400">{value.number}</span>
                <h3 className="mt-3 text-base font-medium text-[#1A1A1A]">{value.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />

      <Footer />
    </div>
  );
}

export default About;