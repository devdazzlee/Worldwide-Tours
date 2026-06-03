import { ServicePage } from '@/components/services/service-page'

export default function AdventurePage() {
  return (
    <ServicePage
      title="Adventure Tours"
      subtitle="Unleash your spirit and conquer the world's most thrilling landscapes"
      icon="🏔️"
      description="Experience heart-pounding adventures across deserts, mountains, jungles, and oceans. From rock climbing to skydiving, our expert guides ensure you push your limits safely while creating unforgettable memories."
      features={[
        {
          icon: '🧗',
          title: 'Expert Adventure Guides',
          description: 'Certified guides with years of experience in extreme sports and wilderness navigation',
        },
        {
          icon: '🛡️',
          title: 'Safety First Approach',
          description: 'Top-quality equipment, rigorous safety protocols, and comprehensive travel insurance',
        },
        {
          icon: '🎯',
          title: 'Multiple Difficulty Levels',
          description: 'Adventures tailored for beginners to extreme athletes with progressive skill-building',
        },
        {
          icon: '🏕️',
          title: 'Remote Wilderness Access',
          description: 'Exclusive access to hidden locations and untouched natural wonders',
        },
        {
          icon: '📱',
          title: 'Modern Technology',
          description: 'GPS tracking, emergency communication systems, and drone photography',
        },
        {
          icon: '⚡',
          title: 'Adrenaline Activities',
          description: 'Rock climbing, whitewater rafting, skydiving, rappelling, and more',
        },
      ]}
      packages={[
        {
          name: 'Mountain Mastery',
          price: '$3,999',
          duration: '10 Days',
          includes: [
            'High-altitude mountaineering',
            'Rock climbing training',
            'Base camp expeditions',
            'Summit attempts on major peaks',
            'Professional mountaineering equipment',
            'Experienced mountain guides',
          ],
          popular: true,
        },
        {
          name: 'Extreme Jungle',
          price: '$2,899',
          duration: '8 Days',
          includes: [
            'Dense jungle trekking',
            'Whitewater rafting adventures',
            'Zip-lining canopy tours',
            'Wildlife exploration',
            'Survival skills training',
            'Eco-lodge accommodation',
          ],
        },
        {
          name: 'Desert & Ocean Combo',
          price: '$4,499',
          duration: '12 Days',
          includes: [
            'Desert dune activities',
            'Ocean kayaking expeditions',
            'Snorkeling adventures',
            'Scuba diving certification',
            'Rock formations exploration',
            'Skydiving experience',
          ],
        },
      ]}
      testimonials={[
        {
          name: 'Alex M.',
          rating: 5,
          text: 'The most exhilarating experience of my life! The guides made me feel safe while pushing my boundaries. Absolutely incredible!',
        },
        {
          name: 'Sarah H.',
          rating: 5,
          text: 'I summited my first major peak with this team. The training, support, and expertise were world-class. Unforgettable achievement!',
        },
        {
          name: 'Michael T.',
          rating: 5,
          text: 'Adventure at its finest. Professional guides, top equipment, and unforgettable memories in some of Earth\'s most beautiful places.',
        },
      ]}
      faqs={[
        {
          question: 'What if I have no prior experience?',
          answer: 'Perfect! We have packages for all levels. Our guides provide training and progress gradually from beginner to advanced activities based on your comfort level.',
        },
        {
          question: 'What is the fitness requirement?',
          answer: 'You should be in good health. Most adventure tours require moderate to high fitness levels. We recommend pre-trip fitness preparation.',
        },
        {
          question: 'Is the equipment provided?',
          answer: 'Yes, all specialized equipment is included and regularly inspected. Personal items like hiking boots should be brought or can be rented locally.',
        },
        {
          question: 'What about emergency support?',
          answer: 'We have 24/7 emergency support with satellite communication, emergency medical kits, and trained first aid responders on all tours.',
        },
      ]}
      gallery={['🏔️', '🧗', '🪂', '🏕️', '🌊', '🦁', '⛺', '🔥']}
    />
  )
}
