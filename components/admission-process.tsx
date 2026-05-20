"use client"

import { useEffect, useRef, useState } from "react"
import { FileText, UserCheck, ClipboardCheck, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const steps = [
  {
    step: 1,
    icon: FileText,
    title: "Submit Inquiry",
    description: "Fill out the online inquiry form or visit our admission office to express your interest.",
  },
  {
    step: 2,
    icon: UserCheck,
    title: "Entrance Assessment",
    description: "Schedule and complete the age-appropriate entrance assessment for your child.",
  },
  {
    step: 3,
    icon: ClipboardCheck,
    title: "Document Verification",
    description: "Submit required documents including birth certificate, previous school records, and photographs.",
  },
  {
    step: 4,
    icon: GraduationCap,
    title: "Welcome to Vimala!",
    description: "Complete fee payment, collect your ID and join the Vimala family.",
  },
]

export function AdmissionProcess() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="admission" className="py-20 md:py-28 bg-primary" ref={sectionRef}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-4">
            <span className="text-sm font-medium text-white">Simple Process</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight text-balance">
            Admission Process
          </h2>
          <p className="text-white/80 text-lg mt-4">
            Join Vimala School in four simple steps.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-white/20" />
          
          <div className="grid md:grid-cols-4 gap-8 relative">
            {steps.map((item, index) => (
              <div 
                key={item.step} 
                className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Step Number */}
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg mb-6 relative z-10 hover:scale-110 transition-transform duration-300 group">
                    <item.icon className="h-7 w-7 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                  
                  {/* Content Card */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center w-full hover:bg-white/20 transition-colors duration-300">
                    <div className="inline-flex items-center justify-center w-8 h-8 bg-accent text-accent-foreground rounded-full text-sm font-bold mb-3">
                      {item.step}
                    </div>
                    <h3 className="font-heading text-lg font-bold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Arrow for mobile */}
                {index < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-4">
                    <div className="w-0.5 h-8 bg-white/20" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        {/* <div className={`text-center mt-12 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Button
            asChild
            size="lg"
            className="bg-white text-primary hover:bg-white/90 font-semibold text-lg px-8 hover:scale-105 transition-transform duration-300"
          >
            <Link href="#contact">Start Your Application</Link>
          </Button>
          <p className="text-white/60 text-sm mt-4">
            Admissions open for the academic year 2026-27
          </p>
        </div> */}
      </div>
    </section>
  )
}
