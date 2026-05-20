"use client"

import { useState, useEffect, useRef } from "react"
import {
  BookOpen,
  Calculator,
  FlaskConical,
  Globe,
  Palette,
  Code,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Trophy,
  Users,
  GraduationCap,
  Star,
} from "lucide-react"

import { motion, AnimatePresence } from "framer-motion"

const grades = [
  {
    id: "pre-primary",
    title: "Pre-Primary",
    grades: "Pre-KG to KG",
    description:
      "A joyful and activity-based environment where children learn through stories, creativity, play, and interaction.",
    highlights: [
      "Activity-Based Learning",
      "Story Time & Rhymes",
      "Motor Skills Development",
      "Fun Classroom Environment",
    ],
    icon: Palette,
    color: "from-pink-500 to-rose-500",
  },
  {
    id: "primary",
    title: "Primary School",
    grades: "Class 1 to 5",
    description:
      "Strong academic foundations with interactive learning methods that encourage curiosity and confidence.",
    highlights: [
      "Strong Fundamentals",
      "Smart Learning Methods",
      "Project Activities",
      "Co-curricular Programs",
    ],
    icon: BookOpen,
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "middle",
    title: "Middle School",
    grades: "Class 6 to 8",
    description:
      "Developing analytical thinking, communication skills, leadership, and subject mastery for future success.",
    highlights: [
      "Advanced Subject Learning",
      "Science Lab Activities",
      "Sports & Arts",
      "Leadership Training",
    ],
    icon: FlaskConical,
    color: "from-violet-500 to-purple-500",
  },
  {
    id: "secondary",
    title: "Secondary",
    grades: "Class 9 & 10",
    description:
      "Focused CBSE preparation with personal attention, mentoring, and structured academic guidance.",
    highlights: [
      "Board Exam Preparation",
      "Career Guidance",
      "Regular Assessments",
      "Practical Learning",
    ],
    icon: Calculator,
    color: "from-orange-500 to-red-500",
  },
  {
    id: "higher-secondary",
    title: "Higher Secondary",
    grades: "Class 11 & 12",
    description:
      "Expert coaching for Science, Commerce, and Humanities with competitive exam preparation and career planning.",
    highlights: [
      "Competitive Exams Coaching",
      "Experienced Faculty",
      "Career Counseling",
      "Future-Ready Skills",
    ],
    icon: Code,
    color: "from-emerald-500 to-green-500",
  },
]

const achievements = [
  {
    icon: Trophy,
    value: "100%",
    label: "Board Exam Pass Rate",
  },
  {
    icon: Users,
    value: "2000+",
    label: "Students Transformed",
  },
  {
    icon: Star,
    value: "All-Round",
    label: "Sports & Arts Excellence",
  },
  {
    icon: GraduationCap,
    value: "Value",
    label: "Wisdom-Based Education",
  },
]

export function Academics() {
  const [activeGrade, setActiveGrade] = useState("primary")
  const activeData = grades.find((g) => g.id === activeGrade)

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
    <section
      id="academics"
      ref={sectionRef}
      className="relative overflow-hidden py-16 md:py-20 bg-background"
    >
      {/* Background Blur */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 mb-4">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold text-primary">
              Academic Excellence
            </span>
          </div>

          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground leading-tight">
            Empowering Students
            <span className="block text-primary">
              From Pre-KG to Grade 12
            </span>
          </h2>

          <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
            A future-focused State Board curriculum designed to build confidence,
            discipline, and academic excellence.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {grades.map((grade) => (
            <button
              key={grade.id}
              onClick={() => setActiveGrade(grade.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 hover:scale-105 ${
                activeGrade === grade.id
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "bg-card border border-border hover:border-primary/20 hover:bg-primary/5"
              }`}
            >
              {grade.title}
            </button>
          ))}
        </motion.div>

        {/* Main Card */}
        <AnimatePresence mode="wait">
          {activeData && (
            <motion.div
              key={activeData.id}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.45 }}
              className="relative overflow-hidden rounded-[28px] border border-border bg-card shadow-xl"
            >
              {/* Top Gradient */}
              <div
                className={`h-1.5 w-full bg-linear-to-r ${activeData.color}`}
              />

              <div className="grid lg:grid-cols-2 gap-8 p-6 md:p-8">
                {/* Left */}
                <div>
                  <motion.div
                    whileHover={{ rotate: 6, scale: 1.08 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-r ${activeData.color} shadow-lg`}
                  >
                    <activeData.icon className="h-8 w-8 text-white" />
                  </motion.div>

                  <p className="text-primary font-semibold mb-2 text-sm">
                    {activeData.grades}
                  </p>

                  <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                    {activeData.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed mb-6 text-sm md:text-base">
                    {activeData.description}
                  </p>

                  {/* Highlights */}
                  <div className="grid sm:grid-cols-2 gap-3">
                    {activeData.highlights.map((highlight, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -3 }}
                        className="flex items-start gap-3 rounded-xl border border-border bg-background/60 p-3 hover:border-primary/20 hover:shadow-md transition-all duration-300"
                      >
                        <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />

                        <span className="text-sm text-foreground font-medium">
                          {highlight}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="mt-6 flex flex-wrap gap-3">
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="#admission"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20"
                    >
                      Apply Now
                      <ArrowRight className="h-4 w-4" />
                    </motion.a>

                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm font-semibold hover:border-primary/20 hover:bg-primary/5 transition-all"
                    >
                      Campus Visit
                    </motion.a>
                  </div>
                </div>

                {/* Right */}
                <div className="rounded-3xl border border-border bg-secondary/30 p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10">
                      <Trophy className="h-5 w-5 text-primary" />
                    </div>

                    <div>
                      <h4 className="font-heading text-xl font-bold">
                        Why Parents Choose Us
                      </h4>

                      <p className="text-sm text-muted-foreground">
                        Excellence beyond academics
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    {achievements.map((achievement, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.12 }}
                        whileHover={{ scale: 1.02 }}
                        className="rounded-2xl border border-border bg-background/80 p-4 hover:border-primary/20 hover:shadow-md transition-all duration-300"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
                            <achievement.icon className="h-6 w-6 text-primary" />
                          </div>

                          <div>
                            <h5 className="text-xl font-bold text-foreground">
                              {achievement.value}
                            </h5>

                            <p className="text-sm text-muted-foreground">
                              {achievement.label}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Bottom CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-6 rounded-2xl bg-primary p-5 text-primary-foreground"
                  >
                    <h5 className="text-lg font-bold mb-2">
                      Admissions Open 2026-27
                    </h5>

                    <p className="text-sm text-primary-foreground/80 mb-4">
                      Limited seats available for the upcoming academic year.
                    </p>

                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.96 }}
                      href="#admission"
                      className="inline-flex items-center gap-2 rounded-full bg-white text-black px-4 py-2 text-sm font-semibold"
                    >
                      Enquire Now
                      <ArrowRight className="h-4 w-4" />
                    </motion.a>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}