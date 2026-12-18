import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, ArrowUpRight, ArrowRight, Calculator, MessageCircle } from "lucide-react";

import heroImage from "../assets/commercial.jpg";
import image1 from "../assets/image1.jpg";
import image2 from "../assets/ate-vi1.jpg";
import image3 from "../assets/ian.jpg";
import ian from "../assets/ian.jpg";
import ianairshot from "../assets/ianairshot.jpg";
import residential from "../assets/residential.jpg";
import commercial from "../assets/commercial.jpg";
import industrial from "../assets/industrial.jpg";
//import testimonial from "../assets/forbg.jpeg";
import image4 from "../assets/4.jpeg";
import boysimage from "../assets/boys.png";

import Footer from "./Footer";
import OurProducts from "./OurProducts";
import InstallationProcess from "./InstallationProcess";
import FeaturedProjects from "./FeatureProject";
import LogoMarque from "./LogoMarque";

const services = [
  {
    number: "01",
    title: "Residential Solar",
    image: residential,
    description:
      "Rooftop solar for homes, reducing electricity bills and carbon footprint while increasing energy independence.",
  },
  {
    number: "02",
    title: "Commercial Solar",
    image: commercial,
    description: "Solar systems tailored for offices, malls, and growing businesses.",
  },
  {
    number: "03",
    title: "Industrial Solar",
    image: industrial,
    description: "Large-scale installations engineered for factories and manufacturing plants.",
  },
  {
    number: "04",
    title: "Hybrid Systems",
    image: ianairshot,
    description: "Solar paired with battery storage for continuous, reliable power supply.",
  },
  {
    number: "05",
    title: "Off-Grid",
    image: image2,
    description: "Standalone solar solutions for remote areas without utility grid access.",
  },
  {
    number: "06",
    title: "Grid-Tie",
    image: ian,
    description: "Connect to the utility grid and export surplus energy via net metering.",
  },
  {
    number: "07",
    title: "Maintenance",
    image: boysimage,
    description: "Scheduled cleaning, inspection, and repair for peak system efficiency.",
  },
  {
    number: "08",
    title: "Energy Audit",
    image: image4,
    description: "Comprehensive usage assessment to recommend the right solar setup.",
  },
];

const MESSENGER_URL = "https://m.me/SuntasticsolarCo/";

