"use client"

import { useState, useEffect, useRef } from "react"
import Image, { type StaticImageData } from "next/image"
import { X } from "lucide-react"

import lab from "@/assets/campuslife/lab.jpeg"

import sport from "@/assets/campuslife/karate.jpeg"
import sport2 from "@/assets/campuslife/karate2.jpeg"
import sport3 from "@/assets/campuslife/carrom.jpeg"
import sport4 from "@/assets/campuslife/chess.jpeg"
import sport5 from "@/assets/campuslife/kabbadi.jpeg"
import sport6 from "@/assets/campuslife/sports8.jpeg"

import campus from "@/assets/campuslife/campus.jpeg"
import campus2 from "@/assets/campuslife/campus2.jpeg"
import campus3 from "@/assets/campuslife/campus3.jpeg"
import events from "@/assets/campuslife/events.jpeg"
import events2 from "@/assets/campuslife/events2.jpeg"
import events3 from "@/assets/campuslife/events3.jpeg"
import events4 from "@/assets/campuslife/events4.jpeg"
import events5 from "@/assets/campuslife/event5.jpeg"
import events6 from "@/assets/campuslife/event4.jpeg"
import learning from "@/assets/campuslife/learning.jpeg"
import learning2 from "@/assets/campuslife/learning2.jpeg"
import learning3 from "@/assets/aboutImg1.jpeg"
import learning4 from "@/assets/aboutImg2.jpeg"
import learning5 from "@/assets/campuslife/classroom.jpeg"
import learning6 from "@/assets/campuslife/classroom2.jpeg"
import learning7 from "@/assets/campuslife/rank-holders.jpeg"


import spiritual from "@/assets/campuslife/spiritual.jpeg"
import campus4 from "@/assets/campuslife/campus01.jpeg"
import campus5 from "@/assets/campuslife/campus02.jpeg"
import arts from "@/assets/arts.jpeg";
import arts2 from "@/assets/arts2.jpeg";
import arts3 from "@/assets/arts3.jpeg";
import sslc from "@/assets/sslc.jpeg";
import hsc from "@/assets/hsc.jpeg";
import competition from "@/assets/campuslife/competiton.jpeg";
import competition2 from "@/assets/campuslife/competiton2.jpeg";
import competition3 from "@/assets/campuslife/competiton3.jpeg";


const galleryImages = [
  
  {
    src: competition,
    alt: "Wealth from Waste Competition",
    category: "Events",
  },
  {
    src: competition2,
    alt: "Wealth from Waste Competition",
    category: "Events",
  },
  {
    src: competition3,
    alt: "Wealth from Waste Competition",
    category: "Events",
  },
  {
    src: sport,
    alt: "Achievement of Students in Sports",
    category: "Sports",
  },
  {
    src: sport2,
    alt: "Karate Certificate",
    category: "Sports",
  },
  {
    src: lab,
    alt: "Science lab experiment",
    category: "Labs",
  },
  {
    src: sport,
    alt: "Achievement of Students in Sports",
    category: "Sports",
  },
  {
    src: sport2,
    alt: "Karate Certificate",
    category: "Sports",
  },
  {
    src: sport3,
    alt: "Chess Tournament",
    category: "Sports",
  },
  {
    src: sport4,
    alt: "Carrom Board Championship",
    category: "Sports",
  },
  {
    src: sport5,
    alt: "Playground for Kindergarten",
    category: "Sports",
  },
  {
    src: sport6,
    alt: "Cricket Match",
    category: "Sports",
  },
  {
    src: campus,
    alt: "Campus view",
    category: "Campus",
  },
  {
    src: campus2,
    alt: "Morning Assembly",
    category: "Campus",
  },
  {
    src: campus3,
    alt: "Campus view",
    category: "Campus",
  },
  {
    src: events2,
    alt: "Cultural event performance",
    category: "Events",
  },
  {
    src: events3,
    alt: "Health Checkup",
    category: "Events",
  },
  {
    src: events4,
    alt: "Science exhibition",
    category: "Events",
  },
  {
    src: events,
    alt: "BlackThunder Visit",
    category: "Events",
  },
  {
    src: arts,
    alt: "Arts competition",
    category: "Events",
  },
  {
    src: arts2,
    alt: "Arts competition",
    category: "Events",
  },
  {
    src: arts3,
    alt: "Arts competition",
    category: "Events",
  },
  {
    src: hsc,
    alt: "HSC Toppers",
    category: "Learning",
  },
  {
    src: sslc,
    alt: "SSLC Toppers",
    category: "Learning",
  },
  {
    src: events5,
    alt: "Prayer Session",
    category: "Spiritual",
  },
  {
    src: events6,
    alt: "Vaccination Program",
    category: "Events",
  },
   {
    src: learning7,
    alt: "Rank Holders",
    category: "Learning",
  },
  {
    src: learning,
    alt: "Learning environment",
    category: "Learning",
  },
  {
    src: learning2,
    alt: "Convocation",
    category: "Learning",
  },
  {
    src: learning3,
    alt: "Class Time",
    category: "Learning",
  },
  {
    src: learning4,
    alt: "Tests",
    category: "Learning",
  },
  {
    src: learning5,
    alt: "Interactive Classroom",
    category: "Learning",
  },
  {
    src: learning6,
    alt: "Class Activities",
    category: "Learning",
  },
 
  {
    src: spiritual,
    alt: "Spiritual Activity",
    category: "Spiritual",
  },
  {
    src: campus4,
    alt: "Campus Garden",
    category: "Campus",
  },
  {
    src: campus5,
    alt: "School Infrastructure",
    category: "Campus",
  },
]

