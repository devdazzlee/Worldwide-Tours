import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { BlogListing } from '@/components/blog/blog-listing'

export const metadata = {
  title: 'Travel Blog - Wanderlust Travels',
  description: 'Discover travel tips, destination guides, and insider stories from our adventures around the world.',
}

export default function BlogPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main className="pt-20">
        <BlogListing />
      </main>
      <Footer />
    </div>
  )
}
