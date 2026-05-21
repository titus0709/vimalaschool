"use client"

import Image from "next/image"
import { Cross, Heart, BookOpen, Sparkles, Users, Award } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import img1 from "@/assets/aboutImg1.jpeg"
import img2 from "@/assets/aboutImg2.jpeg"
import img3 from "@/assets/aboutImg3.jpeg"
import img4 from "@/assets/aboutImg4.jpeg"

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])
  return { ref, inView }
}

const stats = [
  { value: "40+", label: "Years of Excellence" },
  { value: "2K+", label: "Alumni Worldwide" },
  { value: "100%", label: "Board Pass Rate" },
]

const values = [
  {
    icon: Cross,
    title: "Life Values",
    desc: "Christ-centered education that shapes moral character and spiritual depth.",
    color: "from-rose-500 to-pink-600",
    bg: "bg-rose-100",
    iconColor: "text-rose-600",
  },
  {
    icon: BookOpen,
    title: "Academic Excellence",
    desc: "Rigorous curriculum designed to ignite curiosity and intellectual mastery.",
    color: "from-blue-500 to-indigo-600",
    bg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    icon: Heart,
    title: "Holistic Growth",
    desc: "Developing the whole child — mind, body, and spirit in harmony.",
    color: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
]

export function About() {
  const { ref: sectionRef, inView } = useInView()
  const [activeValue, setActiveValue] = useState<number | null>(null)

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative pt-16 pb-20 md:pt-24 md:pb-36 overflow-hidden bg-white -mt-px border-none outline-none"
    >
      {/* Top flush cover — eliminates any subpixel seam from the section above */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-white" />

      {/* Bottom-only gradient fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 bg-linear-to-t from-primary/8 via-primary/4 to-transparent" />

      {/* Subtle bottom corner glows */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 bg-rose-100/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl translate-y-1/2 translate-x-1/3" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section label */}
        <div
          className={`flex justify-center mb-12 md:mb-16 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-5 py-2 rounded-full text-sm font-semibold tracking-wide uppercase border border-primary/20">
            <Sparkles className="h-3.5 w-3.5" />
            About Our School
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── Left: Image Mosaic ── */}
          <div
            className={`relative transition-all duration-1000 ease-out ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            {/* Dot pattern bg */}
            <div className="absolute inset-0 -m-4 rounded-3xl bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.04)_1px,transparent_0)] bg-size-[24px_24px]" />

            {/* Mosaic grid — extra right padding on md+ to make room for the stats strip */}
            <div className="relative grid grid-cols-2 gap-3 sm:gap-4 pb-10 sm:pb-12 md:mr-28 lg:mr-32">
              {/* Column 1 */}
              <div className="space-y-3 sm:space-y-4">
                <div className="relative h-44 xs:h-52 sm:h-64 md:h-72 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/5 group">
                  <Image
                    src={img1.src}
                    alt="Students studying"
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="relative h-28 xs:h-32 sm:h-40 md:h-44 rounded-2xl overflow-hidden shadow-xl ring-1 ring-black/5 group">
                  <Image
                    src={img4.src}
                    alt="Teacher with students"
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>

              {/* Column 2 — offset down */}
              <div className="pt-8 sm:pt-10 space-y-3 sm:space-y-4">
                <div className="relative h-28 xs:h-32 sm:h-40 md:h-44 rounded-2xl overflow-hidden shadow-xl ring-1 ring-black/5 group">
                  <Image
                    src={img2.src}
                    alt="Graduation ceremony"
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="relative h-44 xs:h-52 sm:h-64 md:h-72 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/5 group">
                  <Image
                    src={img3.src}
                    alt="Library"
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            </div>

            {/* Floating Est. badge — centered below mosaic */}
            <div
              className={`absolute bottom-40 left-1/2 -translate-x-1/2 z-10 transition-all duration-700 delay-500 lg:absolute lg:bottom-0 lg:left-1/2${
                inView ? "opacity-100 scale-100" : "opacity-0 scale-75"
              }`}
            >
              <div className="relative bg-white/70 rounded-2xl px-5 py-3 shadow-2xl ring-1 ring-black/5 flex items-center gap-3 whitespace-nowrap">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary flex items-center justify-center shrink-0">
                  <Award className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground leading-none mb-0.5">Established</p>
                  <p className="font-bold text-base sm:text-lg leading-none text-foreground">1985</p>
                </div>
              </div>
            </div>

            {/* Stats strip — absolutely positioned on md+, inline row on small screens */}
            {/* Mobile/tablet: horizontal strip below the mosaic */}
            <div
              className={`
                mt-16 flex flex-row justify-center gap-3 md:hidden
                transition-all duration-700 delay-300
                ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
              `}
            >
              {stats.map((s, i) => (
                <div
                  key={i}
                  className="bg-white/90 rounded-xl px-4 py-3 shadow-lg ring-1 ring-black/5 text-center flex-1 max-w-27.5"
                >
                  <p className="font-bold text-lg text-primary leading-none">{s.value}</p>
                  <p className="text-[11px] text-muted-foreground mt-1 leading-tight">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Desktop: vertical strip on the right edge */}
            <div
              className={`
                hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 flex-col gap-3
                transition-all duration-700 delay-300
                ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}
              `}
            >
              {stats.map((s, i) => (
                <div
                  key={i}
                  className="bg-white/80 rounded-xl px-4 py-3 shadow-lg ring-1 ring-black/5 text-center w-28"
                >
                  <p className="font-bold text-xl text-primary leading-none">{s.value}</p>
                  <p className="text-[11px] text-muted-foreground mt-1 leading-tight">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Content ── */}
          <div
            className={`space-y-8 transition-all duration-1000 ease-out delay-200 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1] tracking-tight">
                Empowering{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-primary">Minds,</span>
                  <span className="absolute bottom-1 left-0 right-0 h-3 bg-primary/15 rounded-full z-0" />
                </span>
                <br />
                Shaping{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">Futures.</span>
                  <span className="absolute bottom-1 left-0 right-0 h-3 bg-amber-200/60 rounded-full z-0" />
                </span>
              </h2>
            </div>

            <div className="space-y-4">
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                For over <strong className="font-semibold text-foreground">Four decades</strong>, Vimala School has been a beacon of quality education rooted in Christian values — nurturing not just academic excellence, but the complete development of every child: spiritually, morally, and intellectually.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                Our dedicated faculty, state-of-the-art facilities, and a curriculum crafted for holistic growth ensure every student graduates as a confident, compassionate, and responsible citizen ready to make a positive impact on the world.
              </p>
            </div>

            {/* Values cards */}
            <div className="grid grid-cols-1 xs:grid-cols-3 sm:grid-cols-3 gap-3 sm:gap-4 pt-2">
              {values.map((v, i) => {
                const Icon = v.icon
                const isActive = activeValue === i
                return (
                  <div
                    key={i}
                    onMouseEnter={() => setActiveValue(i)}
                    onMouseLeave={() => setActiveValue(null)}
                    className={`
                      relative group cursor-default rounded-2xl border p-4 sm:p-5 flex flex-col gap-3
                      transition-all duration-300 ease-out overflow-hidden
                      ${isActive
                        ? "border-primary/30 shadow-xl -translate-y-1 bg-white"
                        : "border-border bg-white hover:border-primary/20 hover:shadow-lg hover:-translate-y-0.5"
                      }
                    `}
                  >
                    <div
                      className={`absolute inset-0 bg-linear-to-br ${v.color} opacity-20 transition-opacity duration-300`}
                    />
                    <div
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl ${v.bg} flex items-center justify-center transition-transform duration-300 ${
                        isActive ? "scale-110" : ""
                      }`}
                    >
                      <Icon className={`h-4 w-4 sm:h-5 sm:w-5 ${v.iconColor}`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm">{v.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                        {v.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* CTA strip */}
            <div
              className={`flex items-center gap-4 pt-2 transition-all duration-700 delay-500 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-linear-to-br from-primary/20 to-primary/40 ring-2 ring-white flex items-center justify-center"
                    >
                      <Users className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-primary" />
                    </div>
                  ))}
                </div>
                <span>Join 3000+ alumni</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}