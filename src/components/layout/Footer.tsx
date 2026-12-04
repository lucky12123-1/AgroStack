import { Link } from 'react-router-dom';
import { footerContent, siteConfig } from '../../data/content';
import logo from '../../assets/logo.png';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white/80">
      <div className="mx-auto max-w-content px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Top / Brand block */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              aria-label={`${siteConfig.name} home`}
            >
              <img
                src={logo}
                alt=""
                className="h-[34px] w-auto shrink-0 brightness-0 invert"
              />
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/75">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Middle / Link columns */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:col-span-7 md:justify-items-end">
            {footerContent.columns.map((column) => (
              <div key={column.title}>
                <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <Link
                        to={link.href}
                        className="rounded text-sm text-white/60 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-8 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>{siteConfig.email}</span>
            <span>{siteConfig.socialLinks}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
