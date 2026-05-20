"use client";

import { useEffect, useRef, useState } from "react";
import principalImg from "@/assets/sisterImg.jpeg";

export default function PrincipalMessage() {
  const [visible, setVisible] = useState(false);
  const [textVisible, setTextVisible] = useState(false);
  const [quoteVisible, setQuoteVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer1 = setTimeout(() => setVisible(true), 100);
    const timer2 = setTimeout(() => setTextVisible(true), 600);
    const timer3 = setTimeout(() => setQuoteVisible(true), 1100);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center py-8 sm:py-12 md:py-16 px-3 sm:px-4 md:px-6 lg:px-8"
      style={{
        background: "linear-gradient(135deg, #0b1437 0%, #1a2a5e 50%, #0d1b3e 100%)",
        fontFamily: "'Georgia', 'Times New Roman', serif",
      }}
    >
      {/* Subtle animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute rounded-full opacity-10"
          style={{
            width: "min(500px, 40vw)",
            height: "min(500px, 40vw)",
            top: "-50px",
            right: "-50px",
            background: "radial-gradient(circle, #c9a84c 0%, transparent 70%)",
            animation: "pulse 6s ease-in-out infinite",
          }}
        />
        <div
          className="absolute rounded-full opacity-5"
          style={{
            width: "min(400px, 35vw)",
            height: "min(400px, 35vw)",
            bottom: "-40px",
            left: "-40px",
            background: "radial-gradient(circle, #3a5298 0%, transparent 70%)",
            animation: "pulse 8s ease-in-out infinite reverse",
          }}
        />
      </div>

      <div className="relative max-w-5xl w-full mx-auto">
        {/* Header card */}
        <div
          className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl"
          style={{
            background: "linear-gradient(160deg, #162050 0%, #0e183a 100%)",
            border: "1px solid rgba(201,168,76,0.25)",
            transform: visible ? "translateY(0)" : "translateY(40px)",
            opacity: visible ? 1 : 0,
            transition: "all 0.8s cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          {/* Gold top accent bar */}
          <div
            style={{
              height: 3,
              background: "linear-gradient(90deg, transparent, #c9a84c, #e8c96d, #c9a84c, transparent)",
            }}
          />

          <div className="flex flex-col md:flex-row gap-0">
            {/* Left panel — Profile */}
            <div
              className="flex flex-col items-center justify-center py-8 px-6 sm:py-10 sm:px-8 md:py-12 md:px-10 md:w-80 lg:w-96 shrink-0 md:border-r md:border-b-0 border-b md:border-r-[rgba(201,168,76,0.15)] border-b-[rgba(201,168,76,0.15)]"
              style={{
                background: "linear-gradient(180deg, rgba(201,168,76,0.07) 0%, rgba(201,168,76,0.02) 100%)",
              }}
            >
              {/* Avatar ring */}
              <div
                className="relative mb-4 sm:mb-5 md:mb-6"
                style={{
                  transform: visible ? "scale(1)" : "scale(0.7)",
                  opacity: visible ? 1 : 0,
                  transition: "all 0.9s cubic-bezier(0.34,1.56,0.64,1) 0.3s",
                }}
              >
                <img
                  src={principalImg.src}
                  className="rounded-lg w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 object-cover shadow-xl"
                  alt="Principal's portrait"
                  style={{
                    border: "3px solid rgba(201,168,76,0.2)",
                  }}
                />
              </div>

              {/* Name */}
              <h2
                className="text-xl sm:text-2xl md:text-2xl lg:text-3xl"
                style={{
                  color: "#f0e6c8",
                  fontWeight: 700,
                  textAlign: "center",
                  lineHeight: 1.25,
                  letterSpacing: "0.02em",
                  marginBottom: 8,
                  transform: textVisible ? "translateY(0)" : "translateY(20px)",
                  opacity: textVisible ? 1 : 0,
                  transition: "all 0.7s ease 0.5s",
                }}
              >
                Sr Therese<br />John 
              </h2>

              {/* Title */}
              <div
                className="text-xs sm:text-sm"
                style={{
                  color: "#c9a84c",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  marginBottom: 16,
                  transform: textVisible ? "translateY(0)" : "translateY(15px)",
                  opacity: textVisible ? 1 : 0,
                  transition: "all 0.7s ease 0.65s",
                }}
              >
                Principal
              </div>

              {/* Diamond divider */}
              <div
                style={{
                  width: 8,
                  height: 8,
                  background: "#c9a84c",
                  transform: "rotate(45deg)",
                  marginBottom: 16,
                  opacity: textVisible ? 1 : 0,
                  transition: "opacity 0.5s ease 0.8s",
                }}
              />

              {/* Credential */}
              <div
                className="flex items-center gap-2 sm:gap-3 w-full max-w-sm"
                style={{
                  background: "rgba(201,168,76,0.07)",
                  border: "1px solid rgba(201,168,76,0.18)",
                  borderRadius: 10,
                  padding: "10px 14px",
                  transform: textVisible ? "translateY(0)" : "translateY(15px)",
                  opacity: textVisible ? 1 : 0,
                  transition: "all 0.7s ease 0.85s",
                }}
              >
                <div
                  className="w-9 h-9 sm:w-10 sm:h-10"
                  style={{
                    borderRadius: 8,
                    background: "rgba(201,168,76,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="sm:w-5 sm:h-5">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="#c9a84c" strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="#c9a84c" strokeWidth="1.8" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm sm:text-base" style={{ color: "#e8c96d", fontWeight: 600, fontFamily: "sans-serif" }}>
                    Msc,. B.Ed and BCC
                  </div>
                  <div className="text-xs sm:text-sm" style={{ color: "#8a9bb8", fontFamily: "sans-serif" }}>
                    Educational Leadership
                  </div>
                </div>
              </div>
            </div>

            {/* Right panel — Message */}
            <div className="flex-1 py-8 px-6 sm:py-10 sm:px-8 md:py-12 md:px-10 flex flex-col justify-between">
              {/* Section label */}
              <div
                style={{
                  transform: quoteVisible ? "translateX(0)" : "translateX(30px)",
                  opacity: quoteVisible ? 1 : 0,
                  transition: "all 0.7s ease 0s",
                }}
              >
                <div className="flex items-center gap-2 sm:gap-3 mb-5 sm:mb-6">
                  <div className="w-6 sm:w-7 md:w-8" style={{ height: 2, background: "#c9a84c" }} />
                  <span
                    className="text-[9px] sm:text-[10px] whitespace-nowrap"
                    style={{
                      color: "#c9a84c",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      fontFamily: "sans-serif",
                      fontWeight: 600,
                    }}
                  >
                    Message from the Principal
                  </span>
                  <div style={{ flex: 1, height: 1, background: "rgba(201,168,76,0.2)" }} />
                </div>
              </div>

              {/* Opening quote mark */}
              <div
                className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl"
                style={{
                  color: "rgba(201,168,76,0.2)",
                  lineHeight: 0.7,
                  fontFamily: "Georgia, serif",
                  marginBottom: 12,
                  transform: quoteVisible ? "translateY(0)" : "translateY(20px)",
                  opacity: quoteVisible ? 1 : 0,
                  transition: "all 0.6s ease 0.2s",
                }}
              >
                "
              </div>

              {/* Message body */}
              <div>
                {[
                  "Dear Students and Parents,",
                  "At our school, we believe education is not just about academic excellence, but also about building character, discipline, confidence, and values.",
                  "We are committed to creating a safe, joyful, and nurturing environment where every child grows intellectually, emotionally, physically, and spiritually.",
                  "With the support of dedicated teachers and parents working together, we strive to shape responsible and confident individuals prepared for a bright future.",
                ].map((para, i) => (
                  <p
                    key={i}
                    className={`text-sm sm:text-base ${i === 0 ? 'sm:text-base md:text-lg' : 'sm:text-sm md:text-base'}`}
                    style={{
                      color: i === 0 ? "#d4c5a0" : "#8a9bb8",
                      lineHeight: 1.7,
                      marginBottom: 12,
                      fontStyle: i === 0 ? "italic" : "normal",
                      transform: quoteVisible ? "translateY(0)" : "translateY(25px)",
                      opacity: quoteVisible ? 1 : 0,
                      transition: `all 0.7s ease ${0.3 + i * 0.15}s`,
                    }}
                  >
                    {para}
                  </p>
                ))}
              </div>

              {/* Signature area */}
              <div
                className="mt-6 sm:mt-8 pt-5 sm:pt-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 sm:gap-0"
                style={{
                  borderTop: "1px solid rgba(201,168,76,0.15)",
                  transform: quoteVisible ? "translateY(0)" : "translateY(20px)",
                  opacity: quoteVisible ? 1 : 0,
                  transition: "all 0.7s ease 0.75s",
                }}
              >
                <div className="flex-1">
                  <div
                    className="text-lg sm:text-xl md:text-2xl"
                    style={{
                      color: "#c9a84c",
                      fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                      letterSpacing: "0.04em",
                      lineHeight: 1.2,
                      marginBottom: 4,
                    }}
                  >
                    Sr Therese John FCC<br className="sm:hidden" /> <span className="hidden sm:inline">(</span><span className="sm:hidden"> </span>Sr Vettymol VJ<span className="hidden sm:inline">)</span>
                  </div>
                  <div className="text-[10px] sm:text-xs" style={{ color: "#4d6080", letterSpacing: "0.12em", fontFamily: "sans-serif" }}>
                    PRINCIPAL 
                  </div>
                </div>

                {/* School seal */}
                <div
                  className="shrink-0"
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: "50%",
                    border: "2px solid rgba(201,168,76,0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(201,168,76,0.05)",
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      border: "1px dashed rgba(201,168,76,0.4)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span className="text-sm sm:text-base" style={{ color: "#c9a84c", fontStyle: "italic", fontWeight: 700 }}>TJ</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Gold bottom accent */}
          <div
            style={{
              height: 2,
              background: "linear-gradient(90deg, transparent, #c9a84c40, transparent)",
            }}
          />
        </div>

        {/* Year badge */}
        <div
          className="flex justify-center mt-4 sm:mt-6"
          style={{
            transform: quoteVisible ? "translateY(0)" : "translateY(15px)",
            opacity: quoteVisible ? 1 : 0,
            transition: "all 0.6s ease 0.9s",
          }}
        >
          <div
            className="text-[10px] sm:text-xs"
            style={{
              color: "#4d6080",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              fontFamily: "sans-serif",
            }}
          >
            Academic Year 2025–2026
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.1; }
          50% { transform: scale(1.15); opacity: 0.18; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}