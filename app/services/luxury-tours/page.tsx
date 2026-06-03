import { ServicePage } from '@/components/services/service-page'

export default function LuxuryToursPage() {
  return (
    <ServicePage
      title="Luxury Tours"
      subtitle="Experience the pinnacle of travel sophistication"
      icon="✨"
      description="Immerse yourself in world-class luxury travel experiences. From five-star accommodations to personalized itineraries, our luxury tours redefine travel excellence with unparalleled service and exclusive access to the world's most coveted destinations."
      features={[
        {
          icon: '🏰',
          title: '5-Star Accommodations',
          description: 'Stay in the world\'s most exclusive resorts and palace hotels with personalized concierge services',
        },
        {
          icon: '👨‍💼',
          title: 'Personal Travel Concierge',
          description: 'Dedicated travel experts available 24/7 to cater to your every need throughout your journey',
        },
        {
          icon: '🎫',
          title: 'VIP Access & Experiences',
          description: 'Exclusive behind-the-scenes access to world-renowned attractions and private events',
        },
        {
          icon: '🍽️',
          title: 'Michelin-Star Dining',
          description: 'Culinary experiences at the world\'s finest restaurants with chef-guided tastings',
        },
        {
          icon: '🚗',
          title: 'Private Transportation',
          description: 'Luxury vehicle service with professional drivers throughout your entire trip',
        },
        {
          icon: '✈️',
          title: 'Premium Flights',
          description: 'Business and First-class international flights with lounge access',
        },
      ]}
      packages={[
        {
          name: 'Enchanted Europe',
          price: '$15,999',
          duration: '14 Days',
          includes: [
            'Luxury 5-star hotels in Paris, Venice, Rome',
            'Private jet connections',
            'Michelin-starred restaurant reservations',
            'Exclusive museum tours',
            'Personal concierge service',
            'Premium ground transportation',
          ],
          popular: true,
        },
        {
          name: 'Asian Elegance',
          price: '$18,999',
          duration: '21 Days',
          includes: [
            'Palace hotels in Thailand, Bali, Japan',
            'Private yacht cruise',
            'Spa and wellness retreats',
            'Cultural immersion experiences',
            'Fine dining at exclusive venues',
            'Luxury resort amenities',
          ],
        },
        {
          name: 'African Safari Royale',
          price: '$22,999',
          duration: '10 Days',
          includes: [
            'Exclusive safari lodges',
            'Private safari vehicles',
            'Expert wildlife guides',
            'Bush dinners and ceremonies',
            'Helicopter transfers',
            'Photography masterclasses',
          ],
        },
      ]}
      testimonials={[
        {
          name: 'Catherine M.',
          rating: 5,
          text: 'The entire experience was flawless. Every detail was perfectly orchestrated, and the personal concierge service was exceptional. This is true luxury travel.',
        },
        {
          name: 'David R.',
          rating: 5,
          text: 'I\'ve traveled extensively, and this was by far the most impressive curated journey. The VIP experiences and access were simply unmatched.',
        },
        {
          name: 'Jennifer T.',
          rating: 5,
          text: 'Worth every penny. The attention to detail, personalized service, and exclusive experiences made this trip absolutely unforgettable.',
        },
      ]}
      faqs={[
        {
          question: 'What is included in luxury packages?',
          answer: 'Our luxury packages include 5-star accommodations, all meals at Michelin-starred restaurants, private transportation, guided tours, travel insurance, and 24/7 concierge service.',
        },
        {
          question: 'Can you customize a luxury tour?',
          answer: 'Absolutely! We specialize in creating bespoke luxury experiences tailored to your specific preferences and interests. Our travel experts will work closely with you to design the perfect itinerary.',
        },
        {
          question: 'How far in advance should I book?',
          answer: 'We recommend booking at least 8-12 weeks in advance to ensure availability at premium properties and exclusive experiences. For peak seasons, book earlier.',
        },
        {
          question: 'What about travel insurance?',
          answer: 'Comprehensive travel insurance is included in all our luxury packages, covering trip cancellation, medical emergencies, and travel delays.',
        },
      ]}
      gallery={['🏛️', '🌅', '🍽️', '🏨', '✈️', '🎭', '🏖️', '🌃']}
    />
  )
}
