'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { MapPin, Users, Calendar, TrendingUp } from 'lucide-react'

interface DestinationCard {
  id: string
  name: string
  region: string
  bestTime: string
  difficulty: 'Easy' | 'Moderate' | 'Challenging'
  travelers: number
  description: string
  highlights: string[]
  price: string
  image: string
}

const destinations: DestinationCard[] = [
  {
    id: 'hunza',
    name: 'Hunza Valley',
    region: 'Northern Areas',
    bestTime: 'May - September',
    difficulty: 'Easy',
    travelers: 324,
    description: 'Experience the legendary Hunza Valley with its pristine landscapes, ancient culture, and warm hospitality.',
    highlights: ['Baltit Fort', 'Rakaposhi Peak', 'Eagle\&apos;s Nest', 'Local Cuisine'],
    price: '$2,499',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
  },
  {
    id: 'skardu',
    name: 'Skardu Adventure',
    region: 'Gilgit-Baltistan',
    bestTime: 'April - October',
    difficulty: 'Moderate',
    travelers: 287,
    description: 'Trek through breathtaking mountain landscapes and experience world-class adventure activities.',
    highlights: ['Deosai Plains', 'Fairy Meadows', 'K2 Base Camp', 'Shigar Valley'],
    price: '$3,299',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
  },
  {
    id: 'swat',
    name: 'Swat Valley',
    region: 'Khyber Pakhtunkhwa',
    bestTime: 'April - October',
    difficulty: 'Easy',
    travelers: 412,
    description: 'Discover the enchanting Swat Valley with its pristine rivers, lush forests, and Buddhist heritage sites.',
    highlights: ['Mingora City', 'Malam Jabba', 'Buddhist Ruins', 'Ushu Forest'],
    price: '$1,699',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
  },
  {
    id: 'chitral',
    name: 'Chitral Exploration',
    region: 'Khyber Pakhtunkhwa',
    bestTime: 'May - September',
    difficulty: 'Challenging',
    travelers: 156,
    description: 'Venture into the remote Chitral region known for its unique culture, stunning peaks, and pristine nature.',
    highlights: ['Tirich Mir Peak', 'Kalash Valleys', 'Kafir Settlements', 'Alpine Lakes'],
    price: '$3,899',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
  },
  {
    id: 'karakoram',
    name: 'Karakoram Highway',
    region: 'Northern Areas',
    bestTime: 'May - October',
    difficulty: 'Moderate',
    travelers: 243,
    description: 'Journey on the world&apos;s highest paved road through some of the most dramatic landscapes on Earth.',
    highlights: ['K2 Views', 'Shigar Fort', 'Khunjerab Pass', 'Border Crossings'],
    price: '$2,999',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
  },
  {
    id: 'thar',
    name: 'Thar Desert',
    region: 'Sindh',
    bestTime: 'November - March',
    difficulty: 'Easy',
    travelers: 198,
    description: 'Experience the golden dunes, vibrant culture, and ancient traditions of the Thar Desert.',
    highlights: ['Camel Safaris', 'Sindhi Culture', 'Desert Camps', 'Star Gazing'],
    price: '$1,899',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
  },
  {
    id: 'coastal',
    name: 'Coastal Adventures',
    region: 'Balochistan',
    bestTime: 'October - April',
    difficulty: 'Easy',
    travelers: 201,
    description: 'Relax on pristine beaches and explore the vibrant coastal culture of Pakistan&apos;s southern shores.',
    highlights: ['Gwadar Port', 'Pasni Beach', 'Ormara Caves', 'Water Sports'],
    price: '$1,599',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
  },
  {
    id: 'lahore',
    name: 'Lahore Heritage',
    region: 'Punjab',
    bestTime: 'October - April',
    difficulty: 'Easy',
    travelers: 567,
    description: 'Immerse yourself in the rich history, vibrant culture, and delicious cuisine of the City of Gardens.',
    highlights: ['Badshahi Mosque', 'Lahore Fort', 'Data Darbar', 'Food Street'],
    price: '$999',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
  },
]

const difficultyColors = {
  Easy: 'bg-green-500/20 text-green-700 dark:text-green-400',
  Moderate: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400',
  Challenging: 'bg-red-500/20 text-red-700 dark:text-red-400',
}

export function DestinationsHub() {
  const [selectedRegion, setSelectedRegion] = useState('All')
  const regions = ['All', 'Northern Areas', 'Khyber Pakhtunkhwa', 'Sindh', 'Balochistan', 'Punjab', 'Gilgit-Baltistan']

  const filteredDestinations =
    selectedRegion === 'All'
      ? destinations
      : destinations.filter((d) => d.region === selectedRegion)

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
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">
            All Destinations
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl">
            Explore {destinations.length}+ carefully curated destinations across Pakistan and beyond.
          </p>
        </motion.div>

        {/* Region Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-wrap gap-3"
        >
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedRegion === region
                  ? 'bg-accent text-primary shadow-lg'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
            >
              {region}
            </button>
          ))}
        </motion.div>

        {/* Destinations Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredDestinations.map((destination) => (
            <motion.div
              key={destination.id}
              variants={itemVariants}
              whileHover={{ y: -12 }}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-accent transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />

                {/* Difficulty Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${difficultyColors[destination.difficulty]}`}>
                    {destination.difficulty}
                  </span>
                </div>

                {/* Travelers Count */}
                <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-background/90 px-3 py-1 rounded-full text-sm">
                  <Users size={14} className="text-accent" />
                  <span className="font-semibold">{destination.travelers}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="mb-3">
                  <h3 className="text-2xl font-heading font-bold mb-1 group-hover:text-accent transition-colors">
                    {destination.name}
                  </h3>
                  <p className="text-sm text-foreground/60 flex items-center gap-1">
                    <MapPin size={14} />
                    {destination.region}
                  </p>
                </div>

                <p className="text-foreground/70 text-sm mb-4 flex-1">
                  {destination.description}
                </p>

                {/* Highlights */}
                <div className="mb-4 flex flex-wrap gap-2">
                  {destination.highlights.slice(0, 3).map((highlight, idx) => (
                    <span key={idx} className="text-xs px-2 py-1 bg-accent/10 text-accent rounded-full">
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* Meta Info */}
                <div className="border-t border-border pt-4 mb-4 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-foreground/70">
                    <Calendar size={16} className="text-accent" />
                    Best Time: {destination.bestTime}
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-xl font-heading font-bold text-accent">
                    {destination.price}
                  </span>
                  <Link
                    href={`/tours/${destination.id}`}
                    className="px-4 py-2 bg-accent text-primary font-semibold rounded-lg hover:shadow-lg transition-all duration-300 text-sm"
                  >
                    View Tour
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 bg-secondary/10 rounded-2xl p-8"
        >
          {[
            { icon: MapPin, label: 'Destinations', value: '45+' },
            { icon: Users, label: 'Happy Travelers', value: '5,000+' },
            { icon: TrendingUp, label: 'Success Rate', value: '98%' },
          ].map(({ icon: Icon, label, value }, idx) => (
            <div key={idx} className="text-center">
              <Icon size={32} className="text-accent mx-auto mb-3" />
              <p className="text-3xl font-heading font-bold mb-1">{value}</p>
              <p className="text-foreground/70">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