function Home() {
  const [bill, setBill] = useState("");
  const [cal, setCal] = useState<number>(0);
  const [totalPanels, setTotalPanels] = useState<number>(0);
  const [totalSave, setTotalSave] = useState<number>(0);

  function calculate() {
    const electricBill = parseFloat(bill);
    if (isNaN(electricBill) || electricBill <= 0) {
      setCal(0);
      setTotalPanels(0);
      setTotalSave(0);
      return;
    }

    const rate = 15;
    const monthlyKwh = electricBill / rate;
    const days = 30;
    const peakHours = 4.5;
    const dailyKwh = monthlyKwh / days;
    const systemSize = dailyKwh / peakHours;
    const systemSizeWatts = systemSize * 1000;

    const panelWatts = 660;
    const qtyPanels = systemSizeWatts / panelWatts;

    const savings = 0.5;
    const monthlySave = electricBill * savings;

    setCal(Math.round(systemSize));
    setTotalPanels(Math.round(qtyPanels));
    setTotalSave(Math.round(monthlySave));
  }

  return (
    <div className="bg-[#F9F9F7] text-[#1A1A1A] selection:bg-[#1A1A1A] selection:text-[#F9F9F7]">
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[92vh] w-full flex-col justify-end overflow-hidden bg-[#1A1A1A] px-6 pb-16 pt-32 md:px-12 lg:px-20">
        <img
          className="absolute inset-0 h-full w-full object-cover opacity-55"
          src={heroImage}
          alt="Solar panel installation ng Suntastic Solar Corp"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/20" />

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-amber-400">
            Suntastic Solar Corp &mdash; Philippines
          </p>
          <h1 className="max-w-4xl text-4xl font-light leading-[1.1] tracking-tight text-white md:text-6xl lg:text-7xl">
            Empowering your future with{" "}
            <span className="font-normal italic text-emerald-400">clean energy.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-white/80 md:text-lg">
            Architectural-grade solar installations for Filipino homes, businesses, and industrial facilities.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-[#1A1A1A] transition hover:bg-emerald-500 hover:text-white"
            >
              Free Consultation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition hover:border-white hover:bg-white/15"
            >
              Free Ocular Site Visit
            </Link>
          </div>
        </div>
      </section>

      {/* 2. LOGO MARQUEE */}
      <div className="border-b border-[#E5E7EB] bg-white">
        <LogoMarque title="Our Trusted Brands" />
      </div>

      {/* 3. VISION & PILLARS */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-700">
              Our Vision
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-tight text-[#1A1A1A] md:text-5xl">
              Solar to Every Filipino
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-neutral-600">
              Suntastic Solar Corporation provides innovative solar energy solutions for residential,
              commercial, and industrial applications across the Philippines.
            </p>

            <a
              href={MESSENGER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 border-b border-[#1A1A1A] pb-1 text-sm font-medium text-[#1A1A1A] transition hover:border-emerald-700 hover:text-emerald-700"
            >
              Message Us Now
              <ArrowRight className="h-4 w-4" />
            </a>

            {/* Minimalist Pillars */}
            <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E5E7EB] pt-8 sm:grid-cols-3">
              <div>
                <p className="text-lg font-medium tracking-tight text-[#1A1A1A]">FREE</p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                  Ocular site visit &amp; initial assessment
                </p>
              </div>
              <div>
                <p className="text-lg font-medium tracking-tight text-[#1A1A1A]">CUSTOM</p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                  Tailored solar energy systems
                </p>
              </div>
              <div>
                <p className="text-lg font-medium tracking-tight text-[#1A1A1A]">CARE</p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                  Ongoing after-sales support
                </p>
              </div>
            </div>
          </div>

          {/* Right Architectural Image Grid */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="col-span-2 aspect-16/10 overflow-hidden rounded-lg bg-neutral-200">
              <img
                src={image1}
                alt="Solar installation overview"
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
            <div className="aspect-4/3 overflow-hidden rounded-lg bg-neutral-200">
              <img
                src={image2}
                alt="Solar project detail"
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
            <div className="aspect-4/3 overflow-hidden rounded-lg bg-neutral-200">
              <img
                src={image3}
                alt="Completed rooftop solar"
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section className="border-t border-[#E5E7EB] bg-white px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 border-b border-[#E5E7EB] pb-12 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-600">
                Services
              </p>
              <h2 className="mt-3 text-3xl font-light tracking-tight text-[#1A1A1A] md:text-5xl">
                Here&apos;s what we can do for you
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-neutral-600">
              From installation and net metering assistance to ongoing cleaning and maintenance—we
              handle the details so you can enjoy reliable renewable energy.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div key={service.title} className="group flex flex-col">
                <div className="relative aspect-4/3 w-full overflow-hidden rounded-md bg-neutral-100">
                  <img
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-2">
                  <h3 className="text-lg font-medium text-[#1A1A1A]">{service.title}</h3>
                  <span className="text-xs font-mono text-neutral-400">{service.number}</span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                  {service.description}
                </p>
                <Link
                  to="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#1A1A1A] transition hover:text-emerald-700"
                >
                  Learn More
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EXISTING COMPONENTS */}
      <OurProducts />
      <InstallationProcess />

      {/* 6. SOLAR CALCULATOR & FINANCING */}
      <section className="relative overflow-hidden bg-[#141414] px-6 py-24 text-white md:px-12 lg:px-20">
        <img
          className="absolute inset-0 h-full w-full object-cover opacity-20"
          src={industrial}
          alt="background calculator"
        />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Calculator Card */}
          <div className="rounded-xl border border-white/10 bg-[#1A1A1A]/90 p-8 backdrop-blur-md lg:col-span-5">
            <div className="flex items-center gap-2 text-amber-400">
              <Calculator className="h-4 w-4" />
              <span className="text-xs font-medium uppercase tracking-[0.2em]">#BawasBill</span>
            </div>
            <h3 className="mt-2 text-2xl font-light tracking-tight">Estimate your solar setup</h3>

            <div className="mt-6">
              <label
                htmlFor="electric-bill"
                className="block text-xs uppercase tracking-wider text-neutral-400"
              >
                Average Monthly Electric Bill (PHP)
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="electric-bill"
                  className="w-full rounded-md border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder-neutral-500 outline-none transition focus:border-emerald-500"
                  type="number"
                  min="0"
                  value={bill}
                  onChange={(e) => setBill(e.target.value)}
                  placeholder="e.g. 10000"
                />
                <button
                  onClick={calculate}
                  className="shrink-0 rounded-md bg-emerald-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-emerald-500"
                >
                  Calculate
                </button>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-neutral-400">System Size</p>
                <p className="mt-1 text-2xl font-light text-white">
                  {cal} <span className="text-xs text-neutral-400">kW</span>
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-neutral-400">Panels</p>
                <p className="mt-1 text-2xl font-light text-white">
                  {totalPanels} <span className="text-xs text-neutral-400">pcs</span>
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-neutral-400">Est. Savings</p>
                <p className="mt-1 text-2xl font-light text-emerald-400">
                  ₱{totalSave.toLocaleString()}
                </p>
              </div>
            </div>
            <p className="mt-4 text-[11px] text-neutral-500">
              *Estimates are based on average ₱15/kWh rate and 660W panel sizing.
            </p>
          </div>

          {/* Right: Savings Pitch */}
          <div className="lg:col-span-7 lg:pl-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-400">
              Start Saving
            </p>
            <h2 className="mt-4 text-4xl font-light leading-tight tracking-tight md:text-6xl">
              Cut Your Bill. <br />
              <span className="text-amber-400">Power Your Future.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-300">
              Hindi kailangang patuloy na tumaas ang electric bill mo. I-enter ang monthly bill mo
              para makita ang estimate, tapos mag-message sa amin para sa free ocular site visit
              at custom quote.
            </p>
            <a
              href="https://www.messenger.com/t/101486592402519"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-[#1A1A1A] transition hover:bg-emerald-500 hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Get a Free Quote
            </a>
          </div>
        </div>
      </section>

      {/* 7. FEATURED PROJECTS */}
      <FeaturedProjects />

      {/* 8. TESTIMONIALS */}
      <section className="relative border-t border-[#E5E7EB] bg-[#F9F9F7] px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
            Client Stories
          </p>
          <div className="mt-6 flex justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
            ))}
          </div>
          <blockquote className="mt-8 text-2xl font-light leading-relaxed text-[#1A1A1A] md:text-3xl">
            &ldquo;The whole package is highly recommended! This includes panels, inverter,
            cabling and even the efficient manpower. The system was also explained clearly and
            supported by FAQs for our reference. Satisfied customer!&rdquo;
          </blockquote>
          <p className="mt-8 text-sm font-medium text-[#1A1A1A]">Karl</p>
          <p className="text-xs uppercase tracking-widest text-neutral-500">Caloocan City</p>

          <a
            href={MESSENGER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-full border border-[#1A1A1A] px-8 py-3 text-sm font-medium text-[#1A1A1A] transition hover:bg-[#1A1A1A] hover:text-white"
          >
            Start Your Solar Journey
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* 9. FOOTER */}
      <Footer />
    </div>
  );
}

export default Home;