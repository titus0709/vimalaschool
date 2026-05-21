"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
   MessageCircle,
  CheckCircle2,
  MapPin,
  Mail,
  Navigation,
  ArrowRight,
  GraduationCap,
  ShieldCheck,
  Users,
   
} from "lucide-react";

import grid from "@/assets/paper-grid-texture-notebook-page.png";

const highlights = [
  {
    icon: GraduationCap,
    title: "Academic Excellence",
  },
  {
    icon: ShieldCheck,
    title: "Safe Campus",
  },
  {
    icon: Users,
    title: "Experienced Faculty",
  },
];

export function ContactAdmissions() {
  const [formData, setFormData] = useState({
    parentName: "",
    studentName: "",
    className: "",
    phone: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const [isSubmitting, setIsSubmitting] =
  useState(false);

const [isSubmitted, setIsSubmitted] =
  useState(false);

 const handleWhatsAppSubmit = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  setIsSubmitting(true);

  const message = `Hello Vimala Matric Higher Secondary School,

Parent Name: ${formData.parentName}
Student Name: ${formData.studentName}
Class Applying For: ${formData.className}
Phone Number: ${formData.phone}

I would like to inquire about admissions.`;

  const whatsappURL = `https://wa.me/917810084349?text=${encodeURIComponent(
    message
  )}`;

  // Fake loading animation
  await new Promise((resolve) =>
    setTimeout(resolve, 1800)
  );

  setIsSubmitting(false);
  setIsSubmitted(true);

  // Reset form
  setFormData({
    parentName: "",
    studentName: "",
    className: "",
    phone: "",
  });

  // Open WhatsApp
  window.open(whatsappURL, "_blank");

  // Return button back to normal
  setTimeout(() => {
    setIsSubmitted(false);
  }, 3000);
};

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-28"
    >
      {/* Grid Background */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `url(${grid.src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Overlay Grid */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#73737315_1px,transparent_1px),linear-gradient(to_bottom,#73737315_1px,transparent_1px)] bg-size-[20px_20px]" />

      {/* Blur Orbs */}
      <div className="absolute top-0 left-0 -z-10 h-72 w-72 rounded-full bg-[#2F6FB3]/10 blur-3xl sm:h-112 sm:w-md" />
      <div className="absolute bottom-0 right-0 -z-10 h-72 w-72 rounded-full bg-[#C79A2B]/10 blur-3xl sm:h-112 sm:w-md" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-14 max-w-4xl text-center sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex items-center rounded-full border border-[#2F6FB3]/10 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2F6FB3] shadow-sm sm:px-5 sm:text-xs"
          >
            Admissions Open 2026 - 2027
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mt-5 text-3xl font-black leading-tight sm:text-5xl lg:text-6xl"
          >
            <span className="text-[#2F6FB3]">
              Build Your Child’s
            </span>

            <br />

            <span className="bg-[#C79A2B] bg-clip-text text-transparent">
              Bright Future With Us
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
            className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-gray-600 sm:text-base lg:text-lg"
          >
            Vimala Matric Higher Secondary School nurtures students
            with academic excellence, discipline, values, and a safe
            environment that helps every child grow with confidence.
          </motion.p>

          {/* Highlights */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {highlights.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-full border border-[#d8d7cf] bg-white/80 px-4 py-3 shadow-md shadow-[#2F6FB3]/10 backdrop-blur-sm"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2F6FB3] text-white sm:h-10 sm:w-10">
                  <item.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>

                <span className="text-xs font-bold text-gray-700 sm:text-sm">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Left Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            {/* Map Card */}
            <div className="overflow-hidden rounded-3xl border border-[#ddd8ca] bg-white shadow-[0_15px_50px_rgba(0,0,0,0.06)] sm:rounded-[34px]">
              {/* Top */}
              <div className="flex flex-col gap-5 border-b border-[#ece8de] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#2F6FB3] text-white shadow-lg sm:h-14 sm:w-14">
                    <MapPin className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>

                  <div>
                    <h3 className="text-base font-black text-[#2F6FB3] sm:text-lg">
                      Vimala Matric Hr. Sec. School
                    </h3>

                    <p className="mt-1 text-xs leading-relaxed text-gray-500 sm:text-sm">
                      Thoppupalayam, Chennimalai - Uthukuli Rd,
                      Chennimalai, Tamil Nadu 638051
                    </p>
                  </div>
                </div>

                <a
                  href="https://maps.google.com/?q=Vimala+Matric+Higher+Secondary+School"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-[#2F6FB3] px-5 py-2 text-xs font-bold text-white transition-all duration-300 hover:scale-105"
                >
                  <Navigation className="h-4 w-4" />
                  Directions
                </a>
              </div>

              {/* Map */}
              <iframe
                title="school-location-map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3914.282127752001!2d77.56429729999999!3d11.166734400000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba974ac83ac19e1%3A0xb9a0be00b37a5841!2sVimala%20Matric%20Hr.%20Sec.%20School!5e0!3m2!1sen!2sin!4v1779084733661!5m2!1sen!2sin/"
                className="h-80 w-full sm:h-105 lg:h-125"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>

            {/* Quick Contact Cards */}
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {/* Phone */}
              <div className="group relative overflow-hidden rounded-3xl border border-[#ddd8ca] bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                <div className="absolute bottom-0 left-0 h-1 w-full bg-linear-to-r from-[#2F6FB3] to-[#C79A2B]" />

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2F6FB3] text-white shadow-lg sm:h-14 sm:w-14">
                  <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>

                <h3 className="mt-5 text-lg font-black text-[#2F6FB3] sm:text-xl">
                  Call Us
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  Speak directly with our admission office.
                </p>

                <a
                  href="tel:+916382127346"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#2F6FB3]"
                >
                  +91 63821 27346
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              {/* WhatsApp */}
              <div className="group relative overflow-hidden rounded-3xl border border-[#ddd8ca] bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                <div className="absolute bottom-0 left-0 h-1 w-full bg-linear-to-r from-[#25D366] to-[#128C7E]" />

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-lg sm:h-14 sm:w-14">
                  <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>

                <h3 className="mt-5 text-lg font-black text-[#2F6FB3] sm:text-xl">
                  WhatsApp
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  Get instant admission assistance from our team.
                </p>

                <a
                  href="https://wa.me/917810084349"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#25D366]"
                >
                  Chat Now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              {/* Email */}
              <div className="group relative overflow-hidden rounded-3xl border border-[#ddd8ca] bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl sm:col-span-2 lg:col-span-1">
                <div className="absolute bottom-0 left-0 h-1 w-full bg-linear-to-r from-[#C79A2B] to-[#D7AE47]" />

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C79A2B] text-white shadow-lg sm:h-14 sm:w-14">
                  <Mail className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>

                <h3 className="mt-5 text-lg font-black text-[#2F6FB3] sm:text-xl">
                  Email Us
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  Send your admission inquiries anytime.
                </p>

                <a
                  href="mailto:vimalaschool@gmail.com"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#C79A2B]"
                >
                  Send Email
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="overflow-hidden rounded-3xl border border-[#ddd8ca] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.06)] sm:rounded-[34px] lg:sticky lg:top-24">
              {/* Header */}
              <div className="relative overflow-hidden bg-[#2F6FB3] px-6 py-8 text-white sm:px-8 sm:py-10">
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, white 1.5px, transparent 1.5px)",
                    backgroundSize: "24px 24px",
                  }}
                />

                <div className="relative">
                  <div className="inline-flex rounded-full bg-white/20 px-4 py-1 text-[10px] font-bold uppercase tracking-widest backdrop-blur-md sm:text-xs">
                    Limited Seats Available
                  </div>

                  <h3 className="mt-5 text-2xl font-black leading-tight sm:text-3xl">
                    Admission Inquiry
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-blue-50">
                    Fill out the form below and our admission team
                    will contact you shortly.
                  </p>
                </div>
              </div>

              {/* Form */}
              <div className="p-5 sm:p-8">
                <form
                  onSubmit={handleWhatsAppSubmit}
                  className="space-y-5"
                >
                  {/* Parent Name */}
                  <div>
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Parent Name
                    </label>

                    <input
                      type="text"
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleChange}
                      required
                      placeholder="Enter parent name"
                      className="w-full rounded-2xl border border-[#d8d4c7] bg-[#F8F7F4] px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-[#2F6FB3] focus:ring-4 focus:ring-[#2F6FB3]/10"
                    />
                  </div>

                  {/* Student Name */}
                  <div>
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Student Name
                    </label>

                    <input
                      type="text"
                      name="studentName"
                      value={formData.studentName}
                      onChange={handleChange}
                      required
                      placeholder="Enter student name"
                      className="w-full rounded-2xl border border-[#d8d4c7] bg-[#F8F7F4] px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-[#2F6FB3] focus:ring-4 focus:ring-[#2F6FB3]/10"
                    />
                  </div>

                  {/* Class */}
                  <div>
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Applying For Class
                    </label>

                    <select
                      name="className"
                      value={formData.className}
                      onChange={handleChange}
                      required
                      className="w-full rounded-2xl border border-[#d8d4c7] bg-[#F8F7F4] px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-[#2F6FB3] focus:ring-4 focus:ring-[#2F6FB3]/10"
                    >
                      <option value="">Select Class</option>

                      {[
                        "LKG",
                        "UKG",
                        "1st Standard",
                        "2nd Standard",
                        "3rd Standard",
                        "4th Standard",
                        "5th Standard",
                        "6th Standard",
                        "7th Standard",
                        "8th Standard",
                        "9th Standard",
                        "10th Standard",
                        "11th Standard",
                        "12th Standard",
                      ].map((cls) => (
                        <option key={cls}>{cls}</option>
                      ))}
                    </select>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="Enter phone number"
                      className="w-full rounded-2xl border border-[#d8d4c7] bg-[#F8F7F4] px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-[#2F6FB3] focus:ring-4 focus:ring-[#2F6FB3]/10"
                    />
                  </div>

                  {/* Submit */}
                  
                  <motion.button
  whileTap={{ scale: 0.98 }}
  whileHover={{ scale: 1.01 }}
  disabled={isSubmitting}
  type="submit"
  className={`relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl px-6 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 ${
    isSubmitted
      ? "bg-emerald-600"
      : "bg-green-600 hover:shadow-xl"
  }`}
>
  {/* Loading State */}
  {isSubmitting ? (
    <>
      <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />

      <span>Submitting Inquiry...</span>
    </>
  ) : isSubmitted ? (
    <>
      <CheckCircle2 className="h-5 w-5 animate-bounce" />

      <span>Inquiry Submitted</span>
    </>
  ) : (
    <>
      <MessageCircle className="h-5 w-5" />

      <span>Submit Inquiry On WhatsApp</span>
    </>
  )}
</motion.button>

                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}