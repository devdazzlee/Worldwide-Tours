'use client'

import { motion } from 'framer-motion'
import { Award, Globe, Heart, Users } from 'lucide-react'

interface TeamMember {
  name: string
  role: string
  bio: string
  image: string
}

const teamMembers: TeamMember[] = [
  {
    name: 'Ahmed Hassan',
    role: 'Founder & CEO',
    bio: 'Travel entrepreneur with 15+ years of experience in luxury tourism and destination management.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
  {
    name: 'Fatima Khan',
    role: 'Chief Experience Officer',
    bio: 'Passionate about creating unforgettable travel memories through personalized service and authentic experiences.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
  },
  {
    name: 'Michael Chen',
    role: 'Head of Operations',
    bio: 'Expert in logistics and travel coordination, ensuring seamless experiences across all destinations.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
  },
  {
    name: 'Sarah Ahmed',
    role: 'Sustainability Manager',
    bio: 'Committed to promoting responsible tourism and supporting local communities we serve.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  },
]

const values = [
  {
    icon: Heart,
    title: 'Passion for Travel',
    description: 'We believe travel transforms lives and creates lasting memories.',
  },
  {
    icon: Globe,
    title: 'Global Perspective',
    description: 'Connecting travelers with authentic destinations and local cultures.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Committed to delivering premium experiences with meticulous attention to detail.',
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'Supporting local communities and practicing sustainable tourism.',
  },
]

export function AboutPage() {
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
      <section className="relative min-h-96 flex items-center justify-center py-20">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-accent/10 to-secondary/10 rounded-2xl"
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-heading font-bold mb-6"
          >
            Crafting Extraordinary Journeys
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl text-foreground/70 max-w-2xl mx-auto"
          >
            Since our founding, Wanderlust Travels has been dedicated to creating premium travel experiences that transform lives and deepen connections with the world.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-heading font-bold">Our Story</h2>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Founded in 2012, Wanderlust Travels began with a simple vision: to provide the most authentic, premium travel experiences in Pakistan and beyond. What started as a small family business has grown into a trusted name in luxury tourism, serving thousands of satisfied travelers from around the world.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              We&apos;re not just travel agents; we&apos;re storytellers, experience curators, and destination advocates. Every journey we design is crafted with meticulous attention to detail, ensuring our guests experience the very best each destination has to offer.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Today, we proudly operate across 8 regions of Pakistan and 15+ international destinations, with a dedicated team of travel experts committed to making your dreams a reality.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden h-96 md:h-full">
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop"
                alt="Our story"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-secondary/5 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-heading font-bold mb-12 text-center"
          >
            Our Values
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {values.map((value, idx) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="bg-card rounded-xl p-8 border border-border"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-4">
                    <Icon size={24} className="text-accent" />
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-3">{value.title}</h3>
                  <p className="text-foreground/70">{value.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-heading font-bold mb-12 text-center"
        >
          Meet Our Leadership
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {teamMembers.map((member, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-card rounded-xl overflow-hidden border border-border group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-heading font-bold">{member.name}</h3>
                <p className="text-accent font-semibold text-sm mb-3">{member.role}</p>
                <p className="text-foreground/70 text-sm">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center"
          >
            {[
              { value: '5,000+', label: 'Happy Travelers' },
              { value: '45+', label: 'Destinations' },
              { value: '12+', label: 'Years Experience' },
              { value: '98%', label: 'Satisfaction Rate' },
            ].map((stat, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <p className="text-4xl font-heading font-bold text-accent mb-2">
                  {stat.value}
                </p>
                <p className="text-primary-foreground/80">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
