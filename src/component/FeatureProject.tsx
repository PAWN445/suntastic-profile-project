import { Link } from 'react-router-dom';
import { MapPin, Zap, PanelTop, PiggyBank } from 'lucide-react';
import karl from '../assets/image1.jpg';
import delrayph2 from '../assets/delrayph2.jpg';
import ianshot from '../assets/2.jpg';
import bulacan from '../assets/bulacan.jpg';

const projects = [
    {
        client: "Caloocan City",
        system: "6kWp Hybrid System",
        image: karl,
        overview: "Optimizing Energy Generation and Savings",
        details: [
            { icon: MapPin, label: "Location", value: "Caloocan City" },
            { icon: PanelTop, label: "Panels Installed", value: "12 x 715W Solar Panels" },
            { icon: PiggyBank, label: "Potential Monthly Savings", value: "₱8,700 – ₱10,200" },
        ],
    },
        {
        client: "Caloocan City",
        system: "6kWp Hybrid System",
        image: delrayph2,
        overview: "Optimizing Energy Generation and Savings",
        details: [
            { icon: MapPin, label: "Location", value: "Caloocan City" },
            { icon: PanelTop, label: "Panels Installed", value: "12 x 715W Solar Panels" },
            { icon: PiggyBank, label: "Potential Monthly Savings", value: "₱8,700 – ₱10,200" },
        ],
    },
        {
        client: "Caloocan City",
        system: "8kWp Hybrid System",
        image: ianshot,
        overview: "Optimizing Energy Generation and Savings",
        details: [
            { icon: MapPin, label: "Location", value: "Caloocan City" },
            { icon: PanelTop, label: "Panels Installed", value: "12 x 715W Solar Panels" },
            { icon: PiggyBank, label: "Potential Monthly Savings", value: "₱8,700 – ₱10,200" },
        ],
    },
        {
        client: "Bulacan",
        system: "8kWp Hybrid System",
        image: bulacan,
        overview: "Optimizing Energy Generation and Savings",
        details: [
            { icon: MapPin, label: "Location", value: "Bulacan" },
            { icon: PanelTop, label: "Panels Installed", value: "12 x 715W Solar Panels" },
            { icon: PiggyBank, label: "Potential Monthly Savings", value: "₱8,700 – ₱10,200" },
        ],
    },
];

function FeaturedProjects(){
    return(
        <section className="w-full bg-stone-50 px-6 py-20">
            <div className="text-center">
                <p className="text-sm font-bold tracking-widest text-green-700">SUNTASTIC SOLAR CORP</p>
                <h2 className="mt-2 text-4xl font-black">Featured Projects</h2>
                <div className="mx-auto mt-3 h-1 w-16 bg-green-700" />
            </div>

            <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-10">
                {projects.map((project) => (
                    <article key={project.client} className="group grid overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2">
                        <div className="relative h-72 overflow-hidden md:h-auto md:min-h-112">
                            <img className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" src={project.image} alt={`${project.system} sa project ni ${project.client}`} loading="lazy" />
                            <span className="absolute top-4 left-4 flex items-center gap-1 rounded-full bg-green-700 px-4 py-1 text-sm font-bold text-white">
                                <Zap className="h-4 w-4" /> {project.system}
                            </span>
                        </div>

                        <div className="flex flex-col justify-center gap-5 p-8 md:p-10">
                            <div>
                                <h3 className="text-3xl font-bold">{project.client}</h3>
                                <p className="mt-1 text-gray-600">{project.overview}</p>
                            </div>

                            <ul className="flex flex-col gap-4">
                                {project.details.map((detail) => (
                                    <li key={detail.label} className="flex items-center gap-4">
                                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100">
                                            <detail.icon className="h-5 w-5 text-green-700" />
                                        </span>
                                        <div>
                                            <p className="text-sm text-gray-500">{detail.label}</p>
                                            <p className="font-semibold">{detail.value}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>

                            <Link to="/projects" className="self-start rounded-xl bg-green-700 px-8 py-3 text-white hover:bg-green-800">
                                View Our Projects
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default FeaturedProjects