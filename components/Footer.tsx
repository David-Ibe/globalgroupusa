import Link from 'next/link'

const footerLinks = {
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Case Studies', href: '/case-studies' },
    { name: 'Contact', href: '/contact' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-blue-primary-950 text-white">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <svg
                viewBox="0 0 80 80"
                className="h-10 w-10"
                aria-label="Global Group USA Logo"
              >
                <defs>
                  <linearGradient id="footerLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1e3a8a" />
                    <stop offset="100%" stopColor="#172554" />
                  </linearGradient>
                </defs>
                <rect
                  width="80"
                  height="80"
                  rx="12"
                  fill="url(#footerLogoGradient)"
                />
                <text
                  x="40"
                  y="52"
                  fontFamily="serif"
                  fontSize="32"
                  fontWeight="bold"
                  fill="#d97706"
                  textAnchor="middle"
                  letterSpacing="2"
                >
                  GG
                </text>
              </svg>
              <div>
                <div className="text-lg font-serif font-bold">Global Group USA</div>
                <div className="text-sm text-gray-400">
                  Management & Financial Engineering
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 max-w-md">
              Empowering organizations worldwide with expert management consulting and
              financial engineering solutions. Transforming challenges into opportunities
              for sustainable growth.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold-accent-500 font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-gold-accent-500 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-gold-accent-500 font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:info@globalgroupusa.com"
                  className="text-gray-400 hover:text-gold-accent-500 transition-colors"
                >
                  info@globalgroupusa.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+18034815935"
                  className="text-gray-400 hover:text-gold-accent-500 transition-colors"
                >
                  +1 (803) 481-5935
                </a>
              </li>
              <li className="text-gray-400">
                595 Rainbow Drive<br />
                Sumter, South Carolina<br />
                USA
              </li>
            </ul>
            <div className="mt-6 flex space-x-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gold-accent-500 transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Global Group USA. All rights reserved.
            </p>
            <div className="flex space-x-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-gold-accent-500 transition-colors text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

