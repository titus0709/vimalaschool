"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Play, Star, ArrowRight, Users, Award, ThumbsUp, Home } from "lucide-react";

/* ─────────────────────────────────────────────
   CONFIGURATION — swap in your real YouTube IDs
   and update parent details below
───────────────────────────────────────────── */
const TESTIMONIALS = [
  {
    id: 1,
    videoId: "ZbnkoQoPj3M",
    duration: "0:46",
    parentName: "Mrs. Krishnaveni",
    relation: "Mother · Class UKG Student",
    initials: "AR",
    rating: 5,
    quote:
      "Vimala transformed my Son — From a Person who uses Mobile daily to a Disciplined kid.",
  },
  {
    id: 2,
    videoId: "Fp3ElaEax7k",
    duration: "1:16",
    parentName: "Mr. Sathish Kumar",
    relation: "Father · Class UKG Student",
    initials: "SP",
    rating: 5,
    quote:
      "The discipline, values, and warm environment here are unmatched. The school truly feels like a second home for our child.",
  },
  {
    id: 3,
    videoId: "qX8jZGoVHJE",
    duration: "0:48",
    parentName: "Mrs. Susanna",
    relation: "Mother · Class UKG Student",
    initials: "KS",
    rating: 5,
    quote:
      "Teachers really transformed our child's life. The care and attention they give are unmatched.",
  },
];

const TRUST_ITEMS = [
  { icon: Users,    label: "2000+ Happy Families"    },
  { icon: Star,     label: "4.9 / 5 Avg. Rating"     },
  { icon: ThumbsUp, label: "100% Parent Satisfaction" },
  { icon: Home,     label: "40+ Years of Trust"       },
];

/* ─── Scroll-reveal hook ─── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setInView(true); obs.disconnect(); }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ─── Star rating ─── */
function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3 w-3 ${i < count ? "fill-[#C9A84C] text-[#C9A84C]" : "text-white/20"}`}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   ShortsPlayer
   - Portrait 9:16 container (max-h capped so it
     doesn't blow out desktop layouts)
   - Clicking the thumbnail replaces it with an
     inline <iframe>; no modal is opened at all.
   - YouTube params used to suppress branding:
       modestbranding=1  → hides YouTube logo
       rel=0             → no related-video overlay
       showinfo=0        → (legacy, still helps)
       playsinline=1     → prevents iOS forcing fullscreen
───────────────────────────────────────────── */
function ShortsPlayer({
  videoId,
  duration,
}: {
  videoId: string;
  duration: string;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  // hqdefault always exists for every YouTube video/Short
  const thumbUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  const embedSrc =
    `https://www.youtube.com/embed/${videoId}` +
    `?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

  return (
    <div className="relative aspect-9/16 max-h-105 w-full overflow-hidden bg-[#050E28]">
      <div
        className={`absolute inset-0 transition-opacity duration-300 ${
          isPlaying ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <img
          src={thumbUrl}
          alt="Video thumbnail"
          className={`h-full w-full object-cover transition-all duration-500
            group-hover:scale-105 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgLoaded(true)} // show whatever loaded (or the bg fallback)
        />

        {!imgLoaded && (
          <div className="absolute inset-0 bg-linear-to-br from-[#0D2050] to-[#162060]" />
        )}

        <div className="absolute inset-0 bg-[#050E28]/40 group-hover:bg-[#050E28]/20 transition-all duration-300" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#0A1530] to-transparent" />

        <button
          onClick={() => setIsPlaying(true)}
          className="absolute inset-0 flex w-full flex-col items-center justify-center gap-3"
          aria-label="Play video"
        >
          <div
            className="relative flex h-14 w-14 items-center justify-center rounded-full
              border-2 border-[#C9A84C]/60 bg-[#C9A84C]/12 backdrop-blur-sm
              transition-all duration-300 group-hover:scale-110
              group-hover:border-[#C9A84C]"
          >
            <span className="absolute inset-0 rounded-full border border-[#C9A84C]/30 animate-ping" />
            <Play className="ml-1 h-5 w-5 fill-[#C9A84C] text-[#C9A84C]" />
          </div>
          <span className="rounded-full bg-black/60 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#C9A84C]">
            {duration}
          </span>
        </button>
      </div>

      {isPlaying && (
        <iframe
          key={videoId}
          src={embedSrc}
          title="Parent testimonial video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      )}
    </div>
  );
}

/* ─── Testimonial card ─── */
function TestimonialCard({
  t,
  index,
  inView,
}: {
  t: (typeof TESTIMONIALS)[0];
  index: number;
  inView: boolean;
}) {
  return (
    <div
      className="flex flex-col rounded-2xl overflow-hidden
                 bg-[#0A1530] border border-[#C9A84C]/18
                 hover:border-[#C9A84C]/50 hover:-translate-y-1.5
                 transition-all duration-400 ease-out group"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s cubic-bezier(0.22,1,0.36,1) ${index * 0.12}s,
                     transform 0.7s cubic-bezier(0.22,1,0.36,1) ${index * 0.12}s,
                     border-color 0.3s ease,
                     box-shadow 0.3s ease`,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 8px 40px rgba(201,168,76,0.1)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 0 0 0 rgba(201,168,76,0)";
      }}
    >
      {/* Portrait Shorts player — plays inline, no modal */}
      <ShortsPlayer videoId={t.videoId} duration={t.duration} />

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Stars */}
        <Stars count={t.rating} />

        {/* Quote */}
        <p
          className="font-serif italic text-[13px] leading-[1.78] text-white/62"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          <span
            className="text-[#C9A84C]/30 font-serif text-4xl leading-[0.6]
                       mr-1 align-top select-none"
          >
            "
          </span>
          {t.quote}
        </p>

        {/* Parent info */}
        <div className="flex items-center gap-3 pt-2 border-t border-[#C9A84C]/10">
          <div>
            <p className="text-[13px] font-semibold text-white/90 leading-tight">
              {t.parentName}
            </p>
            <p className="text-[11px] text-white/38 mt-0.5">{t.relation}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main exported component ─── */
