import { ServicePage } from '@/components/services/service-page'

export default function BeachResortsPage() {
  return (
    <ServicePage
      title="Beach & Resorts"
      subtitle="Paradise awaits at the world's most exclusive tropical destinations"
      icon="🏖️"
      description="Escape to pristine beaches and luxurious beachfront resorts where turquoise waters meet world-class amenities. Our curated beach experiences combine relaxation, adventure, and indulgence in perfect harmony."
      features={[
        {
          icon: '🏝️',
          title: 'Exclusive Beachfront Resorts',
          description: 'All-inclusive luxury resorts with private beach access and water sports facilities',
        },
        {
          icon: '🏊',
          title: 'Water Sports Paradise',
          description: 'Snorkeling, scuba diving, surfing, paddleboarding, and jet skiing with professional instructors',
        },
        {
          icon: '🌺',
          title: 'Spa & Wellness',
          description: 'World-class spa treatments, yoga sessions, and wellness programs overlooking the ocean',
        },
        {
          icon: '🍹',
          title: 'Beachfront Dining',
          description: 'Fresh seafood, international cuisine, and tropical cocktails with ocean views',
        },
        {
          icon: '🐠',
          title: 'Marine Life Encounters',
          description: 'Guided snorkeling, coral reef exploration, and marine sanctuary visits',
        },
        {
          icon: '🌅',
          title: 'Sunset Experiences',
          description: 'Romantic dinners, catamaran cruises, and private beach celebrations',
        },
      ]}
      packages={[
        {
          name: 'Maldives Paradise',
          price: '$5,999',
          duration: '7 Days',
          includes: [
            'Overwater bungalow accommodation',
            'All meals at island restaurants',
            'Unlimited water sports activities',
            'Guided snorkeling expeditions',
            'Spa treatments and wellness',
            'Sunset cruise',
          ],
          popular: true,
        },
        {
          name: 'Caribbean Escape',
          price: '$3,999',
          duration: '5 Days',
          includes: [
            'Beachfront resort in paradise location',
            'Daily breakfast and dinner',
            'Beach activities and water sports',
            'Island hopping tour',
            'Romantic beach dinner',
            'Local culture experience',
          ],
        },
        {
          name: 'Bali Beach Bliss',
          price: '$2,499',
          duration: '6 Days',
          includes: [
            'Clifftop resort with ocean views',
            'Daily yoga and meditation',
            'Surfing lessons for all levels',
            'Balinese spa treatments',
            'Beach club access',
            'Traditional dance performances',
          ],
        },
      ]}
      testimonials={[
        {
          name: 'Emma W.',
          rating: 5,
          text: 'The most relaxing vacation ever. Everything was perfectly arranged, from overwater bungalow to gourmet meals. Pure paradise!',
        },
        {
          name: 'Thomas B.',
          rating: 5,
          text: 'Honeymooned here and it was absolutely magical. The service, scenery, and romantic touches made it unforgettable.',
        },
        {
          name: 'Lisa P.',
          rating: 5,
          text: 'Best beach resort experience. Snorkeling was incredible, the food was amazing, and the whole experience was seamless.',
        },
      ]}
      faqs={[
        {
          question: 'What is the best time to visit?',
          answer: 'Most beach destinations have best weather during dry seasons. We recommend planning 2-3 months ahead to ensure availability during peak times.',
        },
        {
          question: 'Are water sports included?',
          answer: 'Water sports activities are included in most packages. Some premium activities like certified scuba diving may have additional costs.',
        },
        {
          question: 'Can I bring my family?',
          answer: 'Absolutely! We have family-friendly resorts with kids clubs, shallow waters, and family activities. Packages can be customized for all ages.',
        },
        {
          question: 'What should I pack?',
          answer: 'Bring sunscreen, swimwear, lightweight clothing, reef-safe products, and a good camera. Most resorts provide beach towels and basic toiletries.',
        },
      ]}
      gallery={['🏖️', '🌊', '🐠', '🌴', '🏝️', '⛵', '🌅', '🏊']}
    />
  )
}
