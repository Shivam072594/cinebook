"use client"

import { Film, Twitter, Instagram, Youtube, Facebook } from "lucide-react"

const footerLinks = [
  {
    title: "Movies",
    links: ["Now Showing", "Coming Soon", "Exclusives", "Top Rated"],
  },
  {
    title: "Help",
    links: ["About Us", "Contact", "FAQs", "Terms of Use"],
  },
  {
    title: "Explore",
    links: ["Events", "Plays", "Sports", "Activities"],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-14">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <a href="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Film className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-foreground font-[family-name:var(--font-heading)]">
                CineBook
              </span>
            </a>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              Your one-stop destination for booking movie tickets, events, and
              live shows.
            </p>
            <div className="flex gap-3">
              {[Twitter, Instagram, Youtube, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  aria-label={`Social media link ${i + 1}`}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
                {group.title}
              </h4>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          <p>{'2026 CineBook. All rights reserved. Built with Next.js & Tailwind CSS.'}</p>
        </div>
      </div>
    </footer>
  )
}
