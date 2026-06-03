import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ContactForm } from '@/components/contact/contact-form'

export const metadata = {
  title: 'Contact Us - Wanderlust Travels',
  description: 'Get in touch with our travel experts for personalized recommendations and booking inquiries.',
}

export default function ContactPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main className="pt-20">
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
