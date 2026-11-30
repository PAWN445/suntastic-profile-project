import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import whitelogo from "../assets/logo-png-for-videos.png"

const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About Us" },
    { to: "/projects", label: "Projects" },
    { to: "/contact", label: "Contact Us" },
];

function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="absolute top-0 left-0 z-50 w-full">
            <div className="flex items-center justify-between px-4 py-3 md:justify-around md:py-5">
                <Link to="/" onClick={() => setOpen(false)}>
                    <img className="h-16 w-auto md:h-24 lg:h-30" src={whitelogo} alt="Suntastic Solar Corp" />
                </Link>

                <nav className="hidden items-center gap-6 text-base text-white md:flex lg:gap-8 lg:text-lg">
                    {links.map((link) => (
                        <Link key={link.to} to={link.to} className="transition-colors hover:text-green-400">{link.label}</Link>
                    ))}
                </nav>

                <button type="button" className="rounded-lg bg-black/40 p-2 text-white md:hidden"
                    onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
                    {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
                </button>
            </div>

            {open && (
                <nav className="mx-4 flex flex-col rounded-xl bg-black/90 py-2 text-white md:hidden">
                    {links.map((link) => (
                        <Link key={link.to} to={link.to} onClick={() => setOpen(false)}
                            className="px-5 py-3 hover:bg-green-700">{link.label}</Link>
                    ))}
                </nav>
            )}
        </header>
    );
}

export default Navbar;