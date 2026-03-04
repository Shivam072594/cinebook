"use client"

import { useState, useMemo, useCallback, useEffect } from "react"
import { X, Monitor, Info } from "lucide-react"
import type { Movie } from "./movie-card"

type SeatStatus = "available" | "selected" | "occupied"

interface Seat {
  id: string
  row: string
  number: number
  status: SeatStatus
  price: number
}

interface SeatSelectionProps {
  movie: Movie
  onClose: () => void
}

const ROWS = ["A", "B", "C", "D", "E", "F", "G", "H"]
const SEATS_PER_ROW = 12
const PRICE_TIERS: Record<string, number> = {
  A: 150,
  B: 150,
  C: 200,
  D: 200,
  E: 250,
  F: 250,
  G: 300,
  H: 300,
}

const OCCUPIED_SEATS = new Set([
  "A-3", "A-4", "B-7", "B-8", "B-9",
  "C-2", "C-5", "C-6", "D-10", "D-11",
  "E-1", "E-4", "E-5", "E-6", "F-8",
  "G-3", "G-4", "G-7", "H-2", "H-9", "H-10",
])

export default function SeatSelection({ movie, onClose }: SeatSelectionProps) {
  const [seats, setSeats] = useState<Seat[]>(() => {
    const allSeats: Seat[] = []
    for (const row of ROWS) {
      for (let i = 1; i <= SEATS_PER_ROW; i++) {
        const id = `${row}-${i}`
        allSeats.push({
          id,
          row,
          number: i,
          status: OCCUPIED_SEATS.has(id) ? "occupied" : "available",
          price: PRICE_TIERS[row],
        })
      }
    }
    return allSeats
  })

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [])

  const toggleSeat = useCallback((seatId: string) => {
    setSeats((prev) =>
      prev.map((seat) => {
        if (seat.id !== seatId || seat.status === "occupied") return seat
        return {
          ...seat,
          status: seat.status === "available" ? "selected" : "available",
        }
      })
    )
  }, [])

  const selectedSeats = useMemo(
    () => seats.filter((s) => s.status === "selected"),
    [seats]
  )

  const totalPrice = useMemo(
    () => selectedSeats.reduce((acc, s) => acc + s.price, 0),
    [selectedSeats]
  )

  const getSeatColor = (status: SeatStatus) => {
    switch (status) {
      case "available":
        return "border-muted-foreground/30 bg-secondary text-muted-foreground hover:border-seat-selected hover:bg-seat-selected/10 hover:text-seat-selected cursor-pointer"
      case "selected":
        return "border-seat-selected bg-seat-selected text-seat-selected-foreground cursor-pointer shadow-md shadow-seat-selected/30"
      case "occupied":
        return "border-seat-occupied/40 bg-seat-occupied text-seat-occupied/60 cursor-not-allowed line-through"
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 mx-4 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-foreground font-[family-name:var(--font-heading)] sm:text-xl">
              {movie.title}
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
              Select your seats below
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="Close seat selection"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content (scrollable) */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6">
          {/* Screen */}
          <div className="mb-8 flex flex-col items-center">
            <div className="relative mb-2 h-2 w-3/4 max-w-xs overflow-hidden rounded-t-full bg-gradient-to-b from-seat-selected/60 to-seat-selected/10 sm:w-2/3" />
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Monitor className="h-3.5 w-3.5" />
              <span className="uppercase tracking-wider">Screen</span>
            </div>
          </div>

          {/* Seat Grid */}
          <div className="mx-auto max-w-lg space-y-2">
            {ROWS.map((row) => (
              <div key={row} className="flex items-center gap-2">
                <span className="w-5 text-center text-xs font-semibold text-muted-foreground">
                  {row}
                </span>
                <div className="flex flex-1 justify-center gap-1 sm:gap-1.5">
                  {seats
                    .filter((s) => s.row === row)
                    .map((seat, idx) => (
                      <span key={seat.id} className="contents">
                        {/* Aisle gap */}
                        {idx === 3 && <span className="w-2 sm:w-4" />}
                        {idx === 9 && <span className="w-2 sm:w-4" />}
                        <button
                          onClick={() => toggleSeat(seat.id)}
                          disabled={seat.status === "occupied"}
                          className={`flex h-6 w-6 items-center justify-center rounded-md border text-[9px] font-medium transition-all sm:h-7 sm:w-7 sm:rounded-lg sm:text-[10px] ${getSeatColor(
                            seat.status
                          )}`}
                          aria-label={`Seat ${seat.row}${seat.number} - ${seat.status}`}
                          title={`${seat.row}${seat.number} - $${seat.price}`}
                        >
                          {seat.number}
                        </button>
                      </span>
                    ))}
                </div>
                <span className="w-5 text-center text-xs font-semibold text-muted-foreground">
                  {row}
                </span>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded-md border border-muted-foreground/30 bg-secondary" />
              <span className="text-xs text-muted-foreground">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded-md border border-seat-selected bg-seat-selected shadow-sm shadow-seat-selected/30" />
              <span className="text-xs text-muted-foreground">Selected</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded-md border border-seat-occupied/40 bg-seat-occupied" />
              <span className="text-xs text-muted-foreground">Occupied</span>
            </div>
          </div>

          {/* Price Tiers */}
          <div className="mt-4 rounded-lg border border-border bg-secondary/50 p-3">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Info className="h-3.5 w-3.5" />
              <span className="font-medium">Price tiers:</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
              <span>
                Rows A-B:{" "}
                <span className="font-semibold text-foreground">$150</span>
              </span>
              <span>
                Rows C-D:{" "}
                <span className="font-semibold text-foreground">$200</span>
              </span>
              <span>
                Rows E-F:{" "}
                <span className="font-semibold text-foreground">$250</span>
              </span>
              <span>
                Rows G-H:{" "}
                <span className="font-semibold text-foreground">$300</span>
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-border bg-secondary/30 px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              {selectedSeats.length > 0 ? (
                <>
                  <p className="text-xs text-muted-foreground">
                    {selectedSeats.length} seat{selectedSeats.length > 1 ? "s" : ""} selected:{" "}
                    <span className="font-medium text-foreground">
                      {selectedSeats.map((s) => `${s.row}${s.number}`).join(", ")}
                    </span>
                  </p>
                  <p className="mt-0.5 text-lg font-bold text-foreground font-[family-name:var(--font-heading)]">
                    Total: ${totalPrice}
                  </p>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Click on available seats to select
                </p>
              )}
            </div>
            <button
              disabled={selectedSeats.length === 0}
              className="rounded-lg bg-seat-selected px-8 py-2.5 text-sm font-semibold text-seat-selected-foreground transition-all hover:bg-seat-selected/90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Proceed to Pay
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
