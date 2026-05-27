"use client"

import Link from "next/link"
import {
  Facebook,
  Instagram,
  Youtube,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Sparkles,
} from "lucide-react"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

import logo from "@/assets/logo2.png"

const quickLinks = [
  { href: "#about", label: "About Us" },
  { href: "#academics", label: "Academics" },
  { href: "#campus-life", label: "Campus Life" },
  { href: "#admission", label: "Admissions" },
  { href: "#contact", label: "Contact" },
]

const academicLinks = [
  { href: "#academics", label: "Pre-Primary" },
  { href: "#academics", label: "Primary School" },
  { href: "#academics", label: "Middle School" },
  { href: "#academics", label: "Secondary" },
  { href: "#academics", label: "Higher Secondary" },
]

const socialLinks = [
  {
    href: "https://www.facebook.com/groups/618391258352082/",
    icon: Facebook,
    label: "Facebook",
  },
  {
    href: "https://www.instagram.com/__vimala__2026__/",
    icon: Instagram,
    label: "Instagram",
  },
  {
    href: "https://www.youtube.com/@vimalamatricschool1490",
    icon: Youtube,
    label: "YouTube",
  },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#050816] text-white">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl sm:h-112 sm:w-md" />

        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl sm:h-80 sm:w-80" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[22px_22px]" />
      </div>

      {/* CTA Banner */}
      <div className="relative border-b border-white/10 bg-linear-to-r from-primary via-blue-600 to-primary">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md">
                <Sparkles className="h-4 w-4 text-white" />

                <span className="text-xs font-medium text-white sm:text-sm">
                  Admissions Open 2026-27
                </span>
              </div>

              <h3 className="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                Ready to Shape Your Child’s Future?
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                Limited seats available. Give your child the
                advantage of quality education, discipline, and
                holistic growth.
              </p>
            </motion.div>

            {/* Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="w-full sm:w-auto"
            >
              <Button
                asChild
                size="lg"
                className="group h-12 w-full rounded-full bg-white px-6 text-sm font-semibold text-primary shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-white/90 sm:w-auto"
              >
                <Link href="#admission">
                  Apply Now

                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="relative py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="sm:col-span-2 lg:col-span-1"
            >
              <Link
                href="/"
                className="group mb-5 flex items-center gap-3"
              >
                {/* Logo */}
                <div className="relative shrink-0">
                  <div className="h-12 w-12 overflow-hidden rounded-xl sm:h-14 sm:w-14">
                    <img
                      src={logo.src}
                      alt="Vimala School Logo"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                {/* Text */}
                <div className="leading-tight">
                  <p
                    className="text-2xl font-bold leading-none text-white"
                    style={{
                      fontFamily:
                        "'Playfair Display', Georgia, serif",
                    }}
                  >
                    Vimala
                  </p>

                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80 sm:text-[11px]">
                    Matric Higher Secondary School
                  </p>
                </div>
              </Link>

              <p className="mb-6 max-w-sm text-sm leading-relaxed text-white/70 sm:text-base">
                Nurturing young minds with faith, wisdom,
                academic excellence, and character since 1985.
              </p>

              {/* Social Links */}
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{
                      y: -4,
                      scale: 1.08,
                    }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-300 hover:border-primary/30 hover:bg-primary"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h4 className="mb-5 text-lg font-bold text-white">
                Quick Links
              </h4>

              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm text-white/70 transition-all duration-300 hover:text-white"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-primary transition-all duration-300 group-hover:w-3" />

                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Academics */}
            {/* <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="mb-5 text-lg font-bold text-white">
                Academics
              </h4>

              <ul className="space-y-3">
                {academicLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm text-white/70 transition-all duration-300 hover:text-white"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-primary transition-all duration-300 group-hover:w-3" />

                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div> */}

            {/* Contact */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h4 className="mb-5 text-lg font-bold text-white">
                Contact Us
              </h4>

              <div className="space-y-5 text-sm text-white/70 sm:text-base">
                {/* Address */}
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />

                  <div className="leading-relaxed">
                    <p>Thoppupalayam</p>
                    <p>Chennimalai - Uthukuli Rd</p>
                    <p>Tamil Nadu 638051</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-primary" />

                  <a
                    href="tel:+916382127346"
                    className="transition-colors duration-300 hover:text-white"
                  >
                    +91 63821 27346
                  </a>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3 break-all">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

                  <a
                    href="mailto:vimalamatric@gmail.com"
                    className="transition-colors duration-300 hover:text-white"
                  >
                    vimalamatric@gmail.com
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="relative border-t border-white/10 py-5 sm:py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:px-6 md:flex-row lg:px-8">
          <p className="text-xs leading-relaxed text-white/50 sm:text-sm">
            © {new Date().getFullYear()} Vimala Matric Hr Sec
            School. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-white/50 sm:text-sm">
            {/* <Link
              href="#"
              className="transition-colors duration-300 hover:text-white"
            >
              Privacy Policy
            </Link> */}

            <Link
              href="https://webonrock.com" target="_blank" rel="noopener noreferrer"
              className="transition-colors duration-300 text-white/90 hover:text-white"
            >
              Website by WebonRock
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}