'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Heart, Users, Calendar, MapPin, CheckCircle } from 'lucide-react'

interface UmrahPackage {
  id: string
  name: string
  duration: string
  price: string
  highlights: string[]
  description: string
  inclusions: string[]
}

const packages: UmrahPackage[] = [
  {
    id: '1',
    name: 'Spiritual Journey - 10 Days',
    duration: '10 Days / 9 Nights',
    price: '$1,899',
    highlights: ['Tawaf & Umrah', 'Ziyarat Madinah', 'Safa & Marwa', 'Spiritual Guidance'],
    description: 'Experience the spiritual essence of Umrah with expert guidance and comfortable accommodations.',
    inclusions: ['Flights', 'Hotel', 'Meals', 'Transportation', 'Guides', 'Insurance'],
  },
  {
    id: '2',
    name: 'Premium Comfort - 14 Days',
    duration: '14 Days / 13 Nights',
    price: '$2,499',
    highlights: ['5-Star Hotels', 'VIP Services', 'Extended Ziyarat', 'Scholars Lectures'],
    description: 'Premium Umrah experience with luxury accommodations and exclusive services.',
    inclusions: ['5-Star Hotels', 'Premium Flights', 'All Meals', 'VIP Transportation', 'Expert Guides', 'Full Insurance'],
  },
  {
    id: '3',
    name: 'Family Umrah - 12 Days',
    duration: '12 Days / 11 Nights',
    price: '$2,199',
    highlights: ['Family Rooms', 'Kids Activities', 'Extended Stay', 'Family Guides'],
    description: 'Perfect family package with special arrangements for children and extended family members.',
    inclusions: ['Family Accommodations', 'Flights', 'Meals', 'Childcare Support', 'Guides', 'Insurance'],
  },
]

export function UmrahPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative py-20">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-accent/10 to-secondary/10"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full mb-6"
          >
            <Heart size={18} className="text-accent" />
            <span className="text-sm font-semibold text-accent">Spiritual Journey</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-heading font-bold mb-6"
          >
            Umrah Packages
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-foreground/70 max-w-2xl mx-auto"
          >
            Experience the sacred journey of Umrah with our expert-guided packages, featuring comfortable accommodations and spiritual guidance.
          </motion.p>
        </div>
      </section>

      {/* Packages */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {packages.map((pkg) => (
            <motion.div
              key={pkg.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-card rounded-2xl p-8 border border-border hover:border-accent transition-all duration-300 flex flex-col"
            >
              <h3 className="text-2xl font-heading font-bold mb-2">
                {pkg.name}
              </h3>
              <p className="text-accent font-semibold mb-4">{pkg.duration}</p>

              <p className="text-foreground/70 mb-6 flex-1">
                {pkg.description}
              </p>

              {/* Highlights */}
              <div className="mb-6 space-y-2">
                {pkg.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm">
                    <CheckCircle size={16} className="text-accent" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              {/* Inclusions */}
              <div className="mb-8 pb-8 border-b border-border">
                <p className="text-xs font-semibold text-foreground/60 mb-3">INCLUSIONS</p>
                <div className="flex flex-wrap gap-2">
                  {pkg.inclusions.map((inclusion, idx) => (
                    <span key={idx} className="text-xs px-2 py-1 bg-accent/10 text-accent rounded">
                      {inclusion}
                    </span>
                  ))}
                </div>
              </div>

              {/* Price and CTA */}
              <div className="flex items-center justify-between">
                <span className="text-3xl font-heading font-bold text-accent">
                  {pkg.price}
                </span>
                <Link
                  href="/contact"
                  className="px-4 py-2 bg-accent text-primary font-semibold rounded-lg hover:shadow-lg transition-all"
                >
                  Book Now
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-secondary/5 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-heading font-bold mb-12 text-center"
          >
            Why Choose Our Umrah Services
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { icon: Heart, title: 'Spiritual Focus', description: 'Expert guides with deep spiritual knowledge' },
              { icon: Users, title: 'Small Groups', description: 'Intimate groups for personalized attention' },
              { icon: MapPin, title: 'Prime Locations', description: 'Hotels close to Haram for easy access' },
              { icon: Calendar, title: 'Flexible Dates', description: 'Multiple departure dates throughout the year' },
            ].map(({ icon: Icon, title, description }, idx) => (
              <motion.div key={idx} variants={itemVariants} className="bg-card rounded-xl p-6 border border-border text-center">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mx-auto mb-4">
                  <Icon size={24} className="text-accent" />
                </div>
                <h3 className="font-heading font-bold mb-2">{title}</h3>
                <p className="text-sm text-foreground/70">{description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
