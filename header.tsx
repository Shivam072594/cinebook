"use client"

import { useState, useRef, useEffect } from "react"
import {
  Search,
  MapPin,
  ChevronDown,
  Menu,
  X,
  Film,
  Ticket,
  User,
} from "lucide-react"

const cities = [
  "Mumbai",
  "Delhi",
  "Bangalore",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Pune",
  "Ahmedabad",
]

export default function Header() {
  const [city, setCity] = useState("Mumbai")
  const [cityOpen, setCityOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const cityRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (cityRef.current && !cityRef.current.contains(e.target as Node)) {
        setCityOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 lg:px-8">
        {/* Logo */}
        <a href="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Film className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="hidden text-xl font-bold tracking-tight text-foreground font-[family-name:var(--font-heading)] sm:block">
            CineBook
          </span>
        </a>

        {/* Search Bar */}
        <div className="relative mx-2 flex-1 lg:mx-8">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search for movies, events, plays..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-10 w-full rounded-lg border border-border bg-secondary pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* City Selector */}
        <div ref={cityRef} className="relative hidden md:block">
          <button
            onClick={() => setCityOpen(!cityOpen)}
            className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground transition-colors hover:border-primary"
          >
            <MapPin className="h-4 w-4 text-primary" />
            <span>{city}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${
                cityOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {cityOpen && (
            <div className="absolute right-0 top-full mt-2 w-48 overflow-hidden rounded-lg border border-border bg-card shadow-xl">
              {cities.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setCity(c)
                    setCityOpen(false)
                  }}
                  className={`flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm transition-colors hover:bg-secondary ${
                    city === c
                      ? "bg-primary/10 text-primary"
                      : "text-foreground"
                  }`}
                >
                  {city === c && (
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                  )}
                  <span className={city === c ? "" : "pl-5.5"}>{c}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-2 lg:flex">
          <a
            href="#"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <Ticket className="h-4 w-4" />
            My Bookings
          </a>
          <button className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            <User className="h-4 w-4" />
            Sign In
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground lg:hidden"
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-card px-4 pb-4 pt-3 lg:hidden">
          {/* Mobile City Selector */}
          <div className="mb-3">
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
              City
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-lg border border-border bg-secondary px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
            >
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <a
              href="#"
              className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <Ticket className="h-4 w-4" />
              My Bookings
            </a>
            <button className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
              <User className="h-4 w-4" />
              Sign In
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
