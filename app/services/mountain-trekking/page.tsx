import { ServicePage } from '@/components/services/service-page'

export default function MountainTrekkingPage() {
  return (
    <ServicePage
      title="Mountain Trekking"
      subtitle="Discover breathtaking peaks and pristine alpine wilderness"
      icon="⛰️"
      description="Journey through world's highest mountains and remote alpine regions. Our expertly guided treks combine physical challenge with stunning natural beauty, spiritual growth, and unforgettable mountain experiences."
      features={[
        {
          icon: '🧗',
          title: 'Certified Mountain Guides',
          description: 'Expert guides with extensive high-altitude experience and wilderness survival training',
        },
        {
          icon: '🏔️',
          title: 'Diverse Trek Routes',
          description: 'Treks ranging from 3-day adventures to multi-week expeditions across major mountain ranges',
        },
        {
          icon: '⛺',
          title: 'Comfortable Base Camps',
          description: 'Well-equipped camps with hot meals, proper sanitation, and altitude-acclimatization support',
        },
        {
          icon: '❄️',
          title: 'High-Altitude Expertise',
          description: 'Comprehensive altitude sickness management, emergency protocols, and medical support',
        },
        {
          icon: '🎒',
          title: 'Porter Support System',
          description: 'Professional porters handle luggage, allowing you to trek comfortably with day packs',
        },
        {
          icon: '🌄',
          title: 'Scenic Excellence',
          description: 'Routes through pristine forests, glaciers, alpine meadows, and dramatic mountain vistas',
        },
      ]}
      packages={[
        {
          name: 'Everest Base Camp',
          price: '$2,499',
          duration: '14 Days',
          includes: [
            'Kathmandu to Everest Base Camp trek',
            'Experienced Sherpa guides',
            'Tea house accommodations',
            'All meals included',
            'Acclimatization support',
            'Mountain rescue insurance',
          ],
          popular: true,
        },
        {
          name: 'Alps Adventure',
          price: '$1,999',
          duration: '10 Days',
          includes: [
            'Mont Blanc and Alpine peaks',
            'Alpine hut accommodations',
            'Professional mountain guides',
            'Scenic valley hikes',
            'Mountain village experiences',
            'Photography opportunities',
          ],
        },
        {
          name: 'Andes Expedition',
          price: '$2,299',
          duration: '12 Days',
          includes: [
            'Machu Picchu trek',
            'Inca trail experience',
            'Expert historical guides',
            'Luxury mountain camps',
            'Cloud forest exploration',
            'Andean cultural immersion',
          ],
        },
      ]}
      testimonials={[
        {
          name: 'Robert H.',
          rating: 5,
          text: 'Trekked to Everest Base Camp with this company. The guides were incredibly knowledgeable and made the experience safe and memorable.',
        },
        {
          name: 'Angela K.',
          rating: 5,
          text: 'At 55, I never thought I could trek to such heights. The team\'s support and expertise made it possible and absolutely rewarding.',
        },
        {
          name: 'Daniel F.',
          rating: 5,
          text: 'Best mountain experience of my life. The scenery was unbelievable, the guides were professional, and the organization was flawless.',
        },
      ]}
      faqs={[
        {
          question: 'What fitness level is needed?',
          answer: 'We have treks for all fitness levels from moderate 3-day walks to challenging 14-day expeditions. We recommend 2-3 months of fitness training.',
        },
        {
          question: 'How is altitude sickness handled?',
          answer: 'We follow strict acclimatization schedules, provide oxygen where needed, monitor health closely, and have emergency evacuation protocols in place.',
        },
        {
          question: 'What gear do I need to bring?',
          answer: 'We provide detailed packing lists. Essentials include proper hiking boots, warm clothing, rain gear, and a good backpack. Specialized equipment can be rented.',
        },
        {
          question: 'Are meals adequate?',
          answer: 'Yes! We provide nutritious meals designed for high-altitude trekking with plenty of carbohydrates and hydration. Dietary requirements are accommodated.',
        },
      ]}
      gallery={['⛰️', '🏔️', '❄️', '🧗', '⛺', '🌄', '🦅', '🏞️']}
    />
  )
}
