"use client"

import { useEffect, useRef, useState } from "react"
import {
  FileText,
  UserCheck,
  ClipboardCheck,
  GraduationCap,
} from "lucide-react"

const steps = [
  {
    step: 1,
    icon: FileText,
    title: "Submit Inquiry",
    description:
      "Fill out the online inquiry form or visit our admission office to express your interest.",
  },
  {
    step: 2,
    icon: UserCheck,
    title: "Entrance Assessment",
    description:
      "Schedule and complete the age-appropriate entrance assessment for your child.",
  },
  {
    step: 3,
    icon: ClipboardCheck,
    title: "Document Verification",
    description:
      "Submit required documents including birth certificate, previous school records, and photographs.",
  },
  {
    step: 4,
    icon: GraduationCap,
    title: "Welcome to Vimala!",
    description:
      "Complete fee payment, collect your ID and join the Vimala family.",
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
      {
        threshold: 0.2,
      }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="admission"
      ref={sectionRef}
      className="relative overflow-hidden bg-primary py-16 sm:py-20 lg:py-28"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-white/5 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl sm:h-96 sm:w-96" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[22px_22px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`mx-auto mb-14 max-w-3xl text-center transition-all duration-700 sm:mb-16 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
            <span className="text-xs font-semibold tracking-wide text-white sm:text-sm">
              Simple Process
            </span>
          </div>

          <h2 className="text-balance font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Admission Process
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base lg:text-lg">
            Join Vimala School in four simple and easy steps designed
            to make the admission experience smooth for parents and
            students.
          </p>
        </div>

        {/* Timeline Wrapper */}
        <div className="relative">
          {/* Desktop Connection Line */}
          <div className="absolute left-0 right-0 top-20 hidden h-0.5 bg-white/15 md:block lg:top-24" />

          {/* Steps */}
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((item, index) => (
              <div
                key={item.step}
                className={`relative transition-all duration-700 ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{
                  transitionDelay: `${index * 150}ms`,
                }}
              >
                <div className="flex flex-col items-center">
                  {/* Icon Circle */}
                  <div className="group relative z-10 mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-xl transition-all duration-300 hover:scale-110 sm:h-18 sm:w-18 lg:h-20 lg:w-20">
                    <item.icon className="h-7 w-7 text-primary transition-transform duration-300 group-hover:scale-110 sm:h-8 sm:w-8" />
                  </div>

                  {/* Card */}
                  <div className="w-full rounded-3xl border border-white/10 bg-white/10 p-5 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/15 hover:shadow-2xl sm:p-6">
                    {/* Step Number */}
                    <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground shadow-md">
                      {item.step}
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Mobile Vertical Line */}
                {index < steps.length - 1 && (
                  <div className="flex justify-center py-4 md:hidden">
                    <div className="h-10 w-0.5 rounded-full bg-white/20" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Optional CTA */}
        {/*
        <div
          className={`mt-14 text-center transition-all duration-700 delay-500 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <Button
            asChild
            size="lg"
            className="bg-white px-8 text-lg font-semibold text-primary transition-transform duration-300 hover:scale-105 hover:bg-white/90"
          >
            <Link href="#contact">
              Start Your Application
            </Link>
          </Button>

          <p className="mt-4 text-sm text-white/60">
            Admissions open for the academic year 2026-27
          </p>
        </div>
        */}
      </div>
    </section>
  )
}