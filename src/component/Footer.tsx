import { Link } from 'react-router-dom';
import { FaFacebookF, FaTiktok } from 'react-icons/fa6';
import logo from '../assets/facebook-bg-png.png';

const socials = [
  { label: 'Facebook', icon: FaFacebookF, url: 'https://www.facebook.com/SuntasticsolarCo' },
  { label: 'TikTok', icon: FaTiktok, url: 'https://www.tiktok.com/@suntastic16' },
];

const links = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Projects', to: '/projects' },
  { label: 'Contact Us', to: '/contact' },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#141414] px-6 pb-10 pt-20 text-white md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <img
              className="mb-5 h-auto w-full max-w-52 object-contain"
              src={logo}
              alt="Suntastic Solar Corp"
            />
            <p className="max-w-sm text-sm leading-relaxed text-neutral-400">
              Suntastic Solar Corporation is a trusted renewable energy company dedicated to
              delivering high-quality solar energy solutions to residential, commercial, and
              industrial clients across the Philippines. Founded in 2026, we help families and
              businesses reduce costs and contribute to a sustainable future.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h6 className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
              Navigation
            </h6>
            <nav className="mt-5 flex flex-col gap-3">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm text-neutral-300 transition hover:text-emerald-400"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h6 className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
              Contact Information
            </h6>
            <address className="mt-5 space-y-3 text-sm not-italic leading-relaxed text-neutral-300">
              <p>
                1053 Zapote Rd, Caloocan City, Philippines, near Wadfow Ammena Construction
                Supplies Trading
              </p>
              <a
                href="mailto:suntasticsolarcorporation@gmail.com"
                className="block break-all text-neutral-400 transition hover:text-white"
              >
                suntasticsolarcorporation@gmail.com
              </a>
            </address>
          </div>

          {/* Socials & Numbers */}
          <div className="lg:col-span-2">
            <h6 className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
              Connect
            </h6>
            <div className="mt-5 flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-neutral-300 transition hover:border-emerald-400 hover:bg-emerald-400 hover:text-[#141414]"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="mt-6 space-y-1 text-sm text-neutral-400">
              <p>
                Tel:{' '}
                <a href="tel:+63286416976" className="text-neutral-300 hover:text-white">
                  (02) 8641 6976
                </a>
              </p>
              <p>
                Mobile:{' '}
                <a href="tel:+639690186025" className="text-neutral-300 hover:text-white">
                  0969 018 6025
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-neutral-500 sm:flex-row">
          <p>&copy; {year} Suntastic Solar Corporation. All rights reserved.</p>
          <p className="uppercase tracking-[0.15em]">Solar to Every Filipino</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;