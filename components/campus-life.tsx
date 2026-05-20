"use client"

import { useState, useEffect, useRef } from "react"
import Image, { type StaticImageData } from "next/image"
import { X } from "lucide-react"

import lab from "@/assets/campuslife/lab.jpeg";
import sport from "@/assets/campuslife/sports.jpeg";
import sport2 from "@/assets/campuslife/sports2.jpeg";
import sport3 from "@/assets/campuslife/sports-3.jpeg";
import sport4 from "@/assets/campuslife/sports11.jpeg";
import sport5 from "@/assets/campuslife/sports6.jpeg";
import sport6 from "@/assets/campuslife/sports8.jpeg";
import campus from "@/assets/campuslife/campus.jpeg";
import campus2 from "@/assets/campuslife/campus2.jpeg";
import campus3 from "@/assets/campuslife/campus3.jpeg";
import events from "@/assets/campuslife/events.jpeg";
import events2 from "@/assets/campuslife/events2.jpeg";
import events3 from "@/assets/campuslife/events3.jpeg";
import events4 from "@/assets/campuslife/events4.jpeg";
import events5 from "@/assets/campuslife/event5.jpeg";
import events6 from "@/assets/campuslife/event4.jpeg";
import learning from "@/assets/campuslife/learning.jpeg";
import learning2 from "@/assets/campuslife/learning2.jpeg";
import learning3 from "@/assets/aboutImg1.jpeg";
import learning4 from "@/assets/aboutImg2.jpeg";
import learning5 from "@/assets/campuslife/classroom.jpeg";
import learning6 from "@/assets/campuslife/classroom2.jpeg";
import spiritual from "@/assets/campuslife/spiritual.jpeg";
import campus4 from "@/assets/campuslife/campus01.jpeg";
import campus5 from "@/assets/campuslife/campus02.jpeg";

const galleryImages = [
  {
    src: lab,
    alt: "Science lab experiment",
    category: "Labs",
  },
  {
    src: sport,
    alt: "Acheivement of Students in Sports",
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
    alt: "Playground for Kindergarden",
    category: "Sports",
  },
  {
    src: sport6,
    alt: "Cricket Match",
    category: "Sports",
  },
  {
    src: lab,
    alt: "Science lab experiment",
    category: "Labs",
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
    alt: "BlackThunder",
    category: "Events",
  },
  {
    src: events5,
    alt: "Prayer",
    category: "Spiritual",
  },
  {
    src: events6,
    alt: "Vaccination",
    category: "Events",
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
    alt: "Class Time",
    category: "Learning",
  },
  {
    src: learning6,
    alt: "Class Time",
    category: "Learning",
  },
  {
    src: spiritual,
    alt: "Spiritual activity",
    category: "Spiritual",
  },
  {
    src: campus4,
    alt: "Campus view",
    category: "Campus",
  },
  {
    src: campus5,
    alt: "Campus view",
    category: "Campus",
  },
  {
    src: spiritual,
    alt: "Spiritual activity",
    category: "Spiritual",
  },
  {
    src: spiritual,
    alt: "Spiritual activity",
    category: "Spiritual",
  },
]

const categories = [ "Learning","Campus", "Sports", "Labs", "Spiritual" ,"Events"]

export function CampusLife() {
  const [activeCategory, setActiveCategory] = useState("Learning")
  const [selectedImage, setSelectedImage] = useState<StaticImageData | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const filteredImages = activeCategory === "All"
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory)

  return (
    <section id="campus-life" className="py-20 md:py-28 bg-secondary/50" ref={sectionRef}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <span className="text-sm font-medium text-primary">Life at Vimala</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
            Campus Life & Gallery
          </h2>
          <p className="text-muted-foreground text-lg mt-4">
            Experience the vibrant life at our campus through these glimpses of daily activities.
          </p>
        </div>

        {/* Category Filters */}
        <div className={`flex flex-wrap justify-center gap-2 mb-10 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                  : "bg-card text-muted-foreground hover:bg-muted border border-border"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(image.src)}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer transition-all duration-700 ${
                index === 0 || index === 5 ? "md:col-span-2 md:row-span-2" : ""
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`relative ${index === 0 || index === 5 ? "h-64 md:h-full min-h-75" : "h-48 md:h-56"}`}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                  <span className="text-xs bg-primary/80 px-2 py-1 rounded-full">{image.category}</span>
                  <p className="text-sm font-medium mt-2">{image.alt}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-foreground/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-4 right-4 text-white hover:text-accent transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-8 w-8" />
            </button>
            <div className="relative w-full max-w-4xl h-[80vh]">
              <Image
                src={selectedImage}
                alt="Gallery image"
                fill
                className="object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
