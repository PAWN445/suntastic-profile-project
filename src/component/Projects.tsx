import { useEffect, useState } from "react";
import { MapPin, Zap, Images, ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import Footer from "./Footer";
import promoImage from "../assets/nopromo.png";
import residential from "../assets/residential.jpg";
import image3 from "../assets/image3.jpg";
import ian from "../assets/ian.jpg";
import ianiarshot from "../assets/ianairshot.jpg";
import image2 from "../assets/2.jpg";
import bulacan from "../assets/bulacan.jpg";
import bulacan2 from "../assets/bulacan2.jpg";
import delrayph2 from "../assets/delrayph2.jpg";
import delray2ph22 from "../assets/delray2ph22.jpg";
import atevi from "../assets/ate-vi1.jpg";
import atevi2 from "../assets/atevi2.jpg";
import image4 from "../assets/4.jpeg";
import boysimage from "../assets/boys.png";
import congress1 from "../assets/congress1.jpg";
import congress2 from "../assets/congress2.jpg";
import congress3 from "../assets/congress3.jpg";

const MESSENGER_URL = "https://m.me/SuntasticsolarCo/";

type Project = {
  id: number;
  title: string;
  category: "Residential" | "Commercial";
  location: string;
  capacity: string;
  images: string[];
};

const projects: Project[] = [
  {
    id: 1,
    title: "Brixton Solar Project",
    category: "Residential",
    location: "Caloocan City",
    capacity: "12 kW",
    images: [residential, image3],
  },
  {
    id: 2,
    title: "Del Rey 2 Solar Project",
    category: "Residential",
    location: "Caloocan City",
    capacity: "8 kW",
    images: [image4, boysimage],
  },
  {
    id: 3,
    title: "Del Rey 2 Solar Project Phase 2",
    category: "Residential",
    location: "Caloocan City",
    capacity: "6 kW",
    images: [delrayph2, delray2ph22],
  },
  {
    id: 4,
    title: "Kingstown 2",
    category: "Residential",
    location: "Caloocan City",
    capacity: "8 kW",
    images: [ian, ianiarshot, image2],
  },
  {
    id: 5,
    title: "Bulacan",
    category: "Residential",
    location: "Meycauayan City",
    capacity: "6 kW",
    images: [bulacan, bulacan2],
  },
  {
    id: 6,
    title: "Ate Vi Private Pool",
    category: "Commercial",
    location: "Caloocan City",
    capacity: "16 kW",
    images: [atevi, atevi2],
  },
  {
    id: 7,
    title: "Congress Village",
    category: "Residential",
    location: "Caloocan City",
    capacity: "6 kW",
    images: [congress1, congress2, congress3],
  },
];

const filters = ["All", "Residential", "Commercial"] as const;

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const total = project.images.length;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + total) % total);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % total);
    };
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose, total]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className="w-full max-w-4xl overflow-hidden rounded-xl bg-[#141414] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex items-center justify-center bg-black">
          <img
            className="h-[55vh] w-full object-contain md:h-[65vh]"
            src={project.images[index]}
            alt={`${project.title} photo ${index + 1}`}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            autoFocus
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-[#1A1A1A]"
          >
            <X className="h-5 w-5" />
          </button>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-[#1A1A1A]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-[#1A1A1A]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3.5 py-1 text-xs font-mono tracking-wider text-white/90 backdrop-blur-sm">
                {index + 1} / {total}
              </span>
            </>
          )}
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/10 px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-amber-400">
              {project.category}
            </p>
            <h2 className="mt-1 text-xl font-light text-white">{project.title}</h2>
          </div>
          <div className="flex items-center gap-6 text-sm text-neutral-300">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-emerald-400" />
              {project.location}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-white">
              <Zap className="h-4 w-4 text-amber-400" />
              {project.capacity}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const shown = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <div className="bg-[#F9F9F7] text-[#1A1A1A] selection:bg-[#1A1A1A] selection:text-[#F9F9F7]">
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[55vh] w-full flex-col justify-end overflow-hidden bg-[#1A1A1A] px-6 pb-16 pt-32 md:px-12 lg:px-20">
        <img
          className="absolute inset-0 h-full w-full object-cover opacity-45"
          src={ianiarshot}
          alt="Suntastic Solar Corp Projects"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-amber-400">
            Portfolio &mdash; #BawasBill
          </p>
          <h1 className="max-w-3xl text-4xl font-light leading-tight tracking-tight text-white md:text-6xl">
            Our <span className="italic text-emerald-400">projects.</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm font-light leading-relaxed text-white/80 md:text-base">
            Take a closer look at our completed solar installations, showcasing our commitment to
            quality, reliability, and clean energy solutions.
          </p>
        </div>
      </section>

      {/* 2. GALLERY SECTION */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12 lg:px-20">
        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <img className="h-56 object-contain opacity-90" src={promoImage} alt="" />
            <h2 className="mt-6 text-2xl font-light tracking-tight text-[#1A1A1A]">
              No projects yet
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              Stay tuned for our latest updates via our social media account.
            </p>
          </div>
        ) : (
          <>
            {/* Minimalist Filter Bar */}
            <div className="flex flex-col justify-between gap-6 border-b border-[#E5E7EB] pb-6 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-6">
                {filters.map((f) => {
                  const count =
                    f === "All"
                      ? projects.length
                      : projects.filter((p) => p.category === f).length;
                  const active = filter === f;
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFilter(f)}
                      aria-pressed={active}
                      className={`relative pb-2 text-sm transition-colors ${
                        active
                          ? "font-medium text-[#1A1A1A]"
                          : "text-neutral-500 hover:text-[#1A1A1A]"
                      }`}
                    >
                      {f}
                      <span className="ml-1.5 font-mono text-[11px] text-neutral-400">
                        ({count})
                      </span>
                      {active && (
                        <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#1A1A1A]" />
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">
                Select a project to view gallery
              </p>
            </div>

            {/* Project Grid */}
            <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelected(p)}
                  className="group flex flex-col text-left"
                >
                  <div className="relative aspect-4/3 w-full overflow-hidden rounded-md bg-neutral-200">
                    <img
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      src={p.images[0]}
                      alt={p.title}
                      loading="lazy"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-mono text-white backdrop-blur-sm">
                      <Images className="h-3.5 w-3.5" />
                      {p.images.length}
                    </span>
                  </div>

                  <div className="mt-4 flex w-full items-baseline justify-between gap-2">
                    <h2 className="text-lg font-medium text-[#1A1A1A] transition group-hover:text-emerald-700">
                      {p.title}
                    </h2>
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-neutral-500">
                      <Zap className="h-3.5 w-3.5 text-amber-500" />
                      {p.capacity}
                    </span>
                  </div>

                  <div className="mt-1 flex w-full items-center justify-between text-xs text-neutral-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {p.location}
                    </span>
                    <span className="uppercase tracking-wider">{p.category}</span>
                  </div>
                </button>
              ))}
            </div>

            {shown.length === 0 && (
              <p className="mt-16 text-center text-sm text-neutral-500">
                No {filter.toLowerCase()} projects yet.
              </p>
            )}
          </>
        )}
      </section>

      {/* 3. CTA BANNER */}
      <section className="border-t border-[#E5E7EB] bg-[#141414] px-6 py-20 text-white md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-400">
              Start Your Project
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-tight md:text-5xl">
              Ready to switch to solar?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">
              Schedule a free ocular site visit and get a solar solution designed for your home or
              business.
            </p>
          </div>
          <a
            href={MESSENGER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-medium text-[#1A1A1A] transition hover:bg-emerald-500 hover:text-white"
          >
            Schedule a Visit
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}

      <Footer />
    </div>
  );
}

export default Projects;