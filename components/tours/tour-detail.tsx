'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { MapPin, Users, Calendar, Star, CheckCircle, ArrowRight } from 'lucide-react'

interface TourDetailProps {
  tourId: string
}

const tourData: Record<string, any> = {
  hunza: {
    name: 'Hunza Valley Paradise',
    region: 'Northern Areas',
    rating: 4.9,
    reviews: 324,
    duration: '10 Days',
    price: '$2,499',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop',
    description: 'Experience the legendary Hunza Valley with its pristine landscapes, ancient culture, and warm hospitality.',
    fullDescription: 'The Hunza Valley is renowned as one of the most beautiful and culturally rich destinations in Pakistan. Our expertly guided tour takes you through the valley\'s most picturesque locations, including ancient forts, terraced farms, and stunning viewpoints of snow-capped peaks.',
    itinerary: [
      { day: 1, title: 'Arrival in Islamabad', description: 'Settle into your hotel and prepare for adventure' },
      { day: 2, title: 'Drive to Hunza', description: 'Beautiful drive through the Karakoram Highway' },
      { day: 3, title: 'Baltit Fort & Old Fort', description: 'Explore ancient forts and learn history' },
      { day: 4, title: 'Attabad Lake', description: 'Visit the stunning turquoise lake' },
      { day: 5, title: 'Local villages tour', description: 'Experience authentic Hunza culture' },
      { day: 6, title: 'Rakaposhi trek', description: 'Day trek with spectacular views' },
      { day: 7, title: 'Markets & bazaars', description: 'Shopping and local artisan crafts' },
      { day: 8, title: 'Khunjerab Pass', description: 'Visit the highest paved border' },
      { day: 9, title: 'Return to Islamabad', description: 'Drive back with memorable experiences' },
      { day: 10, title: 'Departure', description: 'End of your Hunza adventure' },
    ],
    inclusions: [
      'All accommodations in 4-5 star hotels',
      'Breakfast and dinner daily',
      'Professional English-speaking guides',
      'All entrance fees and permits',
      'Airport transfers',
      'Travel insurance',
      'Medical support 24/7',
    ],
    highlights: [
      'Baltit Fort - Historic landmark with panoramic views',
      'Attabad Lake - Stunning turquoise alpine lake',
      'Rakaposhi Peak - Third highest peak views',
      'Hunza culture - Local villages and traditions',
      'Adventure activities - Hiking and trekking',
      'Photography - Spectacular landscape opportunities',
    ],
  },
  default: {
    name: 'Premium Tour Experience',
    region: 'Multiple Destinations',
    rating: 4.8,
    reviews: 250,
    duration: '10-14 Days',
    price: '$From $2,499',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop',
    description: 'A carefully curated travel experience designed for the discerning traveler.',
    fullDescription: 'Our premium tours offer a unique blend of adventure, culture, and comfort. Each experience is meticulously planned to ensure you get the best of your destination while maintaining the highest standards of service.',
    itinerary: Array.from({ length: 10 }, (_, i) => ({
      day: i + 1,
      title: `Day ${i + 1} Activities`,
      description: 'Curated experiences at each destination',
    })),
    inclusions: [
      'All accommodations',
      'Meals',
      'Guides',
      'Entrance fees',
      'Transfers',
      'Insurance',
      'Support',
    ],
    highlights: [
      'Expert guides',
      'Premium accommodations',
      'Authentic experiences',
      'Small group sizes',
      'Flexible itineraries',
      'Safety & comfort',
    ],
  },
}

export function TourDetail({ tourId }: TourDetailProps) {
  const tour = tourData[tourId] || tourData.default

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
      {/* Hero Image */}
      <section className="relative h-96 md:h-[500px] overflow-hidden rounded-2xl">
        <img
          src={tour.image}
          alt={tour.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />

        <div className="absolute inset-0 flex items-end p-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={i < Math.floor(tour.rating) ? 'fill-accent text-accent' : 'text-muted'}
                  />
                ))}
              </div>
              <span className="text-accent font-semibold">{tour.rating}</span>
              <span className="text-foreground/70">({tour.reviews} reviews)</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              {tour.name}
            </h1>
            <div className="flex flex-wrap gap-4 text-foreground/80">
              <span className="flex items-center gap-2">
                <MapPin size={18} /> {tour.region}
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={18} /> {tour.duration}
              </span>
              <span className="flex items-center gap-2">
                <Users size={18} /> Limited group
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-heading font-bold mb-4">Overview</h2>
              <p className="text-lg text-foreground/70 leading-relaxed mb-4">
                {tour.fullDescription}
              </p>
            </motion.div>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-heading font-bold mb-6">Tour Highlights</h2>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {tour.highlights.map((highlight: string, idx: number) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="flex items-start gap-3 p-4 bg-secondary/5 rounded-lg border border-border"
                  >
                    <CheckCircle size={20} className="text-accent flex-shrink-0 mt-1" />
                    <span>{highlight}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Itinerary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-heading font-bold mb-6">Day-by-Day Itinerary</h2>
              <div className="space-y-4">
                {tour.itinerary.map((item: any, idx: number) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    viewport={{ once: true }}
                    className="flex gap-6 p-6 bg-card rounded-lg border border-border hover:border-accent transition-colors"
                  >
                    <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-accent font-heading font-bold text-lg">
                        Day {item.day}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading font-bold text-lg mb-1">
                        {item.title}
                      </h3>
                      <p className="text-foreground/70">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Inclusions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-heading font-bold mb-6">What&apos;s Included</h2>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {tour.inclusions.map((inclusion: string, idx: number) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle size={20} className="text-accent flex-shrink-0" />
                    <span>{inclusion}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="sticky top-32 h-fit"
          >
            <div className="bg-card rounded-xl p-8 border border-border">
              <div className="mb-8">
                <p className="text-foreground/60 text-sm mb-2">Starting from</p>
                <p className="text-4xl font-heading font-bold text-accent mb-1">
                  {tour.price}
                </p>
                <p className="text-foreground/60 text-sm">per person</p>
              </div>

              <button className="w-full px-6 py-4 bg-accent text-primary font-semibold rounded-lg hover:shadow-lg transition-all mb-3">
                Book Now
              </button>

              <Link
                href="/contact"
                className="block w-full px-6 py-4 border-2 border-accent text-accent font-semibold rounded-lg hover:bg-accent/10 transition-all text-center"
              >
                Customize Tour
              </Link>

              <div className="mt-8 pt-8 border-t border-border space-y-4">
                <div>
                  <p className="text-sm font-semibold text-foreground/60 mb-2">Tour Features</p>
                  <div className="space-y-2 text-sm">
                    <p className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-accent" />
                      Expert guides included
                    </p>
                    <p className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-accent" />
                      Travel insurance included
                    </p>
                    <p className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-accent" />
                      Small group sizes
                    </p>
                    <p className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-accent" />
                      Flexible booking policy
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-secondary py-16">
        <div className="max-w-4xl mx-auto px-4 text-center text-primary-foreground">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-heading font-bold mb-4"
          >
            Ready for Your Adventure?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg mb-8 opacity-90"
          >
            Contact our travel experts to book your tour or customize your experience.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="group px-8 py-4 bg-accent text-primary font-semibold rounded-full hover:shadow-2xl transition-all flex items-center justify-center gap-2"
            >
              Contact Us
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/destinations"
              className="px-8 py-4 border-2 border-primary-foreground text-primary-foreground font-semibold rounded-full hover:bg-primary-foreground/10 transition-all"
            >
              View Other Tours
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
