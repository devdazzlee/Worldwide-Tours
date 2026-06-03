'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const services = [
    { label: 'Luxury Tours', href: '/services/luxury-tours', icon: '✨' },
    { label: 'Cultural Expeditions', href: '/services/cultural-expeditions', icon: '🏛️' },
    { label: 'Adventure Tours', href: '/services/adventure-tours', icon: '🏔️' },
    { label: 'Beach & Resorts', href: '/services/beach-resorts', icon: '🏖️' },
    { label: 'Mountain Trekking', href: '/services/mountain-trekking', icon: '⛰️' },
    { label: 'Business Travel', href: '/services/business-travel', icon: '💼' },
    { label: 'Corporate Groups', href: '/services/corporate-groups', icon: '👥' },
  ]

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Destinations', href: '/destinations' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Blog', href: '/blog' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-background/80 backdrop-blur-md border-b border-border'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-primary font-bold text-lg">
                ✈️
              </div>
              <span className="hidden sm:block text-xl font-heading font-bold text-primary group-hover:text-accent transition-colors">
                Worldwide Tours
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 text-sm font-medium text-foreground hover:text-accent transition-colors relative group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
              
              {/* Services Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="px-3 py-2 text-sm font-medium text-foreground hover:text-accent transition-colors flex items-center gap-1 relative group">
                  Services
                  <ChevronDown size={16} className="transition-transform group-data-[state=open]:rotate-180" />
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-card border border-border">
                  {services.map((service) => (
                    <DropdownMenuItem key={service.href} asChild>
                      <Link href={service.href} className="flex items-center gap-2 cursor-pointer">
                        <span className="text-lg">{service.icon}</span>
                        <span>{service.label}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </nav>

            {/* CTA Button */}
            <button className="hidden sm:block px-6 py-2 bg-accent text-primary font-semibold rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300">
              Book Now
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-foreground hover:text-accent transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-20 bg-background z-40 lg:hidden"
          >
            <nav className="flex flex-col gap-1 p-4">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    href={item.href}
                    className="block px-4 py-3 text-foreground hover:text-accent hover:bg-muted rounded-lg transition-all"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              
              {/* Mobile Services Section */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navItems.length * 0.05 }}
                className="mt-4 pt-4 border-t border-border"
              >
                <p className="px-4 py-2 text-sm font-semibold text-accent">Services</p>
                {services.map((service, index) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="block px-4 py-3 text-foreground hover:text-accent hover:bg-muted rounded-lg transition-all flex items-center gap-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>{service.icon}</span>
                    <span>{service.label}</span>
                  </Link>
                ))}
              </motion.div>
              
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4 w-full px-6 py-3 bg-accent text-primary font-semibold rounded-full hover:shadow-lg transition-all"
              >
                Book Now
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
