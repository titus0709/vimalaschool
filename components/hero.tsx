"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Award, Users, GraduationCap, Shield, Star, CheckCircle2 } from "lucide-react"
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

const TRUST_ITEMS = [
  { icon: CheckCircle2, label: "Govt Recognized" },
  { icon: Shield,       label: "Safe Campus" },
  { icon: Star,         label: "Award Winning" },
  { icon: Award,        label: "Quality Education" },
]

const STATS = [
  { icon: GraduationCap, target: 40,   suffix: "+", label: "Years Legacy",   delay: 0 },
  { icon: Users,          target: 500, suffix: "+", label: "Students",       delay: 150 },
  { icon: Award,          target: 100,  suffix: "%", label: "Board Results",  delay: 300 },
]

export function Hero() {
  const [phase, setPhase] = useState(0)   // 0 = hidden, 1 = visible, 2 = stats counting
  const statsRef = useRef<HTMLDivElement>(null)
  const [statsVisible, setStatsVisible] = useState(false)

  const count1 = useCountUp(40,   1800, statsVisible)
  const count2 = useCountUp(500,  2200, statsVisible)
  const count3 = useCountUp(100,  1500, statsVisible)
  const counts = [count1, count2, count3]

  useEffect(() => {
    /* Stagger entry animation */
    const t1 = setTimeout(() => setPhase(1), 100)
    const t2 = setTimeout(() => setPhase(2), 300)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  /* Trigger stat counters when stats scroll into view */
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
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#050C22]">

      {/* ── Background image ── */}
      <div className="absolute inset-0 z-0 ">
        <Image src={hero} alt="" fill className="object-cover scale-105 opacity-20 " priority />
      </div>

      {/* ── Multi-layer gradient ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-linear-to-br from-[#030918]/408 via-[#060D26]/10 to-[#0B1535]/10" />
        {/* Gold accent glows */}
        <div className="absolute -top-1/4 right-0 w-[55vw] h-[55vw] max-w-3xl max-h-3xl rounded-full"
             style={{ background: "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 65%)" }} />
        <div className="absolute bottom-0 -left-20 w-[45vw] h-[45vw] max-w-2xl rounded-full"
             style={{ background: "radial-gradient(circle, rgba(20,50,120,0.35) 0%, transparent 95%)" }} />
        {/* Grid texture */}
        <div className="absolute inset-0 opacity-40 "
             style={{
               backgroundImage:
                 "linear-gradient(rgba(201,168,76,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,0.04) 1px,transparent 1px)",
               backgroundSize: "60px 60px",
             }} />
      </div>

      {/* ── Decorative geometric rings ── */}
      <div className="absolute -top-15 right-[8%] w-72 h-72 rounded-full border border-[#C9A84C]/15
                      animate-[spin_30s_linear_infinite] pointer-events-none z-0 hidden lg:block" />
      <div className="absolute top-7.5 right-[calc(8%+60px)] w-48 h-48 rounded-full border border-[#C9A84C]/10
                      animate-[spin_20s_linear_infinite_reverse] pointer-events-none z-0 hidden lg:block" />

      {/* ── Floating dots ── */}
      {["top-1/4 right-1/4 delay-0", "top-1/3 right-1/3 delay-500", "bottom-1/3 right-1/4 delay-1000"].map((pos, i) => (
        <div key={i} className={`absolute ${pos} w-1.5 h-1.5 bg-[#C9A84C]/50 rounded-full animate-bounce pointer-events-none z-0`}
             style={{ animationDuration: `${3 + i * 0.5}s`, animationDelay: `${i * 0.5}s` }} />
      ))}

      {/* ── Main content ── */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-10 py-28 lg:py-36">
        <div className="max-w-3xl">

          {/* Badges */}
          <div className={`flex flex-wrap gap-2.5 mb-8 ${cls("delay-0")}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full
                            border border-[#C9A84C]/30 bg-[#C9A84C]/08 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#C9A84C] opacity-60 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C9A84C]" />
              </span>
              <span className="text-xs font-semibold text-[#C9A84C] tracking-widest uppercase">Admissions Open 2026–27</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full
                            bg-[#C9A84C] text-[#06101A]">
              <Award className="h-3.5 w-3.5" />
              <span className="text-xs font-bold tracking-wide">Quality Education</span>
            </div>
          </div>

          {/* Heading */}
          <h1 className={`font-serif text-3xl sm:text-3xl lg:text-[3.5rem] xl:text-[4.5rem]
                          font-black leading-[1.05] text-white mb-7 ${cls("delay-200")}`}
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            <span className="block">Enroll Today</span>
            <span className="block mt-1">
              <span className="font-medium">
                for a
              </span>
              {/* Shimmer gradient on "Faith" */}
              {" "}
              <span className="relative inline-block">
                Brighter
                <svg className="absolute -bottom-1 left-0 w-full pointer-events-none" viewBox="0 0 300 10" fill="none" aria-hidden="true">
                  <path d="M2 8C80 3 220 3 298 8" stroke="#C9A84C" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
                </svg>
              </span>
            </span>
            <span className="bg-linear-to-r from-[#C9A84C] via-[#E8C96A] to-[#C9A84C]
                               bg-size-[200%] bg-clip-text text-transparent
                               animate-shimmer">Tomorrow</span>
          </h1>

          {/* Subtitle */}
          {/* <p className={`text-lg sm:text-xl text-white/60 max-w-2xl leading-relaxed mb-10 font-light ${cls("delay-300")}`}>
            At{" "}
            <strong className="text-white/90 font-medium">Vimala Convent School</strong>
            , we blend academic excellence with Christian values to shape tomorrow&apos;s leaders with{" "}
            <em className="not-italic text-[#C9A84C]/80">wisdom, compassion, and integrity</em>.
          </p> */}

          {/* CTA buttons */}
          <div className={`flex flex-wrap gap-3 mb-10 ${cls("delay-[400ms]")}`}>
            <Button
              size="lg"
              className="h-14 px-8 text-[15px] font-semibold rounded-lg
                         bg-[#C9A84C] text-[#06101A] hover:bg-[#E8C96A]
                         shadow-[0_0_30px_rgba(201,168,76,0.25)] hover:shadow-[0_8px_30px_rgba(201,168,76,0.4)]
                         transition-all duration-300 hover:-translate-y-0.5 group"
              asChild
            >
              <a href="#admission">
                Apply for Admission
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Button>

            {/* <Button
              size="lg"
              variant="ghost"
              className="h-14 px-6 text-[15px] font-medium rounded-lg
                         border border-white/20 bg-white/5 backdrop-blur-sm text-white
                         hover:bg-white/10 hover:border-white/35 hover:-translate-y-0.5
                         transition-all duration-300 group"
              asChild
            >
              
              <a href="#about" className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center
                                 ">
                  <Play className="h-3.5 w-3.5 ml-0.5 fill-white text-white" />
                </span>
                Watch Our Story
              </a>
            </Button> */}
          </div>

          {/* Trust strip */}
          {/* <div className={`flex flex-wrap items-center gap-4 sm:gap-6 mb-10
                          px-5 py-4 rounded-xl border border-[#C9A84C]/15 bg-white/[0.03] backdrop-blur-md
                          max-w-lg ${cls("delay-500")}`}>
            {TRUST_ITEMS.map(({ icon: Icon, label }, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="flex items-center justify-center w-7 h-7 rounded-md bg-[#C9A84C]/12">
                  <Icon className="h-3.5 w-3.5 text-[#C9A84C]" />
                </span>
                <span className="text-[11px] font-medium text-white/50 tracking-wide">{label}</span>
                {i < TRUST_ITEMS.length - 1 && (
                  <span className="hidden sm:block w-px h-5 bg-white/10 ml-2" />
                )}
              </div>
            ))}
          </div> */}

          {/* Stats */}
          <div
            ref={statsRef}
            className={`grid grid-cols-3 gap-3 sm:gap-4 max-w-lg ${cls("delay-700")}`}
          >
            {STATS.map(({ icon: Icon, suffix, label }, i) => (
              <div
                key={i}
                className="group flex flex-col gap-2.5 p-4 rounded-xl
                           border border-[#C9A84C]/15 bg-[#C9A84C]/05 backdrop-blur-md
                           hover:border-[#C9A84C]/40 hover:bg-[#C9A84C]/10
                           hover:-translate-y-1 transition-all duration-300 cursor-default"
              >
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#C9A84C]/15">
                  <Icon className="h-4 w-4 text-[#C9A84C]" />
                </span>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-white leading-none mb-1"
                     style={{ fontFamily: "'Playfair Display', serif" }}>
                    {counts[i]}{suffix}
                  </p>
                  <p className="text-[10px] font-semibold text-white/40 uppercase tracking-widest">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div className="absolute bottom-14 left-1/2 -translate-x-1/2 z-10
                      flex flex-col items-center gap-2 text-white/30 animate-[fadeIn_1s_ease_2s_forwards] opacity-0">
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll to explore</span>
        <div className="w-px h-12 bg-linear-to-b from-[#C9A84C]/50 to-transparent animate-bounce" />
      </div>

      {/* ── Floating testimonial card (large screens) ── */}
      <div className="absolute right-[4%] top-1/2 -translate-y-1/2 z-10 hidden xl:block
                      w-65 p-5 rounded-2xl
                      border border-[#C9A84C]/20 bg-white/4 backdrop-blur-xl
                      animate-[fadeIn_1s_ease_1.5s_forwards] opacity-0">
        <p className="font-serif text-5xl leading-[0.7] text-[#C9A84C]/40 mb-2 select-none"
           style={{ fontFamily: "Georgia, serif" }}>"</p>
        <p className="text-[13px] leading-relaxed text-white/65 italic mb-4">
          Vimala transformed my Child — academically and in character. The teachers truly care.
        </p>
        <div className="flex items-center gap-2.5">
          
          <div>
            <p className="text-[12px] font-semibold text-white">Sathish Kumar</p>
            <p className="text-[11px] text-white/40">Parent · Class UKG</p>
          </div>
        </div>
        <a href="#testimonial" >
          <button type="button" className="bg-[#C9A84C] text-[#06101A] hover:bg-[#C9A84C]/70 text-sm font-semibold py-2 px-4 rounded-full transition-colors duration-300 mt-4 p-6 shadow-[0_0_30px_rgba(201,168,76,0.25)] hover:shadow-[0_8px_30px_rgba(201,168,76,0.4)] animate-logo-pulse" >
            Hear from Parent
          </button>
        </a>
      </div>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10
                      w-[140%] h-25 sm:h-20 lg:h-25
                      bg-white rounded-t-[50%]" />
                     

    </section>
  )
}