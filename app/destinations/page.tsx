import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { DestinationsHub } from '@/components/destinations/destinations-hub'

export const metadata = {
  title: 'Destinations - Wanderlust Travels',
  description: 'Explore our curated collection of premium travel destinations across Pakistan and the world.',
}

export default function DestinationsPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main className="pt-20">
        <DestinationsHub />
      </main>
      <Footer />
    </div>
  )
}
