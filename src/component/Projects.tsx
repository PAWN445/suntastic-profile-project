import { useEffect, useState } from "react";
import { MapPin, Zap, Images } from "lucide-react";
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
    images: string[]; // unang picture ang magiging cover
};

// SAMPLE DATA: palitan ng totoong projects at pictures mo.
// Kapag ginawa mong [] ito, lalabas ulit ang "No projects yet".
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

    // Keyboard controls + i-lock ang scroll habang bukas ang modal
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label={project.title}
                className="w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="relative bg-green-950">
                    <img
                        className="h-[50vh] w-full object-contain md:h-[60vh]"
                        src={project.images[index]}
                        alt={`${project.title} photo ${index + 1}`}
                    />
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        autoFocus
                        className="absolute right-3 top-3 h-10 w-10 rounded-full bg-black/60 text-white hover:bg-green-700"
                    >
                        ✕
                    </button>

                    {total > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={prev}
                                aria-label="Previous photo"
                                className="absolute left-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-black/60 text-2xl text-white hover:bg-green-700"
                            >
                                ‹
                            </button>
                            <button
                                type="button"
                                onClick={next}
                                aria-label="Next photo"
                                className="absolute right-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-black/60 text-2xl text-white hover:bg-green-700"
                            >
                                ›
                            </button>
                            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
                                {index + 1} / {total}
                            </span>
                        </>
                    )}
                </div>
                <div className="p-5">
                    <h2 className="text-xl font-black text-gray-900">{project.title}</h2>
                    <p className="text-sm text-gray-500">
                        {project.category} • {project.location} • {project.capacity}
                    </p>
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
        <>
            {/* Hero */}
            <div className="relative w-full overflow-hidden">
                <img className="absolute inset-0 h-full w-full object-cover" src={ianiarshot} alt="" />
                <div className="absolute inset-0 bg-black/40" />
                <div className="relative z-10 flex min-h-120 flex-col items-center justify-center px-4 pt-24 pb-28 text-center text-white">
                    <span className="mb-4 rounded-full bg-white px-4 py-1 text-sm font-bold text-green-800">
                        #BawasBill
                    </span>
                    <h1 className="text-4xl font-black md:text-6xl">
                        Our <span className="text-green-400">Projects</span>
                    </h1>
                    <p className="mt-4 max-w-xl text-base text-white/90 md:text-xl">
                        Take a closer look at our solar installations, showcasing our commitment to quality, reliability, and clean energy solutions.
                    </p>
                </div>
            </div>

            <section className="w-full bg-linear-to-b from-green-50 via-white to-green-50 px-6 pb-16">
                {projects.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <img className="h-64 object-contain" src={promoImage} alt="" />
                        <h2 className="mt-4 text-2xl font-bold text-gray-900">NO PROJECTS YET</h2>
                        <p className="mt-1 text-sm text-gray-600">
                            Stay tuned for our latest updates via our social media account
                        </p>
                    </div>
                ) : (
                    <div className="mx-auto max-w-6xl">
                        {/* Filter na nakapatong sa hero */}
                        <div className="relative z-10 mx-auto -mt-8 flex w-fit flex-wrap justify-center gap-2 rounded-3xl bg-white p-2 shadow-xl">
                            {filters.map((f) => (
                                <button
                                    key={f}
                                    type="button"
                                    onClick={() => setFilter(f)}
                                    aria-pressed={filter === f}
                                    className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                                        filter === f
                                            ? "bg-green-700 text-white"
                                            : "text-gray-600 hover:bg-green-100"
                                    }`}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>

                        <p className="mt-8 text-center text-sm text-gray-500">
                            Click a project to see more photos
                        </p>

                        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {shown.map((p) => (
                                <button
                                    key={p.id}
                                    type="button"
                                    onClick={() => setSelected(p)}
                                    className="group flex flex-col overflow-hidden rounded-3xl bg-white text-left shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                                >
                                    <div className="relative h-64 w-full overflow-hidden">
                                        <img
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            src={p.images[0]}
                                            alt={p.title}
                                            loading="lazy"
                                        />
                                        <span className="absolute left-3 top-3 rounded-full bg-green-700 px-3 py-1 text-xs font-bold text-white">
                                            {p.category}
                                        </span>
                                        <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
                                            <Images size={14} /> {p.images.length}
                                        </span>
                                    </div>
                                    <div className="w-full border-t-4 border-green-600 p-5">
                                        <h2 className="text-lg font-black text-gray-900 group-hover:text-green-700">
                                            {p.title}
                                        </h2>
                                        <div className="mt-3 flex items-center justify-between gap-2 text-sm">
                                            <span className="flex items-center gap-1 text-gray-500">
                                                <MapPin size={16} /> {p.location}
                                            </span>
                                            <span className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 font-bold text-green-800">
                                                <Zap size={14} /> {p.capacity}
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>

                        {shown.length === 0 && (
                            <p className="mt-10 text-center text-gray-500">
                                No {filter.toLowerCase()} projects yet.
                            </p>
                        )}

                        {/* Call to action */}
                        <div className="mt-16 rounded-3xl bg-linear-to-r from-green-800 to-green-600 px-6 py-10 text-center text-white shadow-xl">
                            <h2 className="text-2xl font-black md:text-4xl">Ready to Switch to Solar?</h2>
                            <p className="mt-2 text-white/90">Schedule a free ocular site visit and get a solar solution designed for your home or business.</p>
                            <a
                                href={MESSENGER_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-6 inline-block rounded-full bg-white px-10 py-3 font-bold text-green-800 transition hover:bg-green-100"
                            >
                                Schedule a Visit
                            </a>
                        </div>
                    </div>
                )}
            </section>

            {selected && (
                <ProjectModal project={selected} onClose={() => setSelected(null)} />
            )}

            <Footer />
        </>
    );
}

export default Projects;