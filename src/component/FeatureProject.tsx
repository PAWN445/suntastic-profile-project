import { Link } from 'react-router-dom';
import { MapPin, Zap, PanelTop, ArrowUpRight } from 'lucide-react';
import karl from '../assets/image1.jpg';
import delrayph2 from '../assets/delrayph2.jpg';
import ianshot from '../assets/2.jpg';
import bulacan from '../assets/bulacan.jpg';

const projects = [
  {
    number: '01',
    client: 'Caloocan City',
    system: '12kWp Hybrid System',
    image: karl,
    overview: 'Optimizing energy generation and long-term savings.',
    details: [
      { icon: MapPin, label: 'Location', value: 'Caloocan City' },
      { icon: PanelTop, label: 'Panels Installed', value: '12 × 725W Solar Panels' },
    ],
  },
  {
    number: '02',
    client: 'Caloocan City',
    system: '6kWp Hybrid System',
    image: delrayph2,
    overview: 'Optimizing energy generation and long-term savings.',
    details: [
      { icon: MapPin, label: 'Location', value: 'Caloocan City' },
      { icon: PanelTop, label: 'Panels Installed', value: '5 × 720W Solar Panels' },
    ],
  },
  {
    number: '03',
    client: 'Caloocan City',
    system: '8kWp Hybrid System',
    image: ianshot,
    overview: 'Optimizing energy generation and long-term savings.',
    details: [
      { icon: MapPin, label: 'Location', value: 'Caloocan City' },
      { icon: PanelTop, label: 'Panels Installed', value: '11 × 720W Solar Panels' },
    ],
  },
  {
    number: '04',
    client: 'Bulacan',
    system: '6kWp Hybrid System',
    image: bulacan,
    overview: 'Optimizing energy generation and long-term savings.',
    details: [
      { icon: MapPin, label: 'Location', value: 'Bulacan' },
      { icon: PanelTop, label: 'Panels Installed', value: '10 × 600W Solar Panels' },
    ],
  },
];

function FeaturedProjects() {
  return (
    <section className="border-t border-[#E5E7EB] bg-white px-6 py-24 text-[#1A1A1A] md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5E7EB] pb-12 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-emerald-700">
              Suntastic Solar Corp
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-tight text-[#1A1A1A] md:text-5xl">
              Featured <span className="italic text-amber-600">projects.</span>
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex shrink-0 items-center gap-1.5 border-b border-[#1A1A1A] pb-1 text-xs font-medium uppercase tracking-[0.15em] text-[#1A1A1A] transition hover:border-emerald-700 hover:text-emerald-700"
          >
            View All Projects
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Alternating Minimalist List */}
        <div className="divide-y divide-[#E5E7EB]">
          {projects.map((project, index) => {
            const isEven = index % 2 === 1;
            return (
              <article
                key={`${project.client}-${project.system}-${index}`}
                className="group grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12 lg:gap-16"
              >
                {/* Image */}
                <div
                  className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="relative aspect-16/10 w-full overflow-hidden rounded-md bg-neutral-100">
                    <img
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      src={project.image}
                      alt={`${project.system} sa project ni ${project.client}`}
                      loading="lazy"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#1A1A1A]/80 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      <Zap className="h-3.5 w-3.5 text-amber-400" />
                      {project.system}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div
                  className={`flex flex-col justify-center lg:col-span-5 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <span className="font-mono text-xs text-neutral-400">
                    {project.number} &mdash; {project.system}
                  </span>
                  <h3 className="mt-3 text-3xl font-light tracking-tight text-[#1A1A1A]">
                    {project.client}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {project.overview}
                  </p>

                  <ul className="mt-8 space-y-4 border-t border-[#E5E7EB] pt-6">
                    {project.details.map((detail) => {
                      const Icon = detail.icon;
                      return (
                        <li key={detail.label} className="flex items-center gap-4">
                          <Icon className="h-4 w-4 shrink-0 text-emerald-700" />
                          <div className="flex flex-1 items-baseline justify-between gap-2 text-sm">
                            <span className="text-neutral-500">{detail.label}</span>
                            <span className="font-medium text-[#1A1A1A]">{detail.value}</span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-8">
                    <Link
                      to="/projects"
                      className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-[#1A1A1A] transition hover:text-emerald-700"
                    >
                      Explore Project
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeaturedProjects;