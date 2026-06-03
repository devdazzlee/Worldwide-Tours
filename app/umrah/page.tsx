import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { UmrahPage } from '@/components/umrah/umrah-page'

export const metadata = {
  title: 'Umrah Packages - Wanderlust Travels',
  description: 'Premium Umrah packages with comfortable accommodations, experienced guides, and spiritual guidance.',
}

export default function Umrah() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main className="pt-20">
        <UmrahPage />
      </main>
      <Footer />
    </div>
  )
}
