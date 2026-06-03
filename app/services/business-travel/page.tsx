import { ServicePage } from '@/components/services/service-page'

export default function BusinessTravelPage() {
  return (
    <ServicePage
      title="Business Travel"
      subtitle="Professional travel solutions for the modern executive"
      icon="💼"
      description="Streamlined, efficient business travel that maximizes productivity and minimizes hassle. From conference arrangements to executive retreats, we handle every detail so you can focus on what matters."
      features={[
        {
          icon: '✈️',
          title: 'Premium Flight Arrangements',
          description: 'Business and First-class flights with flexible rebooking, lounge access, and priority boarding',
        },
        {
          icon: '🏢',
          title: 'Corporate Accommodations',
          description: 'Business-class hotels near conference centers with meeting rooms and fast internet',
        },
        {
          icon: '🚗',
          title: 'Executive Transportation',
          description: 'Luxury car services, airport transfers, and professional drivers available 24/7',
        },
        {
          icon: '📅',
          title: 'Travel Coordination',
          description: 'Dedicated travel managers to handle all bookings, changes, and special requests',
        },
        {
          icon: '💰',
          title: 'Cost Control & Reporting',
          description: 'Transparent pricing, detailed expense reports, and corporate travel policies',
        },
        {
          icon: '🌐',
          title: 'Global Coverage',
          description: '24/7 support in 150+ countries with local contacts and emergency assistance',
        },
      ]}
      packages={[
        {
          name: 'Executive Plus',
          price: 'Custom',
          duration: 'Flexible',
          includes: [
            'Business/First-class flights',
            '5-star hotel accommodations',
            'Executive car service',
            'Conference coordination',
            'Meeting room arrangements',
            'Expense reporting and compliance',
          ],
          popular: true,
        },
        {
          name: 'Corporate Standard',
          price: 'Negotiated rates',
          duration: 'Flexible',
          includes: [
            'Premium economy flights',
            'Business-class hotels',
            'Professional car service',
            'Travel management platform',
            'Flexible booking changes',
            'T&E policy compliance',
          ],
        },
        {
          name: 'Team Retreat',
          price: 'Customized',
          duration: '3-5 Days',
          includes: [
            'Group flight arrangements',
            'Resort accommodations',
            'Team building activities',
            'Conference facilities',
            'Meals and social events',
            'Ground transportation',
          ],
        },
      ]}
      testimonials={[
        {
          name: 'CEO, Tech Company',
          rating: 5,
          text: 'Excellent business travel management. They handle all the details perfectly, and their 24/7 support has saved us multiple times.',
        },
        {
          name: 'CFO, Finance Corp',
          rating: 5,
          text: 'Streamlined our travel program and saved 20% on costs. The reporting is transparent and compliance is flawless.',
        },
        {
          name: 'VP Sales, Global Firm',
          rating: 5,
          text: 'Professional, efficient, and responsive. Our executives appreciate the quality service and seamless coordination.',
        },
      ]}
      faqs={[
        {
          question: 'How do you handle frequent changes?',
          answer: 'We offer flexible booking policies with minimal change fees. Our platform allows real-time updates, and our team manages all modifications.',
        },
        {
          question: 'What about duty-free shopping and perks?',
          answer: 'We leverage corporate partnerships to provide additional benefits like priority boarding, lounge access, and special perks.',
        },
        {
          question: 'Is travel insurance included?',
          answer: 'Yes, comprehensive business travel insurance is included covering trip cancellation, medical emergencies, and lost baggage.',
        },
        {
          question: 'How is billing and payment handled?',
          answer: 'Monthly invoicing with detailed expense reports. We accept corporate accounts, credit cards, and wire transfers for convenience.',
        },
      ]}
      gallery={['💼', '✈️', '🏢', '🚗', '🌐', '📊', '🤝', '⏰']}
    />
  )
}
