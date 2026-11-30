import { Link } from 'react-router-dom';
import { footerContent, siteConfig } from '../../data/content';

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
              className="inline-flex items-center gap-2.5 rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              aria-label={`${siteConfig.name} home`}
            >
              <svg
                width="34"
                height="34"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                {/* Trapezoid pot outline */}
                <path
                  d="M20.5 24.5H12.5L16.5 41.5H31.5L35.5 24.5H27.5"
                  stroke="#FFFFFF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Stem emerging from inside the pot */}
                <path
                  d="M24 29V17.5"
                  stroke="#FFFFFF"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                {/* Twin leaves */}
                <path
                  d="M23.5 18C17 18 12.5 14 12 7.5C18.5 8 22.5 12 23.5 18Z"
                  fill="#FFFFFF"
                />
                <path
                  d="M24.5 18C31 18 35.5 14 36 7.5C29.5 8 25.5 12 24.5 18Z"
                  fill="#FFFFFF"
                />
              </svg>
              <span className="font-heading text-xl font-bold tracking-tight text-white">
                {siteConfig.name}
              </span>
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
