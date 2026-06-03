import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { AboutPage } from '@/components/about/about-page'

export const metadata = {
  title: 'About Us - Wanderlust Travels',
  description: 'Learn about our mission to provide exceptional travel experiences and support sustainable tourism.',
}

export default function About() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main className="pt-20">
        <AboutPage />
      </main>
      <Footer />
    </div>
  )
}