const categories = [
  "Learning",
  "Campus",
  "Events",
  "Sports",
  "Labs",
  "Spiritual",
  
]

export function CampusLife() {
  const [activeCategory, setActiveCategory] =
    useState("Learning")

  const [selectedImage, setSelectedImage] =
    useState<StaticImageData | null>(null)

  const sectionRef = useRef<HTMLDivElement>(null)

  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      {
        threshold: 0.1,
      }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
  if (selectedImage) {
    // Disable background scroll
    document.body.style.overflow = "hidden";
    document.body.style.touchAction = "none";
  } else {
    // Re-enable scroll
    document.body.style.overflow = "auto";
    document.body.style.touchAction = "auto";
  }

  return () => {
    document.body.style.overflow = "auto";
    document.body.style.touchAction = "auto";
  };
}, [selectedImage]);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter(
          (img) => img.category === activeCategory
        )

  return (
    <section
      id="campus-life"
      ref={sectionRef}
      className="relative overflow-hidden bg-secondary/40 py-16 sm:py-20 lg:py-28"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-primary/5 blur-3xl sm:h-96 sm:w-96" />

        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl sm:h-96 sm:w-96" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-size-[22px_22px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`mx-auto mb-10 max-w-3xl text-center transition-all duration-700 sm:mb-14 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2">
            <span className="text-xs font-semibold text-primary sm:text-sm">
              Life at Vimala
            </span>
          </div>

          <h2 className="text-balance font-heading text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Campus Life & Gallery
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg">
            Experience the vibrant atmosphere of our campus through
            academics, sports, events, spirituality, and student life.
          </p>
        </div>

        {/* Category Filters */}
        <div
          className={`mb-10 flex flex-wrap items-center justify-center gap-3 transition-all duration-700 delay-200 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 hover:scale-105 sm:px-5 sm:text-sm ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                  : "border border-border bg-card text-muted-foreground hover:bg-muted"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Responsive Masonry Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredImages.map((image, index) => {
            const featured =
              index === 0 || index === 5

            return (
              <button
                key={index}
                onClick={() => setSelectedImage(image.src)}
                className={`group relative overflow-hidden rounded-2xl transition-all duration-700 hover:-translate-y-1 ${
                  featured
                    ? "sm:col-span-2 sm:row-span-2"
                    : ""
                } ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{
                  transitionDelay: `${index * 80}ms`,
                }}
              >
                <div
                  className={`relative overflow-hidden ${
                    featured
                      ? "h-70 sm:h-full sm:min-h-105"
                      : "h-65 sm:h-70"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                    <span className="inline-flex rounded-full bg-primary/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white sm:text-xs">
                      {image.category}
                    </span>

                    <p className="mt-3 text-sm font-medium leading-relaxed text-white sm:text-base">
                      {image.alt}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Lightbox */}
          {selectedImage && (
            <div
              className="fixed inset-0 z-999 flex touch-none items-center justify-center overflow-hidden bg-black/95 p-3 sm:p-4 backdrop-blur-sm"
              onClick={() => setSelectedImage(null)}
            >
              <div
                className="relative h-[78vh] w-full max-w-6xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Mobile/Desktop Close Button */}
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute right-3 top-3 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-black/80 sm:right-4 sm:top-4"
                  aria-label="Close image"
                >
                  <X className="h-6 w-6" />
                </button>

                {/* Image */}
                <Image
                  src={selectedImage}
                  alt="Gallery Image"
                  fill
                  className="object-contain rounded-xl"
                  priority
                />
              </div>
            </div>
          )}
      </div>
    </section>
  )
}