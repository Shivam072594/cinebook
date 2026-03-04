"use client"

import { useState } from "react"
import { Flame, TrendingUp } from "lucide-react"
import MovieCard, { type Movie } from "./movie-card"
import SeatSelection from "./seat-selection"

const movies: Movie[] = [
  {
    id: 1,
    title: "Stellar Odyssey",
    genre: "Sci-Fi, Adventure",
    rating: 8.7,
    duration: "2h 32m",
    language: "English",
    image: "/images/movie-1.jpg",
    certification: "PG-13",
  },
  {
    id: 2,
    title: "The Haunting Hour",
    genre: "Horror, Thriller",
    rating: 7.9,
    duration: "1h 58m",
    language: "English",
    image: "/images/movie-2.jpg",
    certification: "R",
  },
  {
    id: 3,
    title: "Love in Paris",
    genre: "Romance, Comedy",
    rating: 7.4,
    duration: "2h 05m",
    language: "English",
    image: "/images/movie-3.jpg",
    certification: "PG",
  },
  {
    id: 4,
    title: "Enchanted Realms",
    genre: "Animation, Fantasy",
    rating: 8.2,
    duration: "1h 45m",
    language: "English",
    image: "/images/movie-4.jpg",
    certification: "G",
  },
  {
    id: 5,
    title: "The Last Frontier",
    genre: "War, Drama",
    rating: 8.5,
    duration: "2h 48m",
    language: "English",
    image: "/images/movie-5.jpg",
    certification: "R",
  },
  {
    id: 6,
    title: "Shadows of Doubt",
    genre: "Mystery, Noir",
    rating: 8.1,
    duration: "2h 15m",
    language: "English",
    image: "/images/movie-6.jpg",
    certification: "PG-13",
  },
  {
    id: 7,
    title: "Rise of Titan",
    genre: "Action, Superhero",
    rating: 7.8,
    duration: "2h 22m",
    language: "English",
    image: "/images/movie-7.jpg",
    certification: "PG-13",
  },
  {
    id: 8,
    title: "Laughing Out Loud",
    genre: "Comedy, Family",
    rating: 6.9,
    duration: "1h 50m",
    language: "English",
    image: "/images/movie-8.jpg",
    certification: "PG",
  },
]

const filters = ["All", "Now Showing", "Coming Soon", "Exclusive"]

export default function MovieGrid() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null)
  const [activeFilter, setActiveFilter] = useState("All")

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-14">
        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Flame className="h-5 w-5 text-primary" />
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Trending Now
              </span>
            </div>
            <h2 className="text-2xl font-bold text-foreground font-[family-name:var(--font-heading)] sm:text-3xl text-balance">
              Recommended Movies
            </h2>
          </div>

          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`shrink-0 rounded-lg px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  activeFilter === f
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-secondary text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Movie Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-6">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onBuyTickets={setSelectedMovie}
            />
          ))}
        </div>

        {/* View All */}
        <div className="mt-10 flex justify-center">
          <button className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-8 py-3 text-sm font-medium text-foreground transition-all hover:border-primary/40 hover:bg-secondary/80">
            <TrendingUp className="h-4 w-4 text-primary" />
            View All Movies
          </button>
        </div>
      </section>

      {/* Seat Selection Modal */}
      {selectedMovie && (
        <SeatSelection
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </>
  )
}
