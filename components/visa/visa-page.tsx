'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FileCheck, Clock, DollarSign, CheckCircle, ArrowRight } from 'lucide-react'

interface VisaService {
  id: string
  country: string
  type: string
  processingTime: string
  price: string
  documents: string[]
}

const visaServices: VisaService[] = [
  {
    id: '1',
    country: 'United States',
    type: 'Tourist Visa',
    processingTime: '30-45 days',
    price: '$199',
    documents: ['Passport', 'DS-160 Form', 'Photo', 'Financial Proof', 'Travel Itinerary'],
  },
  {
    id: '2',
    country: 'United Kingdom',
    type: 'Standard Visitor',
    processingTime: '15-20 days',
    price: '$149',
    documents: ['Passport', 'Proof of Funds', 'Accommodation Details', 'Employment Letter'],
  },
  {
    id: '3',
    country: 'European Union',
    type: 'Schengen Visa',
    processingTime: '20-30 days',
    price: '$179',
    documents: ['Passport', 'Travel Insurance', 'Accommodation', 'Bank Statements', 'Itinerary'],
  },
  {
    id: '4',
    country: 'Canada',
    type: 'Tourist Visa',
    processingTime: '20-25 days',
    price: '$189',
    documents: ['Passport', 'Notarized Documents', 'Financial Proof', 'Letter of Invitation'],
  },
  {
    id: '5',
    country: 'Australia',
    type: 'Visitor Visa',
    processingTime: '15-20 days',
    price: '$169',
    documents: ['Passport', 'Form 54', 'Financial Documents', 'Health Declaration'],
  },
  {
    id: '6',
    country: 'Turkey',
    type: 'Tourist Visa',
    processingTime: '5-10 days',
    price: '$99',
    documents: ['Passport', 'Accommodation', 'Return Ticket', 'Bank Statement'],
  },
]

export function VisaPage() {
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
            <FileCheck size={18} className="text-accent" />
            <span className="text-sm font-semibold text-accent">Professional Visa Services</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-heading font-bold mb-6"
          >
            Visa Assistance
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-foreground/70 max-w-2xl mx-auto"
          >
            Get expert visa assistance for your dream destinations. We handle documentation, processing, and support throughout your application.
          </motion.p>
        </div>
      </section>

      {/* Our Services */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-heading font-bold mb-12 text-center"
        >
          Popular Visa Services
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visaServices.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-card rounded-xl p-6 border border-border hover:border-accent transition-all duration-300"
            >
              <h3 className="text-2xl font-heading font-bold mb-2">
                {service.country}
              </h3>
              <p className="text-accent font-semibold mb-4">{service.type}</p>

              {/* Processing Time */}
              <div className="flex items-center gap-2 mb-3 text-sm text-foreground/70">
                <Clock size={16} className="text-accent" />
                <span>{service.processingTime}</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-2 mb-6 text-sm font-semibold">
                <DollarSign size={16} className="text-accent" />
                <span className="text-xl text-accent">{service.price}</span>
              </div>

              {/* Documents */}
              <div className="mb-6 pb-6 border-b border-border">
                <p className="text-xs font-semibold text-foreground/60 mb-3">REQUIRED DOCUMENTS</p>
                <ul className="space-y-2">
                  {service.documents.slice(0, 3).map((doc, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <CheckCircle size={14} className="text-accent" />
                      {doc}
                    </li>
                  ))}
                  {service.documents.length > 3 && (
                    <li className="text-xs text-foreground/60">
                      +{service.documents.length - 3} more documents
                    </li>
                  )}
                </ul>
              </div>

              {/* CTA */}
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-accent font-semibold hover:text-accent/80 group"
              >
                Apply Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Process */}
      <section className="bg-secondary/5 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-heading font-bold mb-12 text-center"
          >
            Our Simple Process
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
          >
            {[
              { step: 1, title: 'Consultation', description: 'Share your travel plans and destination' },
              { step: 2, title: 'Document Collection', description: 'We prepare and organize your documents' },
              { step: 3, title: 'Application Submission', description: 'We submit on your behalf' },
              { step: 4, title: 'Visa Approval', description: 'Track and receive your visa' },
            ].map(({ step, title, description }, idx) => (
              <motion.div key={idx} variants={itemVariants} className="text-center">
                <div className="w-16 h-16 rounded-full bg-accent text-primary flex items-center justify-center text-2xl font-heading font-bold mx-auto mb-4">
                  {step}
                </div>
                <h3 className="font-heading font-bold mb-2 text-lg">{title}</h3>
                <p className="text-foreground/70 text-sm">{description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
