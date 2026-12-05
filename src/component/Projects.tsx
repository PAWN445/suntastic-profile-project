import { useEffect, useState } from "react";
import Footer from "./Footer";
import promoImage from "../assets/nopromo.png";
import logo from "../assets/facebook-bg-png.png";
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
        location: "Caloocan city",
        capacity: "12 kW",
        images: [residential, image3],
    },
    {
        id: 2,
        title: "DEL Rey 2 Solar Project",
        category: "Residential",
        location: "Caloocan City",
        capacity: "8 kW",
        images: [image4, boysimage],
    },
    {
        id: 3,
        title: "Del Rey 2 Solar Project Phase 2",
        category: "Residential",
        location: "Caloocan city",
        capacity: "6 kW",
        images: [delrayph2, delray2ph22],
    },
    {
        id: 4,
        title: "kingstown 2",
        category: "Residential",
        location: "Caloocan city",
        capacity: "8 kW",
        images: [ian, ianiarshot, image2],
    },
    {
        id: 5,
        title: "bulacan",
        category: "Residential",
        location: "Caloocan city",
        capacity: "6 kW",
        images: [bulacan, bulacan2],
    },
    {
        id: 6,
        title: "ate vi private pool",
        category: "Commercial",
        location: "Caloocan city",
        capacity: "16 kW",
        images: [atevi, atevi2],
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
                className="w-full max-w-3xl overflow-hidden rounded-xl bg-gray-900 text-white"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="relative bg-black">
                    <img
                        className="h-[50vh] md:h-[60vh] w-full object-contain"
                        src={project.images[index]}
                        alt={`${project.title} photo ${index + 1}`}
                    />
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        autoFocus
                        className="absolute right-3 top-3 h-10 w-10 rounded-full bg-black/60 hover:bg-green-700"
                    >
                        ✕
                    </button>

                    {total > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={prev}
                                aria-label="Previous photo"
                                className="absolute left-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-black/60 text-2xl hover:bg-green-700"
                            >
                                ‹
                            </button>
                            <button
                                type="button"
                                onClick={next}
                                aria-label="Next photo"
                                className="absolute right-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-black/60 text-2xl hover:bg-green-700"
                            >
                                ›
                            </button>
                            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs">
                                {index + 1} / {total}
                            </span>
                        </>
                    )}
                </div>
                <div className="p-5">
                    <h2 className="text-xl font-bold">{project.title}</h2>
                    <p className="text-sm text-gray-300">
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
            <section className="w-full min-h-200 bg-gray-900 px-6 pt-32 pb-16 text-white md:pt-44">
                {projects.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-center">
                        <img className="h-64 object-contain" src={promoImage} alt="" />
                        <h1 className="mt-4 text-2xl font-bold">NO PROJECTS YET</h1>
                        <p className="mt-1 text-sm">
                            Stay tuned for our latest updates via our social media account
                        </p>
                    </div>
                ) : (
                    <div className="mx-auto max-w-6xl">
                        <h1 className="text-center text-3xl font-bold">OUR PROJECTS</h1>
                        <p className="mt-2 text-center text-sm text-gray-300">
                            Click a project to see more photos
                        </p>

                        <div className="mt-8 flex flex-wrap justify-center gap-3">
                            {filters.map((f) => (
                                <button
                                    key={f}
                                    type="button"
                                    onClick={() => setFilter(f)}
                                    aria-pressed={filter === f}
                                    className={`rounded-full px-5 py-2 text-sm transition-colors ${
                                        filter === f
                                            ? "bg-green-600"
                                            : "bg-gray-800 hover:bg-gray-700"
                                    }`}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>

                        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {shown.map((p) => (
                                <button
                                    key={p.id}
                                    type="button"
                                    onClick={() => setSelected(p)}
                                    className="group overflow-hidden rounded-xl bg-gray-800 text-left transition-transform hover:-translate-y-1"
                                >
                                    <div className="h-56 overflow-hidden">
                                        <img
                                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                            src={p.images[0]}
                                            alt={p.title}
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="p-4">
                                        <span className="text-xs font-semibold text-green-400">
                                            {p.category}
                                        </span>
                                        <h2 className="text-lg font-bold">{p.title}</h2>
                                        <p className="text-sm text-gray-300">
                                            {p.location} • {p.capacity}
                                        </p>
                                    </div>
                                </button>
                            ))}
                        </div>

                        {shown.length === 0 && (
                            <p className="mt-10 text-center text-gray-400">
                                No {filter.toLowerCase()} projects yet.
                            </p>
                        )}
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