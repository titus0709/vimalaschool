"use client"

import React from "react"
import {
  GraduationCap,
  Users,
  BookOpen,
  Award,
  Heart,
  Shield,
  Sparkles,
  ArrowUpRight,
} from "lucide-react"

import { motion } from "framer-motion"

const features = [
  {
    title: "Academic Excellence",
    description:
      "Consistent top board exam results with a strong focus on conceptual learning and student success.",
    icon: GraduationCap,
    color: "from-blue-500 to-cyan-500",
    bg: "from-blue-500/10 to-cyan-500/5",
  },
  {
    title: "Experienced Faculty",
    description:
      "Dedicated educators with years of experience using modern and engaging teaching methods.",
    icon: Users,
    color: "from-amber-500 to-orange-500",
    bg: "from-amber-500/10 to-orange-500/5",
  },
  {
    title: "Holistic Development",
    description:
      "Sports, arts, communication, leadership, and extracurricular programs for all-round growth.",
    icon: BookOpen,
    color: "from-emerald-500 to-green-500",
    bg: "from-emerald-500/10 to-green-500/5",
  },
  {
    title: "Modern Infrastructure",
    description:
      "Smart classrooms, advanced labs, sports facilities, and a future-ready learning environment.",
    icon: Award,
    color: "from-violet-500 to-purple-500",
    bg: "from-violet-500/10 to-purple-500/5",
  },
  {
    title: "Christian Values",
    description:
      "Building integrity, discipline, compassion, and wisdom through faith-centered education.",
    icon: Heart,
    color: "from-rose-500 to-pink-500",
    bg: "from-rose-500/10 to-pink-500/5",
  },
  {
    title: "Safe Environment",
    description:
      "A secure campus with trained staff, CCTV monitoring, and student-focused safety systems.",
    icon: Shield,
    color: "from-cyan-500 to-sky-500",
    bg: "from-cyan-500/10 to-sky-500/5",
  },
]

const stats = [
  { number: "40+", label: "Years of Excellence" },
  { number: "2000+", label: "Successful Alumni" },
  { number: "100%", label: "Board Results" },
  { number: "50+", label: "Awards & Achievements" },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.6,
      ease: "easeInOut" as const,
    },
  }),
}

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-background py-20 lg:py-28"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-125 w-125 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-87.5 w-87.5 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-5 py-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold text-primary">
              Why Parents Trust Us
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Discover What Makes
            <span className="block text-primary">Vimala Convent Special</span>
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            We combine academic excellence, values-based education, and modern
            learning methods to shape confident future leaders.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.div
                key={feature.title}
                custom={index}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card/80 p-7 shadow-lg backdrop-blur-xl transition-all duration-500 hover:border-primary/20 hover:shadow-2xl"
              >
                {/* Gradient Glow */}
                <div
                  className={`absolute inset-0 bg-linear-to-br ${feature.bg} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />

                {/* Top Glow Line */}
                <div
                  className={`absolute left-0 top-0 h-1 w-full bg-linear-to-r ${feature.color} opacity-80`}
                />

                {/* Floating Blur */}
                <div
                  className={`absolute -right-10 -top-10 h-28 w-28 rounded-full bg-linear-to-br ${feature.bg} blur-2xl`}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    whileHover={{
                      rotate: 8,
                      scale: 1.08,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 250,
                    }}
                    className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br ${feature.color} shadow-lg`}
                  >
                    <Icon className="h-8 w-8 text-white" />
                  </motion.div>

                  {/* Number */}
                  <div className="absolute right-6 top-6 text-5xl font-bold text-muted-foreground/20">
                    0{index + 1}
                  </div>

                  {/* Title */}
                  <h3 className="mb-3 text-2xl font-bold text-foreground transition-colors duration-300 group-hover:text-primary">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>

                  {/* Hover Link */}
                  {/*
                  <div className="mt-6 flex items-center gap-2 text-sm font-medium text-primary opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                    Learn More
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                  */}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Stats */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-20"
        >
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                custom={index}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                whileHover={{
                  y: -6,
                  scale: 1.03,
                }}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card/80 p-6 text-center shadow-lg backdrop-blur-xl transition-all duration-500 hover:border-primary/20 hover:shadow-2xl"
              >
                {/* Background Glow */}
                <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-blue-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative z-10">
                  <motion.h3
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{
                      delay: index * 0.1,
                      type: "spring",
                      stiffness: 150,
                    }}
                    className="mb-2 text-4xl font-bold text-primary"
                  >
                    {stat.number}
                  </motion.h3>

                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-20 overflow-hidden rounded-4xl border border-border bg-linear-to-r from-primary to-blue-600 p-8 text-center shadow-2xl"
        >
          <h3 className="text-3xl font-bold text-white">
            Admissions Open for 2026-27
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-white/80">
            Give your child the advantage of quality education, strong values,
            and a future-ready learning environment.
          </p>

          <motion.a
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.95,
            }}
            href="#admission"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black shadow-lg transition-all"
          >
            Apply for Admission
            <ArrowUpRight className="h-4 w-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}