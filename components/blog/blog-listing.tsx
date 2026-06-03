'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, User, ArrowRight } from 'lucide-react'

interface BlogPost {
  id: string
  title: string
  excerpt: string
  author: string
  date: string
  category: string
  readTime: string
  image: string
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Hidden Gems of Hunza Valley',
    excerpt: 'Discover the lesser-known attractions and local experiences that make Hunza Valley a paradise for adventure seekers.',
    author: 'Sarah Ahmed',
    date: 'March 15, 2024',
    category: 'Destination Guide',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop',
  },
  {
    id: '2',
    title: 'The Ultimate Guide to Trekking in Skardu',
    excerpt: 'Everything you need to know about planning your perfect Skardu trekking adventure, from gear to guides.',
    author: 'Michael Chen',
    date: 'March 10, 2024',
    category: 'Travel Tips',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop',
  },
  {
    id: '3',
    title: 'Sustainable Tourism in Pakistan',
    excerpt: 'How responsible travel practices are helping preserve our natural and cultural heritage for future generations.',
    author: 'Fatima Khan',
    date: 'March 5, 2024',
    category: 'Sustainability',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop',
  },
  {
    id: '4',
    title: 'Best Times to Visit Pakistan',
    excerpt: 'A seasonal breakdown of Pakistan&apos;s diverse climates and when to visit each region for the best experience.',
    author: 'Ahmed Hassan',
    date: 'February 28, 2024',
    category: 'Planning',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop',
  },
  {
    id: '5',
    title: 'Local Cuisine Adventures',
    excerpt: 'A foodie&apos;s guide to authentic Pakistani dishes and where to taste them at their best.',
    author: 'Sarah Ahmed',
    date: 'February 20, 2024',
    category: 'Culture',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop',
  },
  {
    id: '6',
    title: 'Photography Tips for Travel',
    excerpt: 'Capture stunning travel memories with our professional photography tips and techniques.',
    author: 'Michael Chen',
    date: 'February 15, 2024',
    category: 'Travel Tips',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop',
  },
]

export function BlogListing() {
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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">
            Travel Stories & Guides
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl">
            Insights, tips, and stories from our travels around Pakistan and the world.
          </p>
        </motion.div>

        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="mb-16 grid grid-cols-1 lg:grid-cols-2 gap-8 bg-card rounded-2xl overflow-hidden border border-border"
        >
          <div className="relative h-96 lg:h-auto overflow-hidden">
            <img
              src={blogPosts[0].image}
              alt={blogPosts[0].title}
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
            />
          </div>
          <div className="p-8 flex flex-col justify-center">
            <div className="inline-flex w-fit mb-4">
              <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-semibold">
                {blogPosts[0].category}
              </span>
            </div>
            <h2 className="text-3xl font-heading font-bold mb-4">
              {blogPosts[0].title}
            </h2>
            <p className="text-lg text-foreground/70 mb-6">
              {blogPosts[0].excerpt}
            </p>
            <div className="flex items-center gap-4 text-sm text-foreground/60 mb-6">
              <div className="flex items-center gap-1">
                <User size={16} />
                {blogPosts[0].author}
              </div>
              <div className="flex items-center gap-1">
                <Calendar size={16} />
                {blogPosts[0].date}
              </div>
              <span>{blogPosts[0].readTime}</span>
            </div>
            <Link
              href={`/blog/${blogPosts[0].id}`}
              className="inline-flex items-center gap-2 text-accent font-semibold hover:text-accent/80 group"
            >
              Read More
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* Blog Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {blogPosts.slice(1).map((post) => (
            <motion.div
              key={post.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-card rounded-xl overflow-hidden border border-border group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="inline-flex mb-3">
                  <span className="px-2 py-1 bg-accent/20 text-accent rounded text-xs font-semibold">
                    {post.category}
                  </span>
                </div>

                <h3 className="text-lg font-heading font-bold mb-2 group-hover:text-accent transition-colors">
                  {post.title}
                </h3>

                <p className="text-sm text-foreground/70 mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-3 text-xs text-foreground/60 mb-4 pb-4 border-b border-border">
                  <span>{post.author}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                {/* CTA */}
                <Link
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80 group"
                >
                  Read Article
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
