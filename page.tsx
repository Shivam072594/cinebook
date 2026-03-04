import Header from "@/components/header"
import HeroCarousel from "@/components/hero-carousel"
import MovieGrid from "@/components/movie-grid"
import Footer from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroCarousel />
        <MovieGrid />
      </main>
      <Footer />
    </div>
  )
}
