import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import whitelogo from '../assets/logo-png-for-videos.png';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact Us' },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-white/10 bg-[#141414]/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12 lg:px-20">
        {/* Logo */}
        <Link to="/" onClick={() => setOpen(false)} className="shrink-0">
          <img
            className="h-12 w-auto object-contain transition-all duration-300 md:h-14"
            src={whitelogo}
            alt="Suntastic Solar Corp"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative py-1 text-xs font-medium uppercase tracking-[0.15em] transition-colors ${
                  active ? 'text-white' : 'text-white/70 hover:text-white'
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-emerald-400" />
                )}
              </Link>
            );
          })}

          <Link
            to="/contact"
            className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-xs font-medium uppercase tracking-0.1em text-white backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-[#1A1A1A]"
          >
            Get a Quote
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-sm transition hover:bg-white hover:text-[#1A1A1A] md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <nav className="border-t border-white/10 bg-[#141414]/95 px-6 py-6 backdrop-blur-md md:hidden">
          <div className="flex flex-col divide-y divide-white/10">
            {links.map((link) => {
              const active = pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={`py-4 text-sm uppercase tracking-[0.15em] transition-colors ${
                    active ? 'font-medium text-emerald-400' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#1A1A1A] transition hover:bg-emerald-500 hover:text-white"
          >
            Get a Quote
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Navbar;