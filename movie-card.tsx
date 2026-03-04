"use client"

import Image from "next/image"
import { Star, Clock, Heart, Ticket } from "lucide-react"
import { useState } from "react"

export interface Movie {
  id: number
  title: string
  genre: string
  rating: number
  duration: string
  language: string
  image: string
  certification: string
}

interface MovieCardProps {
  movie: Movie
  onBuyTickets: (movie: Movie) => void
}

export default function MovieCard({ movie, onBuyTickets }: MovieCardProps) {
  const [liked, setLiked] = useState(false)

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl bg-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10">
      {/* Poster */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <Image
          src={movie.image}
          alt={movie.title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Permanent gradient at bottom for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100" />

        {/* Rating Badge - always visible */}
        <div className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 backdrop-blur-md sm:left-3 sm:top-3">
          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
          <span className="text-[11px] font-bold text-foreground">
            {movie.rating}
          </span>
        </div>

        {/* Certification Badge */}
        <div className="absolute right-2.5 top-2.5 rounded-full border border-foreground/20 bg-black/60 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-foreground/80 backdrop-blur-md sm:right-3 sm:top-3 sm:text-[10px]">
          {movie.certification}
        </div>

        {/* Like button - appears on hover */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            setLiked(!liked)
          }}
          className="absolute right-2.5 top-10 translate-y-2 rounded-full bg-black/50 p-1.5 opacity-0 backdrop-blur-md transition-all duration-300 hover:bg-black/70 group-hover:translate-y-0 group-hover:opacity-100 sm:right-3 sm:top-12 sm:p-2"
          aria-label={liked ? "Unlike" : "Like"}
        >
          <Heart
            className={`h-3.5 w-3.5 transition-colors sm:h-4 sm:w-4 ${
              liked
                ? "fill-primary text-primary"
                : "text-foreground/80"
            }`}
          />
        </button>

        {/* Bottom info on poster - always visible */}
        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
          <h3 className="mb-1 truncate text-sm font-bold text-foreground font-[family-name:var(--font-heading)] sm:text-base">
            {movie.title}
          </h3>
          <div className="flex items-center gap-2 text-[11px] text-foreground/70">
            <span>{movie.genre}</span>
          </div>
        </div>

        {/* Buy Tickets overlay - desktop only */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-0 transition-all duration-300 group-hover:opacity-100 max-md:hidden">
          <button
            onClick={() => onBuyTickets(movie)}
            className="flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-all duration-200 hover:scale-105 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/40"
          >
            <Ticket className="h-4 w-4" />
            Book Tickets
          </button>
        </div>
      </div>

      {/* Card Footer */}
      <div className="flex flex-1 flex-col gap-2 border-t border-border/50 bg-card px-3 py-3 sm:px-4">
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground sm:text-xs">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {movie.duration}
          </span>
          <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
          <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground">
            {movie.language}
          </span>
        </div>

        {/* Mobile Buy Button */}
        <button
          onClick={() => onBuyTickets(movie)}
          className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-lg bg-primary py-2 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90 md:hidden"
        >
          <Ticket className="h-3.5 w-3.5" />
          Book Tickets
        </button>
      </div>
    </div>
  )
}
