import { ServicePage } from '@/components/services/service-page'

export default function CorporateGroupsPage() {
  return (
    <ServicePage
      title="Corporate Groups"
      subtitle="Unforgettable team experiences that strengthen bonds and boost morale"
      icon="👥"
      description="Curated group travel experiences designed to foster teamwork, creativity, and camaraderie. From incentive trips to team-building expeditions, we create memorable journeys that transform organizational culture."
      features={[
        {
          icon: '🎯',
          title: 'Team Building Activities',
          description: 'Customized activities designed to improve collaboration, communication, and team dynamics',
        },
        {
          icon: '🏆',
          title: 'Incentive Programs',
          description: 'Recognition trips for top performers designed to motivate and celebrate achievements',
        },
        {
          icon: '👨‍💼',
          title: 'Professional Facilitation',
          description: 'Expert facilitators guide team experiences and measure outcomes and ROI',
        },
        {
          icon: '🎭',
          title: 'Creative Experiences',
          description: 'Unique activities from adventure sports to cultural immersion and wellness retreats',
        },
        {
          icon: '📊',
          title: 'Analytics & Feedback',
          description: 'Post-trip surveys, impact assessment, and detailed ROI reporting on team building',
        },
        {
          icon: '🎉',
          title: 'End-to-End Planning',
          description: 'We handle logistics, accommodations, activities, meals, and entertainment completely',
        },
      ]}
      packages={[
        {
          name: 'Leadership Summit',
          price: '$8,999',
          duration: '5 Days',
          includes: [
            'Destination retreat venue',
            'Executive accommodations',
            'Leadership development workshops',
            'Team building activities',
            'Gourmet meals and social events',
            'Professional facilitators',
          ],
          popular: true,
        },
        {
          name: 'Adventure Bonding',
          price: '$4,999',
          duration: '4 Days',
          includes: [
            'Action-packed adventure activities',
            'Outdoor team challenges',
            'Group camping or lodge experience',
            'Healthy adventure meals',
            'Professional guides and safety support',
            'Team photography service',
          ],
        },
        {
          name: 'Wellness Retreat',
          price: '$3,999',
          duration: '3 Days',
          includes: [
            'Luxury wellness resort',
            'Daily yoga and meditation',
            'Spa treatments for all',
            'Nutritious healthy meals',
            'Wellness workshops',
            'Relaxation and rejuvenation activities',
          ],
        },
      ]}
      testimonials={[
        {
          name: 'HR Director, Tech Startup',
          rating: 5,
          text: 'Our team retreat was incredible! The activities were engaging, and we saw immediate improvements in team collaboration and morale.',
        },
        {
          name: 'CEO, Manufacturing Co.',
          rating: 5,
          text: 'Professional planning and execution. Our leadership team gained new perspectives and bonded in ways we never expected.',
        },
        {
          name: 'Manager, Service Industry',
          rating: 5,
          text: 'Amazing experience that our team still talks about months later. The combination of fun and meaningful development was perfect.',
        },
      ]}
      faqs={[
        {
          question: 'Can you accommodate large groups?',
          answer: 'Yes! We regularly organize trips for groups ranging from 20 to 500+ people. We have vendor relationships and can find appropriate venues.',
        },
        {
          question: 'How far in advance should we book?',
          answer: 'For large corporate groups, we recommend booking 3-6 months in advance for better rates and availability of desired activities.',
        },
        {
          question: 'What if not everyone wants to participate?',
          answer: 'We understand. We can create alternative tracks or activities for those who prefer lower activity levels or different experiences.',
        },
        {
          question: 'How do you measure the impact?',
          answer: 'We provide detailed feedback surveys, observe team dynamics, and create a comprehensive report on team building outcomes and ROI.',
        },
      ]}
      gallery={['👥', '🏆', '🎯', '🎭', '🏔️', '🤝', '🎉', '💪']}
    />
  )
}
