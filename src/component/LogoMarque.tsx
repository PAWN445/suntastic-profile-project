// Palitan ang mga ito ng totoong logo files mo sa src/assets/logos/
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
    { src: logo1, alt: "Brand 1" },
    { src: logo2, alt: "Brand 2" },
    { src: logo3, alt: "Brand 3" },
    { src: logo4, alt: "Brand 4" },
    { src: logo5, alt: "Brand 5" },
    { src: logo6, alt: "Brand 6" },
    { src: logo7, alt: "Brand 7" },
    { src: logo8, alt: "Brand 8" },
    { src: logo9, alt: "Brand 9" },
    { src: logo10, alt: "Brand 10" },
    { src: logo11, alt: "Brand 11" },
    { src: logo12, alt: "Brand 12" },
    { src: logo13, alt: "Brand 13" },
    { src: logo14, alt: "Brand 14" },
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
                .logo-track { animation: logo-scroll 25s linear infinite; }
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
                            <img
                                key={logo.alt}
                                src={logo.src}
                                alt={logo.alt}
                                className="mx-8 h-12 w-auto shrink-0 object-contain md:h-16"
                            />
                        ))}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default LogoMarquee;