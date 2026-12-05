import logo1 from "../assets/canadian.png";
import logo2 from "../assets/cnc.png";
import logo3 from "../assets/cst-energy.png";
import logo4 from "../assets/deye.png";
import logo5 from "../assets/dyness.png";
import logo6 from "../assets/feeo.png";
import logo7 from "../assets/lvtopsun.png";
import logo8 from "../assets/mpower.png";
import logo9 from "../assets/seraphim.png";
import logo10 from "../assets/solis.png";
import logo11 from "../assets/srne.png";
import logo12 from "../assets/suness.png";
import logo13 from "../assets/suntree.png";
import logo14 from "../assets/yienergy.png";

const logos = [
    { src: logo1, alt: "Canadian Solar" },
    { src: logo2, alt: "CNC Electric" },
    { src: logo3, alt: "CST Energy" },
    { src: logo4, alt: "Deye" },
    { src: logo5, alt: "Dyness" },
    { src: logo6, alt: "FEEO" },
    { src: logo7, alt: "LVTopsun" },
    { src: logo8, alt: "MPower" },
    { src: logo9, alt: "Seraphim" },
    { src: logo10, alt: "Solis" },
    { src: logo11, alt: "SRNE" },
    { src: logo12, alt: "Suness" },
    { src: logo13, alt: "Suntree" },
    { src: logo14, alt: "Yinergy" },
];

type Props = {
    title?: string;
};

function LogoMarquee({ title = "Our Trusted Brands" }: Props) {
    return (
        <section className="w-full bg-white py-8">
            <style>{`
                @keyframes logo-scroll {
                    from { transform: translateX(0); }
                    to { transform: translateX(-100%); }
                }
                .logo-track { animation: logo-scroll 35s linear infinite; }
                .logo-marquee:hover .logo-track { animation-play-state: paused; }
                @media (prefers-reduced-motion: reduce) {
                    .logo-track { animation: none; }
                }
            `}</style>

            <h2 className="mb-6 px-4 text-center text-2xl font-black">{title}</h2>

            <div className="logo-marquee flex w-full overflow-hidden">
                {/* Dalawang magkaparehong set para tuloy-tuloy ang ikot */}
                {[0, 1].map((copy) => (
                    <div
                        key={copy}
                        aria-hidden={copy === 1}
                        className="logo-track flex min-w-full shrink-0 items-center justify-around"
                    >
                        {logos.map((logo) => (
                            // Pare-parehong kahon para sa bawat logo
                            <div
                                key={logo.alt}
                                className="mx-6 flex h-14 w-32 shrink-0 items-center justify-center md:h-16 md:w-44"
                            >
                                <img
                                    src={logo.src}
                                    alt={logo.alt}
                                    className="h-full w-full object-contain"
                                />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default LogoMarquee;