export function Testimonials() {
  const { ref: sectionRef, inView } = useInView(0.1);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 lg:py-28 px-4 overflow-hidden"
      id="testimonial"
      style={{
        background:
          "linear-gradient(160deg,#04091C 0%,#060D26 55%,#0B1535 100%)",
      }}
      aria-labelledby="testimonials-heading"
    >
      {/* Background glow orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -right-32 w-150 h-150 rounded-full opacity-[0.07]"
          style={{
            background: "radial-gradient(circle,#C9A84C 0%,transparent 65%)",
            animation: "pulse 8s ease-in-out infinite",
          }}
        />
        <div
          className="absolute -bottom-24 -left-24 w-100 h-100 rounded-full opacity-[0.05]"
          style={{
            background: "radial-gradient(circle,#3a5298 0%,transparent 65%)",
            animation: "pulse 10s ease-in-out infinite reverse",
          }}
        />
        {/* Subtle grid texture */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(201,168,76,0.04) 1px,transparent 1px)," +
              "linear-gradient(90deg,rgba(201,168,76,0.04) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* ── Section header ── */}
        <div
          className="mb-12 lg:mb-16"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
            transition: "opacity .7s ease, transform .7s ease",
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-[#C9A84C]" />
            <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C9A84C]">
              Parent Stories
            </span>
            <div className="flex-1 h-px bg-[#C9A84C]/20" />
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div>
              <h2
                id="testimonials-heading"
                className="text-4xl lg:text-5xl font-bold text-white mb-3 leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Hear from Our School Family
              </h2>
              <p className="text-white/55 text-[15px] max-w-lg leading-relaxed">
                Real voices. Real experiences. Discover why parents trust Vimala Convent
                with their children&apos;s future.
              </p>
            </div>

            {/* Overall rating pill */}
            <div
              className="shrink-0 flex items-center gap-3 px-5 py-3 rounded-xl
                         border border-[#C9A84C]/20 bg-[#C9A84C]/6"
            >
              <div className="text-center">
                <p
                  className="text-3xl font-bold text-white leading-none"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  4.9
                </p>
                <Stars count={5} />
                <p className="text-[10px] text-white/35 mt-1 tracking-wider">Overall Rating</p>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div className="text-center">
                <p
                  className="text-3xl font-bold text-white leading-none"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  100%
                </p>
                <p className="text-[10px] text-[#C9A84C] font-semibold tracking-wider mt-1">
                  SATISFACTION
                </p>
                <p className="text-[10px] text-white/35 tracking-wider">Rate</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Video cards grid ── */}
        {/*
         * Three portrait cards sit side-by-side on lg screens.
         * On md they become a 2-column grid; on mobile a single column.
         * Because the player is 9:16 (tall), keeping 3 columns prevents
         * any individual card from being excessively wide.
         */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mb-12">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.id} t={t} index={i} inView={inView} />
          ))}
        </div>

        {/* ── Trust metrics bar ── */}
        <div
          className="flex flex-wrap items-center justify-center gap-5 sm:gap-8
                     px-6 py-5 rounded-2xl mb-10
                     border border-[#C9A84C]/12 bg-[#C9A84C]/4"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(16px)",
            transition: "opacity .7s ease .5s, transform .7s ease .5s",
          }}
        >
          {TRUST_ITEMS.map(({ icon: Icon, label }, i) => (
            <div key={i} className="flex items-center gap-2.5">
              {i > 0 && (
                <div className="hidden sm:block w-px h-6 bg-white/8 mr-2.5" />
              )}
              <span className="flex items-center justify-center w-7 h-7 rounded-md bg-[#C9A84C]/12">
                <Icon className="h-3.5 w-3.5 text-[#C9A84C]" />
              </span>
              <span className="text-[12px] font-medium text-white/50 whitespace-nowrap">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* ── Conversion CTA ── */}
        <div
          className="flex flex-col items-center gap-4 text-center"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(16px)",
            transition: "opacity .7s ease .65s, transform .7s ease .65s",
          }}
        >
          <p className="text-[12px] text-white/30 tracking-widest uppercase">
            Join thousands of families who chose Vimala
          </p>
          <a
            href="#admission"
            className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-xl
                       bg-[#C9A84C] hover:bg-[#E8C96A] text-[#060D26]
                       text-[14px] font-bold
                       shadow-[0_0_30px_rgba(201,168,76,0.2)]
                       hover:shadow-[0_8px_32px_rgba(201,168,76,0.4)]
                       hover:-translate-y-0.5 transition-all duration-250"
          >
            Apply for Admission
            <ArrowRight className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}