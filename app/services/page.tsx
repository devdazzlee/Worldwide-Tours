'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

const services = [
  {
    title: 'Luxury Tours',
    icon: '✨',
    description: 'Experience the pinnacle of travel sophistication with exclusive 5-star accommodations, personalized concierge service, and VIP access to the world\'s most coveted destinations.',
    href: '/services/luxury-tours',
    color: 'from-accent/20 to-accent/5',
  },
  {
    title: 'Cultural Expeditions',
    icon: '🏛️',
    description: 'Discover authentic cultures through expert-guided journeys to UNESCO World Heritage sites, local communities, and ancient civilizations with deep historical insights.',
    href: '/services/cultural-expeditions',
    color: 'from-blue-500/20 to-blue-500/5',
  },
  {
    title: 'Adventure Tours',
    icon: '🏔️',
    description: 'Unleash your spirit with thrilling adventures including rock climbing, whitewater rafting, skydiving, and wilderness expeditions across the world\'s most dramatic landscapes.',
    href: '/services/adventure-tours',
    color: 'from-orange-500/20 to-orange-500/5',
  },
  {
    title: 'Beach & Resorts',
    icon: '🏖️',
    description: 'Escape to paradise with luxurious beachfront resorts, water sports, world-class spa services, and sunset experiences at the world\'s most beautiful tropical destinations.',
    href: '/services/beach-resorts',
    color: 'from-cyan-500/20 to-cyan-500/5',
  },
  {
    title: 'Mountain Trekking',
    icon: '⛰️',
    description: 'Journey through high mountain ranges with expert guides, comfortable base camps, and diverse routes designed for all fitness levels with spectacular alpine scenery.',
    href: '/services/mountain-trekking',
    color: 'from-slate-400/20 to-slate-400/5',
  },
  {
    title: 'Business Travel',
    icon: '💼',
    description: 'Streamlined executive travel solutions including premium flights, corporate accommodations, personalized logistics, and 24/7 global support for business professionals.',
    href: '/services/business-travel',
    color: 'from-green-500/20 to-green-500/5',
  },
  {
    title: 'Corporate Groups',
    icon: '👥',
    description: 'Transform your team with expertly designed corporate retreats, incentive trips, and team-building experiences that strengthen bonds and boost organizational culture.',
    href: '/services/corporate-groups',
    color: 'from-purple-500/20 to-purple-500/5',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export default function ServicesPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="min-h-screen flex items-center justify-center pt-20 pb-20 px-4 relative overflow-hidden"
      >
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div variants={itemVariants} className="text-7xl mb-8">
            🌍
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl font-heading font-bold mb-6 text-balance">
            Our Travel Services
          </motion.h1>

          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty">
            Discover our comprehensive range of curated travel experiences designed for every type of traveler
          </motion.p>

          <motion.p variants={itemVariants} className="text-lg text-foreground/80 max-w-2xl mx-auto mb-12 leading-relaxed">
            From luxury escapes to adventure expeditions, cultural journeys to business travel solutions, Worldwide Tours offers expertly crafted experiences across every travel style and budget.
          </motion.p>
        </motion.div>
      </motion.section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Link href={service.href}>
                  <Card className={`p-8 h-full hover:shadow-xl transition-all duration-300 border-border/50 bg-gradient-to-br ${service.color} cursor-pointer transform hover:-translate-y-2`}>
                    <div className="text-6xl mb-6">{service.icon}</div>
                    <h3 className="text-2xl font-heading font-bold mb-4">{service.title}</h3>
                    <p className="text-foreground/70 mb-6 leading-relaxed">{service.description}</p>
                    <Button className="w-full bg-accent text-primary hover:bg-accent/90">
                      Explore Service
                    </Button>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-heading font-bold text-center mb-12"
          >
            Why Choose Worldwide Tours
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { icon: '🏅', title: 'Expert Guides', desc: 'Certified professionals with years of experience' },
              { icon: '🔒', title: 'Safety First', desc: 'Comprehensive insurance and emergency support' },
              { icon: '💰', title: 'Best Value', desc: 'Competitive prices with premium quality' },
              { icon: '24/7', title: '24/7 Support', desc: 'Round-the-clock assistance anywhere in the world' },
            ].map((item, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="p-6 text-center border-border/50">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-foreground/70 text-sm">{item.desc}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-accent/20 to-secondary/20 rounded-2xl p-12 text-center border border-accent/30"
          >
            <h2 className="text-4xl font-heading font-bold mb-6">Ready to Explore the World?</h2>
            <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto">
              Choose your adventure from our extensive range of travel services and discover incredible destinations with expert guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent text-primary hover:bg-accent/90">
                Start Planning Your Trip
              </Button>
              <Button size="lg" variant="outline">
                <Link href="/contact">Contact Our Experts</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
