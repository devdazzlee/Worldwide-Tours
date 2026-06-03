import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { VisaPage } from '@/components/visa/visa-page'

export const metadata = {
  title: 'Visa Services - Wanderlust Travels',
  description: 'Professional visa assistance for all your travel destinations. Expert guidance and support throughout the process.',
}

export default function Visa() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main className="pt-20">
        <VisaPage />
      </main>
      <Footer />
    </div>
  )
}
