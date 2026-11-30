import { Link } from 'react-router-dom'
import logo from "../assets/facebook-bg-png.png";
import { FaFacebookF, FaTiktok } from 'react-icons/fa6';

const socials = [
    { label: "Facebook", icon: FaFacebookF, url: "https://www.facebook.com/SuntasticsolarCo" },
    { label: "TikTok", icon: FaTiktok, url: "https://www.tiktok.com/@suntastic16" },

];

function Footer() {
    return (
        <footer className="w-full bg-green-800 px-6 py-10 text-white">
            <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                    <img className="mb-3 h-auto w-full max-w-72" src={logo} alt="Suntastic Solar Corp" />
                    <p>
Suntastic Solar Corporation is a trusted renewable energy company dedicated to delivering high-quality solar energy solutions to residential, commercial, and industrial clients across the Philippines. Founded in 2026, we have grown into a reliable partner for clean and affordable solar power — helping families and businesses reduce costs and contribute to a sustainable future.
                    </p>
                </div>
                <div className="flex flex-col gap-2">
                    <h6 className="mb-2">LINKS</h6>
                    <Link to="/" className="transition-colors hover:text-green-400">Home</Link>
                    <Link to="/about" className="transition-colors hover:text-green-400">About Us</Link>
                    <Link to="/projects" className="transition-colors hover:text-green-400">Our Projects</Link>
                    <Link to="/contact" className="transition-colors hover:text-green-400">Contact Us</Link>
                </div>
                <div className="flex flex-col gap-4">
                    <h6>CONTACT INFORMATION</h6>
                    <address className="not-italic">
                        1053 Zapote Rd, Caloocan City, Philippines, near Wadfow Ammena Construction Supplies Trading
                    </address>
                    <p className="break-all">suntasticsolarcorporation@gmail.com</p>
                </div>
                <div className="flex flex-col gap-4">
                    <h6>CONNECT WITH US!</h6>
                    <div className="flex flex-wrap gap-3">
                        {socials.map((social) => (
                            <a
                                key={social.label}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.label}
                                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:-translate-y-1 hover:bg-white hover:text-green-800"
                            >
                                <social.icon className="h-5 w-5" />
                            </a>
                        ))}
                    </div>
                    <p>Tel No.: (02) 8641 6976<br />Mobile: 0969 018 6025</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;