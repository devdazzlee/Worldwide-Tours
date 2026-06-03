'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin, Globe, Share2, ExternalLink } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-white py-20 border-t border-accent/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-primary font-bold text-lg">
                ✈️
              </div>
              <span className="text-2xl font-heading font-bold">Worldwide Tours</span>
            </Link>
            <p className="text-sm text-gray-300 leading-relaxed">
              Discover extraordinary travel experiences worldwide. Premium curated journeys for every type of traveler.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Explore</h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Destinations', href: '/destinations' },
                { label: 'All Services', href: '/services' },
                { label: 'Gallery', href: '/gallery' },
                { label: 'Blog', href: '/blog' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-gray-200 hover:text-accent transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Company</h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Contact', href: '/contact' },
                { label: 'Privacy Policy', href: '#' },
                { label: 'Terms of Service', href: '#' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-gray-200 hover:text-accent transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 flex-shrink-0 text-accent" />
                <a href="tel:+923001234567" className="text-gray-200 hover:text-accent transition-colors">
                  +92 300 123 4567
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 flex-shrink-0 text-accent" />
                <a href="mailto:info@worldwiderotours.com" className="text-gray-200 hover:text-accent transition-colors">
                  info@worldwidetours.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-accent" />
                <span className="text-gray-200">
                  Islamabad, Pakistan
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-700 mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-200">
            &copy; {currentYear} Worldwide Tours. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {[
              { Icon: Globe, href: '#' },
              { Icon: ExternalLink, href: '#' },
              { Icon: Share2, href: '#' },
            ].map(({ Icon, href }, index) => (
              <Link
                key={index}
                href={href}
                className="w-10 h-10 rounded-full border border-gray-500 flex items-center justify-center text-gray-200 hover:text-accent hover:border-accent transition-all"
              >
                <Icon size={18} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
