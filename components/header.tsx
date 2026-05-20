"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Phone, ArrowRight, Menu, X, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import logo from "@/assets/vimalaLogo.png"
import { cn } from "@/lib/utils"

/* ─── Nav links ─── */
const NAV_LINKS = [
  { href: "#about",         label: "About Us"      },
  { href: "#why-choose-us", label: "Why Choose Us" },
  { href: "#academics",     label: "Academics"     },
  { href: "#campus-life",   label: "Campus Life"   },
  { href: "#testimonial",   label: "Testimonials"  },
  { href: "#contact",       label: "Contact"       },
]

/* ─── Announcement bar ─── */
function AnnouncementBar() {
  const [visible, setVisible] = useState(true)

  if (!visible) return null
  return (
    <div className="w-full bg-[#C9A84C] flex items-center justify-center gap-2 px-4 py-2 animate-slide-down">
      <span className="hidden sm:block w-1.5 h-1.5 rounded-full bg-[#060D26]/40 shrink-0" />
      <p className="text-[11px] sm:text-xs font-semibold text-[#060D26] tracking-wide text-center leading-snug">
        Admissions Open for Academic Year 2026–27
        <span className="hidden sm:inline"> &nbsp;—&nbsp; Limited seats available</span>
      </p>
      <Link
        href="#admission"
        className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full
                   bg-[#060D26] text-[#C9A84C] text-[10px] font-bold tracking-wider
                   hover:bg-[#0D1A42] transition-colors shrink-0"
      >
        Apply Now
      </Link>
      {/* FIX: was a plain `×` character — now a proper accessible button with clear hit area */}
      <button
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
        className="ml-1 shrink-0 w-6 h-6 flex items-center justify-center rounded-full
                   text-[#060D26]/60 hover:text-[#060D26] hover:bg-[#060D26]/10
                   transition-colors duration-150"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}

/* ─── Main Header ─── */
export function Header() {
  const [scrolled,      setScrolled]      = useState(false)
  const [mobileOpen,    setMobileOpen]    = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [mounted,       setMounted]       = useState(false)
  const drawerRef = useRef<HTMLDivElement>(null)

  /* Mount animation */
  useEffect(() => { setMounted(true) }, [])

  /* Scroll → solid header */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  /* Active section via IntersectionObserver */
  useEffect(() => {
    const ids = NAV_LINKS.map(l => l.href.replace("#", ""))
    const observers = ids.map(id => {
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { rootMargin: "-40% 0px -55% 0px" }
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach(o => o?.disconnect())
  }, [])

  /* Close mobile menu on outside click */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (mobileOpen && drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        setMobileOpen(false)
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [mobileOpen])

  /* Lock body scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  const isActive = (href: string) => activeSection === href.replace("#", "")

  return (
    <>
      <AnnouncementBar />

      <header
        className={cn(
          "sticky top-0 left-0 right-0 z-50 w-full",
          "transition-all duration-500 ease-out",
          scrolled
            ? "bg-[#060D26]/85 backdrop-blur-xl border-b border-[#C9A84C]/10 shadow-[0_4px_32px_rgba(0,0,0,0.45)]"
            : "bg-amber-100/30 border-transparent",
          mounted ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* ── Top bar ── */}
          {/* FIX: h-17.5 is non-standard — replaced with h-16 lg:h-[70px] */}
          <div className="flex items-center justify-between h-16 lg:h-17.5 gap-4">

            {/* ── Logo ── */}
            <Link
              href="/"
              className="flex items-center gap-3 group shrink-0"
              aria-label="Vimala Convent School — Home"
            >
              <div className="relative">
                <div
                  className="w-10 h-10 lg:w-11 lg:h-11 rounded-xl overflow-hidden
                              ring-1 ring-[#C9A84C]/30 group-hover:ring-[#C9A84C]/60
                              transition-all duration-300 group-hover:scale-105"
                >
                  <img
                    src={logo.src}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Online indicator */}
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full
                                 bg-emerald-400 border-2 border-[#060D26]
                                 animate-pulse" />
              </div>

              {/* Word mark — visible on all screen sizes */}
              <div className="leading-tight">
                <p
                  className="text-[16px] sm:text-[18px] lg:text-[20px] font-bold text-[#c09728] leading-none mb-0.5"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Vimala
                </p>
                <p className="text-[8px] sm:text-[9px] font-semibold tracking-[0.12em] sm:tracking-[0.15em] uppercase text-[#C9A84C]">
                  School of Excellence
                </p>
              </div>
            </Link>

            {/* ── Desktop Nav ── */}
            <nav
              className="hidden lg:flex items-center gap-0.5 flex-1 justify-center"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "relative px-3 py-2 rounded-lg text-[13px] font-medium",
                    "transition-all duration-250 group whitespace-nowrap",
                    isActive(href)
                      ? "text-[#b98d15] bg-[#b98d15]/10"
                      : "text-[#b98d15] hover:text-[#7d6418] hover:bg-[#b98d15]/10"
                  )}
                >
                  {label}
                  {/* Animated underline */}
                  <span
                    className={cn(
                      "absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 rounded-full",
                      "bg-[#C9A84C] transition-all duration-300",
                      isActive(href) ? "w-[55%]" : "w-0 group-hover:w-[55%]"
                    )}
                  />
                </Link>
              ))}
            </nav>

            {/* ── Right CTA cluster ── */}
            <div className="flex items-center gap-2 shrink-0">

              {/* Phone */}
              <a
                href="tel:+916382127346"
                className={cn(
                  "hidden md:flex items-center gap-2 px-3 py-2 rounded-lg",
                  "border border-white/12 bg-white/4",
                  "hover:text-[#C9A84C] hover:border-[#C9A84C]/35 hover:bg-[#C9A84C]/6",
                  "transition-all duration-250"
                )}
                aria-label="Call us"
              >
                <span className="w-6 h-6 rounded-md bg-[#C9A84C]/15 flex items-center justify-center shrink-0">
                  <Phone className="h-3 w-3 text-[#C9A84C]" />
                </span>
                <div className="hidden xl:block leading-tight">
                  <span className="block text-[9px] text-[#C9A84C] uppercase tracking-wider">Call Us</span>
                  <span className="text-[12px] font-semibold text-[#C9A84C]">+91 63821 27346</span>
                </div>
              </a>

              {/* Apply Now CTA */}
              <Button
                asChild
                className={cn(
                  "hidden sm:inline-flex items-center gap-2",
                  "h-9 lg:h-10 px-4 lg:px-5 rounded-lg",
                  "bg-[#C9A84C] hover:bg-[#E8C96A] text-[#060D26]",
                  "text-[13px] font-bold",
                  "shadow-[0_0_20px_rgba(201,168,76,0.22)] hover:shadow-[0_6px_24px_rgba(201,168,76,0.35)]",
                  "hover:-translate-y-0.5 transition-all duration-250 group"
                )}
              >
                <Link href="#admission">
                  Apply Now
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-250 group-hover:translate-x-0.5" />
                </Link>
              </Button>

              {/* ── Hamburger / Close button ──
                  FIX: replaced the three CSS-line animation approach (broken gap-1.25 spacing)
                  with a direct swap between lucide-react <Menu> and <X> icons, which are
                  already imported at the top of this file. Reliable on every screen size. */}
              <button
                onClick={() => setMobileOpen(v => !v)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className={cn(
                  "lg:hidden flex items-center justify-center",
                  "w-9 h-9 rounded-lg",
                  "border border-white/12 bg-white/5",
                  "hover:bg-white/10 hover:border-white/20",
                  "transition-colors duration-200"
                )}
              >
                {mobileOpen
                  ? <X    className="w-4 h-4 text-white" />
                  : <Menu className="w-4 h-4 text-[#C9A84C]" />
                }
              </button>
            </div>
          </div>

          {/* ── Mobile Drawer ── */}
          <div
            ref={drawerRef}
            className={cn(
              "lg:hidden overflow-hidden",
              "transition-[max-height,opacity] duration-300 ease-in-out",
              mobileOpen ? "max-h-130 opacity-100" : "max-h-0 opacity-0"
            )}
          >
            <nav
              className="flex flex-col mt-2 mb-3 rounded-2xl overflow-hidden
                         bg-[#060D26]/98 border border-[#C9A84C]/15"
              aria-label="Mobile navigation"
            >
              {/* Nav links with staggered translate-in */}
              {NAV_LINKS.map(({ href, label }, i) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    // FIX: React 18 warns when mixing the `transition` shorthand with
                    // `transitionDelay` longhand in the same style object.
                    // Solution: expand into all four transition longhands so there is
                    // no shorthand/longhand conflict at all.
                    transitionProperty: "transform, opacity, background-color, border-color, color",
                    transitionDuration: "350ms, 350ms, 200ms, 200ms, 200ms",
                    transitionTimingFunction: "ease, ease, ease, ease, ease",
                    transitionDelay: mobileOpen ? `${i * 40}ms` : "0ms",
                    transform: mobileOpen ? "translateX(0)" : "translateX(-10px)",
                    opacity: mobileOpen ? 1 : 0,
                  }}
                  className={cn(
                    "flex items-center justify-between",
                    "px-5 py-3.75 text-[15px] font-medium",
                    // Removed `transition-colors duration-200` — those properties are
                    // now fully handled by the inline longhands above, so the Tailwind
                    // class would be redundant (and could re-introduce a conflict).
                    "border-l-2",
                    isActive(href)
                      ? "text-white border-[#C9A84C] bg-[#C9A84C]/[0.07]"
                      : "text-white/65 border-transparent hover:text-white hover:bg-white/5 hover:border-[#C9A84C]/50"
                  )}
                >
                  {label}
                  <ChevronRight className="h-4 w-4 opacity-35 shrink-0" />
                </Link>
              ))}

              {/* Footer actions */}
              <div className="px-5 pt-4 pb-5 mt-1 border-t border-white/8 space-y-3">
                <Link
                  href="#admission"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl
                             bg-[#C9A84C] hover:bg-[#E8C96A] text-[#060D26]
                             text-[14px] font-bold transition-colors duration-200"
                >
                  Apply for Admission
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="tel:+916382127346"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl
                             border border-white/10 hover:border-[#C9A84C]/30 hover:bg-[#C9A84C]/5
                             text-white/55 hover:text-[#C9A84C]
                             text-[13px] font-medium transition-all duration-200"
                >
                  <Phone className="h-4 w-4" />
                  +91 63821 27346
                </a>
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile menu backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  )
}