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
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 h-100 w-100 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-75 w-75 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      {/* CTA Banner */}
      <div className="relative border-b border-white/10 bg-linear-to-r from-primary via-blue-600 to-primary">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md">
                <Sparkles className="h-4 w-4 text-white" />
                <span className="text-sm font-medium text-white">
                  Admissions Open 2026-27
                </span>
              </div>

              <h3 className="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                Ready to Shape Your Child’s Future?
              </h3>

              <p className="mt-3 max-w-2xl text-sm text-white/80 sm:text-base">
                Limited seats available. Give your child the advantage of
                quality education, discipline, and holistic growth.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Button
                asChild
                size="lg"
                className="group h-12 rounded-full bg-white px-6 text-sm font-semibold text-primary shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-white/90"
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
      <div className="relative py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-1"
            >
              <Link
                href="/"
                className="group mb-5 flex items-center gap-3"
              >
               <div className="relative">
                <div
                  className="w-10 h-10 lg:w-11 lg:h-11 rounded-xl overflow-hidden
                              "
                >
                  <img
                    src={logo.src}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
               
                
              </div>

              {/* Word mark */}
              <div className="hidden sm:block leading-tight">
                <p
                  className="text-[17px] text-3xl font-bold text-white leading-none mb-0.5"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Vimala
                </p>
                <p className="text-[9px] font-semibold tracking-[0.15em] uppercase text-white">
                  School of Excellence
                </p>
              </div>
              </Link>

              <p className="mb-6 max-w-sm text-sm leading-relaxed text-white/70 sm:text-base">
                Nurturing young minds with faith, wisdom, academic excellence,
                and character since 1985.
              </p>

              {/* Social */}
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social, index) => (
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
            <motion.div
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
            </motion.div>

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

              <div className="space-y-4 text-sm text-white/70">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 text-primary" />

                  <div>
                    <p>Thoppupalayam</p>
                    <p>Chennimalai - Uthukuli Rd</p>
                    <p>Tamil Nadu 638051</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary" />

                  <a
                    href="tel:+9106382127346"
                    className="transition-colors duration-300 hover:text-white"
                  >
                    063821 27346
                  </a>
                </div>

                <div className="flex items-center gap-3 break-all">
                  <Mail className="h-5 w-5 text-primary shrink-0" />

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

      {/* Bottom */}
      <div className="relative border-t border-white/10 py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:px-6 md:flex-row lg:px-8">
          <p className="text-xs text-white/50 sm:text-sm">
            © {new Date().getFullYear()} Vimala Matric Hr Sec School. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-white/50 sm:text-sm">
            <Link
              href="#"
              className="transition-colors duration-300 hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="#"
              className="transition-colors duration-300 hover:text-white"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}