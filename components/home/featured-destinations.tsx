'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Star } from 'lucide-react'

interface Destination {
  id: string
  name: string
  category: string
  rating: number
  reviews: number
  description: string
  price: string
  image: string
}

const destinations: Destination[] = [
  {
    id: 'hunza',
    name: 'Mountain Paradise',
    category: 'Mountain Adventure',
    rating: 4.9,
    reviews: 324,
    description: 'Pristine valleys with snow-capped peaks and breathtaking vistas',
    price: 'From $2,499',
    image: '/images/adventure-trek.png',
  },
  {
    id: 'northern-lights',
    name: 'Luxury Beach Resort',
    category: 'Beach Escape',
    rating: 4.8,
    reviews: 287,
    description: 'Escape to tropical paradise with world-class resort amenities',
    price: 'From $3,299',
    image: '/images/luxury-resort.png',
  },
  {
    id: 'desert-prince',
    name: 'Cultural Heritage',
    category: 'Cultural Tour',
    rating: 4.7,
    reviews: 156,
    description: 'Immerse yourself in ancient traditions and heritage sites',
    price: 'From $1,899',
    image: '/images/cultural-tour.png',
  },
  {
    id: 'coastal-paradise',
    name: 'Coastal Paradise',
    category: 'Beach Getaway',
    rating: 4.6,
    reviews: 198,
    description: 'Pristine beaches, water sports, and seafood delights',
    price: 'From $1,599',
    image: '/images/beach-destination.png',
  },
  {
    id: 'temple-heritage',
    name: 'Temples Heritage Tour',
    category: 'Historical',
    rating: 4.8,
    reviews: 201,
    description: 'Ancient temples and cultural landmarks of the north',
    price: 'From $2,199',
    image: '/images/cultural-tour.png',
  },
  {
    id: 'city-bazaar',
    name: 'Desert Safari',
    category: 'Adventure',
    rating: 4.5,
    reviews: 142,
    description: 'Experience thrilling desert adventures under starlit skies',
    price: 'From $1,299',
    image: '/images/desert-safari.png',
  },
]

export function FeaturedDestinations() {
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
    <section className="w-full py-24 md:py-32 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Featured Destinations
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl">
            Handpicked experiences curated for the modern traveler seeking authentic adventures.
          </p>
        </motion.div>

        {/* Destinations Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {destinations.map((destination) => (
            <motion.div
              key={destination.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative rounded-xl overflow-hidden bg-card border border-border hover:border-accent transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-accent/90 text-primary text-xs font-semibold rounded-full">
                    {destination.category}
                  </span>
                </div>

                {/* Rating Badge */}
                <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-background/90 px-3 py-1 rounded-full">
                  <Star size={16} className="text-accent fill-accent" />
                  <span className="text-sm font-semibold">{destination.rating}</span>
                  <span className="text-xs text-foreground/60">({destination.reviews})</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold mb-2 group-hover:text-accent transition-colors">
                  {destination.name}
                </h3>
                <p className="text-foreground/70 text-sm mb-4 line-clamp-2">
                  {destination.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="font-semibold text-accent">{destination.price}</span>
                  <Link
                    href={`/tours/${destination.id}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-accent transition-colors group/link"
                  >
                    View Tour
                    <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-accent text-accent font-semibold rounded-full hover:bg-accent hover:text-primary transition-all duration-300 group"
          >
            Explore All Destinations
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
