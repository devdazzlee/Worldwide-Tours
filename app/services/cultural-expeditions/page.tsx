import { ServicePage } from '@/components/services/service-page'

export default function CulturalExpeditionsPage() {
  return (
    <ServicePage
      title="Cultural Expeditions"
      subtitle="Discover the heart and soul of the world's most vibrant cultures"
      icon="🏛️"
      description="Embark on transformative journeys that connect you with ancient civilizations, living traditions, and local communities. Our cultural expeditions provide authentic experiences guided by expert historians and cultural ambassadors."
      features={[
        {
          icon: '📚',
          title: 'Expert Historians',
          description: 'Learn from renowned historians and archaeologists who bring destinations to life with deep cultural insights',
        },
        {
          icon: '🤝',
          title: 'Local Community Engagement',
          description: 'Meaningful interactions with local guides, artisans, and families for authentic cultural understanding',
        },
        {
          icon: '🏛️',
          title: 'UNESCO World Heritage Sites',
          description: 'Exclusive access to protected archaeological sites and cultural monuments with private guided tours',
        },
        {
          icon: '🎨',
          title: 'Artisan Workshops',
          description: 'Hands-on experiences learning traditional crafts directly from master artisans',
        },
        {
          icon: '🍜',
          title: 'Culinary Traditions',
          description: 'Taste authentic cuisine and learn traditional cooking methods from local families',
        },
        {
          icon: '📖',
          title: 'Cultural Seminars',
          description: 'Comprehensive talks about history, traditions, and contemporary culture of destinations',
        },
      ]}
      packages={[
        {
          name: 'Ancient Egypt Decoded',
          price: '$4,999',
          duration: '10 Days',
          includes: [
            'Cairo, Luxor, and Aswan visits',
            'Private Nile cruise',
            'Expert Egyptologist guide',
            'Museum masterclass sessions',
            'Local cooking classes',
            'Bazaar shopping tours',
          ],
          popular: true,
        },
        {
          name: 'Silk Road Journey',
          price: '$6,999',
          duration: '16 Days',
          includes: [
            'Central Asian destinations',
            'Ancient caravan cities',
            'Nomadic camp experiences',
            'Traditional craft workshops',
            'Regional cuisine mastery',
            'Historical site seminars',
          ],
        },
        {
          name: 'Mediterranean Cultures',
          price: '$5,499',
          duration: '12 Days',
          includes: [
            'Greece, Turkey, and Italy',
            'Ancient ruins exploration',
            'Island hopping by private yacht',
            'Local olive farms and vineyards',
            'Byzantine history sessions',
            'Mediterranean cooking school',
          ],
        },
      ]}
      testimonials={[
        {
          name: 'Professor James L.',
          rating: 5,
          text: 'As an academic, I was impressed by the scholarly approach combined with authentic cultural experiences. The historians were exceptional.',
        },
        {
          name: 'Maria S.',
          rating: 5,
          text: 'This expedition changed how I see the world. The connections with local communities and deep dives into history were profoundly enriching.',
        },
        {
          name: 'Robert K.',
          rating: 5,
          text: 'The perfect blend of education and adventure. Every moment felt meaningful and carefully curated.',
        },
      ]}
      faqs={[
        {
          question: 'Do I need any special physical fitness?',
          answer: 'Our cultural expeditions are designed for all fitness levels. While some walking is involved, all activities are moderate-paced with plenty of rest periods.',
        },
        {
          question: 'Will I meet local people?',
          answer: 'Yes! Meeting and engaging with local communities is central to our cultural expeditions. We arrange homestays, artisan workshops, and guided walks with locals.',
        },
        {
          question: 'What language barriers exist?',
          answer: 'All our tours include expert guides fluent in English. We provide translation services and arrange cultural liaisons in local communities.',
        },
        {
          question: 'Are meals included?',
          answer: 'Most meals are included and feature traditional local cuisine. Vegetarian, vegan, and dietary restrictions are accommodated with advance notice.',
        },
      ]}
      gallery={['🏛️', '📚', '🕌', '🎨', '🏺', '🌿', '🎭', '🍜']}
    />
  )
}
