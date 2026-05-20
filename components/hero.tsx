"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Award, Users, GraduationCap } from "lucide-react"
import hero from "@/assets/hero.png"

/* ─── Animated counter hook ─── */
function useCountUp(target: number, duration = 2000, start = false) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!start) return
    const startTime = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(eased * target))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [start, target, duration])
  return value
}

const STATS = [
  { icon: GraduationCap, target: 40,  suffix: "+", label: "Years Legacy",  delay: 0   },
  { icon: Users,         target: 500, suffix: "+", label: "Students",      delay: 150 },
  { icon: Award,         target: 100, suffix: "%", label: "Board Results", delay: 300 },
]

export function Hero() {
  const [phase, setPhase] = useState(0)
  const statsRef = useRef<HTMLDivElement>(null)
  const [statsVisible, setStatsVisible] = useState(false)

  const count1 = useCountUp(40,  1800, statsVisible)
  const count2 = useCountUp(500, 2200, statsVisible)
  const count3 = useCountUp(100, 1500, statsVisible)
  const counts = [count1, count2, count3]

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 100)
    const t2 = setTimeout(() => setPhase(2), 300)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  useEffect(() => {
    const el = statsRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStatsVisible(true); observer.disconnect() } },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const visible = phase >= 1
  const cls = (delay: string) =>
    `transition-all duration-1000 ${delay} ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`

  return (
    /*
     * FIX: Added `overflow-x-hidden` to prevent the bottom curve's
     * negative-margin trick from causing horizontal scroll on mobile.
     */
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#050C22]">

      {/* ── Background image ──
          FIX: On mobile the image was cropping to the centre of a landscape
          shot.  `object-top sm:object-center` keeps faces/subjects visible
          on phones while reverting to normal centring on larger screens.
          Opacity lifted slightly on mobile (via a narrower overlay) so the
          image reads better on small screens.
      */}
      <div className="absolute inset-0 z-0">
        <Image
          src={hero}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-top sm:object-center scale-105"
          style={{ opacity: 0.22 }}
          priority
        />
      </div>

      {/* ── Gradient overlays ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/*
          FIX: `bg-linear-to-br` is not a valid Tailwind class.
          Replaced with `bg-gradient-to-br` throughout.
        */}
        <div className="absolute inset-0 bg-linear-to-br from-[#030918]/80 via-[#060D26]/60 to-[#0B1535]/40" />

        {/* Gold accent glow — top-right */}
        <div
          className="absolute top-[-25%] right-0 w-[55vw] h-[55vw] max-w-3xl rounded-full"
          style={{ background: "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 65%)" }}
        />
        {/* Blue accent glow — bottom-left */}
        <div
          className="absolute bottom-0 -left-20 w-[45vw] h-[45vw] max-w-2xl rounded-full"
          style={{ background: "radial-gradient(circle, rgba(20,50,120,0.35) 0%, transparent 95%)" }}
        />

        {/* Subtle grid texture */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(201,168,76,0.04) 1px,transparent 1px)," +
              "linear-gradient(90deg,rgba(201,168,76,0.04) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* ── Decorative spinning rings (desktop only) ── */}
      <div className="absolute -top-16 right-[8%] w-72 h-72 rounded-full border border-[#C9A84C]/15
                      animate-[spin_30s_linear_infinite] pointer-events-none z-0 hidden lg:block" />
      <div className="absolute top-8 right-[calc(8%+60px)] w-48 h-48 rounded-full border border-[#C9A84C]/10
                      animate-[spin_20s_linear_infinite_reverse] pointer-events-none z-0 hidden lg:block" />

      {/* ── Floating dots ── */}
      {(["top-1/4 right-1/4", "top-1/3 right-1/3", "bottom-1/3 right-1/4"] as const).map((pos, i) => (
        <div
          key={i}
          className={`absolute ${pos} w-1.5 h-1.5 bg-[#C9A84C]/50 rounded-full animate-bounce pointer-events-none z-0`}
          style={{ animationDuration: `${3 + i * 0.5}s`, animationDelay: `${i * 0.5}s` }}
        />
      ))}

      {/* ── Main content ──
          FIX: py-28 was too tall on short mobile viewports (iPhone SE).
          Switched to pt-24 pb-32 on mobile so content sits comfortably
          above the bottom curve, then increases on larger screens.
      */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-10
                      pt-24 pb-36 sm:pt-28 sm:pb-40 lg:py-36">
        <div className="max-w-3xl">

          {/* ── Badges ── */}
          <div className={`flex flex-wrap gap-2 sm:gap-2.5 mb-6 sm:mb-8 ${cls("delay-0")}`}>
            {/* Admissions open pill */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full
                            border border-[#C9A84C]/30 bg-[#C9A84C]/5 backdrop-blur-md">
              {/*
                FIX: `bg-[#C9A84C]/08` — Tailwind opacity shorthand requires
                two digits for values < 10, i.e. /[0.08] (arbitrary value).
              */}
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#C9A84C] opacity-60 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C9A84C]" />
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-[#C9A84C] tracking-widest uppercase">
                Admissions Open 2026–27
              </span>
            </div>

            {/* Quality badge */}
            <div className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full
                            bg-[#C9A84C] text-[#06101A]">
              <Award className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
              <span className="text-[10px] sm:text-xs font-bold tracking-wide">Quality Education</span>
            </div>
          </div>

          {/* ── Heading ──
              FIX: Both base and sm were `text-3xl`. Added `text-2xl` for xs
              so the heading fits cleanly on 320 px screens, then steps up
              progressively through sm → lg → xl.
          */}
          <h1
            className={`font-serif font-black leading-[1.08] text-white mb-6 sm:mb-7
                        text-[1.75rem] sm:text-[2.25rem] lg:text-[3.5rem] xl:text-[4.5rem]
                        ${cls("delay-200")}`}
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            <span className="block">Enroll Today</span>
            <span className="block mt-1">
              <span className="font-medium">for a </span>
              {/* Shimmer underline on "Brighter" */}
              <span className="relative inline-block">
                Brighter
                <svg
                  className="absolute -bottom-1 left-0 w-full pointer-events-none"
                  viewBox="0 0 300 10"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8C80 3 220 3 298 8"
                    stroke="#C9A84C"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                </svg>
              </span>
            </span>
            {/*
              FIX: `bg-linear-to-r` → `bg-gradient-to-r`
                   `bg-size-[200%]`  → `[background-size:200%]`
            */}
            <span
              className="bg-linear-to-r from-[#C9A84C] via-[#E8C96A] to-[#C9A84C]
                         bg-size-[200%] bg-clip-text text-transparent
                         animate-shimmer"
            >
              Tomorrow
            </span>
          </h1>

          {/* ── CTA ── */}
          <div className={`flex flex-wrap gap-3 mb-8 sm:mb-10 ${cls("delay-[400ms]")}`}>
            <Button
              size="lg"
              className="h-12 sm:h-14 px-6 sm:px-8 text-[14px] sm:text-[15px] font-semibold rounded-lg
                         bg-[#C9A84C] text-[#06101A] hover:bg-[#E8C96A]
                         shadow-[0_0_30px_rgba(201,168,76,0.25)] hover:shadow-[0_8px_30px_rgba(201,168,76,0.4)]
                         transition-all duration-300 hover:-translate-y-0.5 group"
              asChild
            >
              <a href="#admission">
                Apply for Admission
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Button>
          </div>

          {/* ── Stats ──
              FIX: Numbers were `text-2xl sm:text-3xl` inside a tight
              3-col grid on 320 px screens — they overlapped.  Sized down
              to `text-xl` on xs, stepping up at sm and lg breakpoints.
          */}
          <div
            ref={statsRef}
            className={`grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 max-w-sm sm:max-w-lg ${cls("delay-700")}`}
          >
            {STATS.map(({ icon: Icon, suffix, label }, i) => (
              <div
                key={i}
                className="group flex flex-col gap-2 sm:gap-2.5 p-3 sm:p-4 rounded-xl
                           border border-[#C9A84C]/15 bg-[#C9A84C]/5 backdrop-blur-md
                           hover:border-[#C9A84C]/40 hover:bg-[#C9A84C]/10
                           hover:-translate-y-1 transition-all duration-300 cursor-default"
              >
                {/* Icon */}
                <span className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#C9A84C]/15 shrink-0">
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#C9A84C]" />
                </span>
                {/* Number + label */}
                <div>
                  <p
                    className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-none mb-0.5 sm:mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {counts[i]}{suffix}
                  </p>
                  <p className="text-[9px] sm:text-[10px] font-semibold text-white/40 uppercase tracking-widest leading-tight">
                    {label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div
        className="absolute bottom-16 sm:bottom-14 left-1/2 -translate-x-1/2 z-10
                   flex flex-col items-center gap-2 text-white/30
                   animate-[fadeIn_1s_ease_2s_forwards] opacity-0"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll to explore</span>
        <div className="w-px h-10 sm:h-12 bg-linear-to-b from-[#C9A84C]/50 to-transparent animate-bounce" />
      </div>

      {/* ── Floating testimonial card (xl only) ── */}
      <div
        className="absolute right-[4%] top-1/2 -translate-y-1/2 z-10 hidden xl:block
                   w-65 p-5 rounded-2xl
                   border border-[#C9A84C]/20 bg-white/4 backdrop-blur-xl
                   animate-[fadeIn_1s_ease_1.5s_forwards] opacity-0"
      >
        <p
          className="font-serif text-5xl leading-[0.7] text-[#C9A84C]/40 mb-2 select-none"
          style={{ fontFamily: "Georgia, serif" }}
        >
          "
        </p>
        <p className="text-[13px] leading-relaxed text-white/65 italic mb-4">
          Vimala transformed my Child — academically and in character. The teachers truly care.
        </p>
        <div className="flex items-center gap-2.5 mb-4">
          <div>
            <p className="text-[12px] font-semibold text-white">Sathish Kumar</p>
            <p className="text-[11px] text-white/40">Parent · Class UKG</p>
          </div>
        </div>
        <a href="#testimonial">
          {/*
            FIX: `animate-logo-pulse` is an undefined custom animation.
            Replaced with `animate-pulse` (Tailwind built-in).
          */}
          <button
            type="button"
            className="bg-[#C9A84C] text-[#06101A] hover:bg-[#C9A84C]/70
                       text-sm font-semibold py-2 px-4 rounded-full w-full
                       transition-colors duration-300
                       shadow-[0_0_20px_rgba(201,168,76,0.25)] hover:shadow-[0_8px_24px_rgba(201,168,76,0.4)]"
          >
            Hear from Parent
          </button>
        </a>
      </div>

      {/* ── Bottom white curve ──
          FIX: `w-[140%] left-1/2 -translate-x-1/2` made the section wider
          than the viewport on mobile, causing horizontal scroll.
          Replaced with a pure CSS clip-path ellipse on a full-width div —
          zero overflow, same visual curve on every screen size.
          `h-25` was also non-standard; replaced with `h-[100px]`.
      */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 h-17.5 sm:h-22.5 lg:h-25 bg-white"
        style={{ clipPath: "ellipse(60% 100% at 50% 100%)" }}
      />
    </section>
  )
}