'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, MapPin, Calendar } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative w-full py-32 md:py-40 lg:py-48 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/images/hero-background.png)',
          backgroundAttachment: 'fixed',
        }}
      />
      <div className="absolute inset-0 bg-black/50" />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/60 to-secondary/20" />
      
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl"
        animate={{
          y: [0, 30, 0],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      
      <motion.div
        className="absolute bottom-10 left-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"
        animate={{
          y: [0, -30, 0],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center h-full flex flex-col justify-center min-h-[600px] md:min-h-[700px]">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full mb-6"
        >
          <span className="w-2 h-2 bg-accent rounded-full" />
          <span className="text-sm font-semibold text-accent">Luxury Travel Experiences</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl font-heading font-bold mb-6 text-balance"
        >
          Discover Extraordinary Journeys
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-foreground/70 mb-8 max-w-2xl mx-auto text-balance"
        >
          Curated travel experiences across Pakistan&apos;s breathtaking landscapes and worldwide destinations, designed for the discerning traveler.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <Link
            href="/destinations"
            className="group px-8 py-4 bg-accent text-primary font-semibold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            Explore Destinations
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="px-8 py-4 border-2 border-accent text-accent font-semibold rounded-full hover:bg-accent/10 transition-all duration-300">
            Watch Our Story
          </button>
        </motion.div>

        {/* Search Box */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-card/50 backdrop-blur-md border border-border rounded-2xl p-6 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Destination Input */}
              <div className="relative">
                <label className="block text-xs font-semibold text-foreground/60 mb-2 uppercase tracking-wide">
                  Destination
                </label>
                <div className="flex items-center gap-3 px-4 py-3 bg-background rounded-lg border border-border focus-within:border-accent transition-colors">
                  <MapPin size={18} className="text-accent" />
                  <input
                    type="text"
                    placeholder="Where to?"
                    className="flex-1 bg-transparent outline-none text-foreground placeholder:text-foreground/40"
                  />
                </div>
              </div>

              {/* Date Input */}
              <div className="relative">
                <label className="block text-xs font-semibold text-foreground/60 mb-2 uppercase tracking-wide">
                  When
                </label>
                <div className="flex items-center gap-3 px-4 py-3 bg-background rounded-lg border border-border focus-within:border-accent transition-colors">
                  <Calendar size={18} className="text-accent" />
                  <input
                    type="text"
                    placeholder="Select dates"
                    className="flex-1 bg-transparent outline-none text-foreground placeholder:text-foreground/40"
                  />
                </div>
              </div>

              {/* Search Button */}
              <div className="flex items-end">
                <button className="w-full px-6 py-3 bg-accent text-primary font-semibold rounded-lg hover:shadow-lg transition-all duration-300">
                  Search
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-foreground/60"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
              ✓
            </div>
            <span>5000+ Happy Travelers</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
              ✓
            </div>
            <span>Licensed & Certified</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
              ✓
            </div>
            <span>24/7 Support</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
