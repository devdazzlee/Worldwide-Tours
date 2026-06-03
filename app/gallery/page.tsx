import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { GalleryPage } from '@/components/gallery/gallery-page'

export const metadata = {
  title: 'Photo Gallery - Wanderlust Travels',
  description: 'Stunning photography showcasing our destinations and traveler experiences around Pakistan and the world.',
}

export default function Gallery() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main className="pt-20">
        <GalleryPage />
      </main>
      <Footer />
    </div>
  )
}
