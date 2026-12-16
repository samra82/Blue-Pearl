"use client";

import Link from "next/link";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";

const footerSections = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Explore", href: "/explore" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "NASA Earthdata", href: "https://earthdata.nasa.gov" },
      { label: "Hackathon 2025", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
];

const socialLinks = [
  { icon: FaLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: FaGithub, href: "https://github.com", label: "GitHub" },
  { icon: FaTwitter, href: "https://twitter.com", label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-8 pb-6">
      <div className="container mx-auto px-6">
        {/* Outer grid: 1fr + 3fr on md+, stacked on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-8">
          {/* Column 1: Brand / Description */}
          <div className="mb-6 md:mb-0">
            <h2 className="text-2xl font-bold mb-2">Blue Pearl</h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Dive into the wonders of our planet! Blue Pearl makes learning about Earth
              fun, interactive, and full of surprises. Explore oceans, continents, ecosystems, 
              and more with exciting visuals and activities.
            </p>
          </div>

          {/* Column 2: Links container (nested grid, always horizontal) */}
          <div className="grid grid-cols-3 gap-8">
            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold mb-2">{footerSections[0].title}</h3>
              <ul className="space-y-1 text-xs">
                {footerSections[0].links.map((link, i) => (
                  <li key={i}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-sm font-semibold mb-2">{footerSections[1].title}</h3>
              <ul className="space-y-1 text-xs">
                {footerSections[1].links.map((link, i) => (
                  <li key={i}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Follow Us */}
            <div>
              <h3 className="text-sm font-semibold mb-2">Follow Us</h3>
              <ul className="space-y-2 text-xs">
                {socialLinks.map((social, i) => {
                  const Icon = social.icon;
                  return (
                    <li key={i}>
                      <Link
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
                      >
                        <Icon className="text-lg sm:text-xl md:text-lg" />
                        <span className="text-xs sm:text-sm md:text-sm">{social.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Divider & Bottom */}
        <div className="border-t border-gray-700 mt-8 pt-4">
          <div className="text-center">
            <p className="text-xs text-gray-400">
              Powered by NASA Earthdata | Hackathon Project 2025
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
