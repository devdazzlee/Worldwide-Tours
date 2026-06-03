import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { TourDetail } from '@/components/tours/tour-detail'

export const metadata = {
  title: 'Tour Details - Wanderlust Travels',
  description: 'Detailed information about our premium travel tours and packages.',
}

export default function TourPage({ params }: { params: { id: string } }) {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main className="pt-20">
        <TourDetail tourId={params.id} />
      </main>
      <Footer />
    </div>
  )
}
