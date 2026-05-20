"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import grid from "@/assets/paper-grid-texture-notebook-page.png";
import {
  Phone,
  MessageCircle,
  MapPin,
  Mail,
  Navigation,
  ArrowRight,
  GraduationCap,
  ShieldCheck,
  Users,
} from "lucide-react";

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

export  function ContactAdmissions() {
  const [formData, setFormData] = useState({
    parentName: "",
    studentName: "",
    className: "",
    phone: "",
  });

  const handleChange = (e: { target: { name: any; value: any; }; }) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleWhatsAppSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();

    const message = `Hello Vimala Matric Higher Secondary School,

Parent Name: ${formData.parentName}
Student Name: ${formData.studentName}
Class Applying For: ${formData.className}
Phone Number: ${formData.phone}

I would like to inquire about admissions.`;

    const whatsappURL = `https://wa.me/+917810084349?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 sm:py-28"
    >
      <div className="absolute -z-10 inset-0 h-full w-full 
bg-[linear-gradient(to_right,#73737320_1px,transparent_1px),linear-gradient(to_bottom,#73737320_1px,transparent_1px)] 
bg-size-[20px_20px] 
mask-[radial-gradient(ellipse_50%_50%_at_50%_50%,#000_80%,transparent_100%)]" />
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none " style={{
    backgroundImage: `url(${grid})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}>
        <div className="absolute top-0 left-0 w-125 h-125 rounded-full bg-[#2F6FB3]/10 blur-3xl " />
        <div className="absolute bottom-0 right-0 w-112.5 h-112.5 rounded-full bg-[#C79A2B]/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-[#2F6FB3]/10 bg-white px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#2F6FB3] shadow-sm"
          >
            Admissions Open 2026 - 2027
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-black leading-tight"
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
            className="mt-6 text-lg leading-relaxed text-gray-600"
          >
            Vimala Matric Higher Secondary School nurtures students with
            academic excellence, discipline, values, and a safe environment
            that helps every child grow with confidence.
          </motion.p>

          {/* Highlights */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {highlights.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-full border border-[#d8d7cf] bg-white/70  px-5 py-3 shadow-md shadow-[#2F6FB3]/30"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2F6FB3] text-white">
                  <item.icon className="h-5 w-5" />
                </div>

                <span className="text-sm font-bold text-gray-700">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid gap-8 lg:grid-cols-5">
          
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            {/* Map Card */}
            <div className="overflow-hidden rounded-[34px] border border-[#ddd8ca] bg-white shadow-[0_15px_50px_rgba(0,0,0,0.06)]">
              
              {/* Top */}
              <div className="flex items-center justify-between border-b border-[#ece8de] px-6 py-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2F6FB3] text-white shadow-lg">
                    <MapPin className="h-6 w-6" />
                  </div>

                  <div>
                    <h3 className="text-lg font-black text-[#2F6FB3]">
                      Vimala Matric Hr. Sec. School
                    </h3>

                    <p className="text-sm text-gray-500">
                      Thoppupalayam, Chennimalai - Uthukuli Rd, Chennimalai, Tamil Nadu 638051
                    </p>
                  </div>
                </div>

                <a
                  href="https://maps.google.com/?q=Vimala+Matric+Higher+Secondary+School"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#2F6FB3] px-5 py-2 text-xs font-bold text-white transition-all duration-300 hover:scale-105"
                >
                  <Navigation className="h-4 w-4" />
                  Directions
                </a>
              </div>

              {/* Map */}
              <iframe
                title="school-location-map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3914.282127752001!2d77.56429729999999!3d11.166734400000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba974ac83ac19e1%3A0xb9a0be00b37a5841!2sVimala%20Matric%20Hr.%20Sec.%20School!5e0!3m2!1sen!2sin!4v1779084733661!5m2!1sen!2sin/"
                className="h-125 w-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>

            {/* Contact Quick Cards */}
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              
              {/* Phone */}
              <div className="group relative overflow-hidden rounded-[28px] border border-[#ddd8ca] bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                
                <div className="absolute bottom-0 left-0 h-1 w-full bg-linear-to-r from-[#2F6FB3] to-[#C79A2B]" />

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2F6FB3] text-white shadow-lg">
                  <Phone className="h-6 w-6" />
                </div>

                <h3 className="mt-6 text-xl font-black text-[#2F6FB3]">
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
              <div className="group relative overflow-hidden rounded-[28px] border border-[#ddd8ca] bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                
                <div className="absolute bottom-0 left-0 h-1 w-full bg-linear-to-r from-[#25D366] to-[#128C7E]" />

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-lg">
                  <MessageCircle className="h-6 w-6" />
                </div>

                <h3 className="mt-6 text-xl font-black text-[#2F6FB3]">
                  WhatsApp
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  Get instant admission assistance from our team.
                </p>

                <a
                  href="https://wa.me/+917810084349"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#25D366]"
                >
                  Chat Now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              {/* Email */}
              <div className="group relative overflow-hidden rounded-[28px] border border-[#ddd8ca] bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                
                <div className="absolute bottom-0 left-0 h-1 w-full bg-linear-to-r from-[#C79A2B] to-[#D7AE47]" />

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C79A2B] text-white shadow-lg">
                  <Mail className="h-6 w-6" />
                </div>

                <h3 className="mt-6 text-xl font-black text-[#2F6FB3]">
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
            <div className="sticky top-24 overflow-hidden rounded-[34px] border border-[#ddd8ca] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
              
              {/* Header */}
              <div className="relative overflow-hidden bg-[#2F6FB3] to-[#C79A2B] px-8 py-10 text-white">
                
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, white 1.5px, transparent 1.5px)",
                    backgroundSize: "24px 24px",
                  }}
                />

                <div className="relative">
                  <div className="inline-flex rounded-full bg-white/20 px-4 py-1 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
                    Limited Seats Available
                  </div>

                  <h3 className="mt-5 text-3xl font-black leading-tight">
                    Admission Inquiry
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-blue-50">
                    Fill out the form below and our admission team will contact
                    you shortly.
                  </p>
                </div>
              </div>

              {/* Form */}
              <div className="p-8">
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
                      <option>LKG</option>
                      <option>UKG</option>
                      <option>1st Standard</option>
                      <option>2nd Standard</option>
                      <option>3rd Standard</option>
                      <option>4th Standard</option>
                      <option>5th Standard</option>
                      <option>6th Standard</option>
                      <option>7th Standard</option>
                      <option>8th Standard</option>
                      <option>9th Standard</option>
                      <option>10th Standard</option>
                      <option>11th Standard</option>
                      <option>12th Standard</option>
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
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-green-600 px-6 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Submit Inquiry On WhatsApp
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}