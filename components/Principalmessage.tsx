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
      className="min-h-screen flex items-center justify-center py-16 px-4"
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
            width: 500,
            height: 500,
            top: "-100px",
            right: "-100px",
            background: "radial-gradient(circle, #c9a84c 0%, transparent 70%)",
            animation: "pulse 6s ease-in-out infinite",
          }}
        />
        <div
          className="absolute rounded-full opacity-5"
          style={{
            width: 400,
            height: 400,
            bottom: "-80px",
            left: "-80px",
            background: "radial-gradient(circle, #3a5298 0%, transparent 70%)",
            animation: "pulse 8s ease-in-out infinite reverse",
          }}
        />
      </div>

      <div className="relative max-w-4xl w-full mx-auto">
        {/* Header card */}
        <div
          className="relative rounded-3xl overflow-hidden shadow-2xl"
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
              height: 4,
              background: "linear-gradient(90deg, transparent, #c9a84c, #e8c96d, #c9a84c, transparent)",
            }}
          />

          <div className="flex flex-col md:flex-row gap-0">
            {/* Left panel — Profile */}
            <div
              className="flex flex-col items-center justify-center py-12 px-10 md:w-80 shrink-0"
              style={{
                background: "linear-gradient(180deg, rgba(201,168,76,0.07) 0%, rgba(201,168,76,0.02) 100%)",
                borderRight: "1px solid rgba(201,168,76,0.15)",
              }}
            >


              {/* Avatar ring */}
              <div
                className="relative mb-5"
                style={{
                  transform: visible ? "scale(1)" : "scale(0.7)",
                  opacity: visible ? 1 : 0,
                  transition: "all 0.9s cubic-bezier(0.34,1.56,0.64,1) 0.3s",
                }}
              >

              </div>

              <img
                src={principalImg.src}
                className="rounded-md mb-5 object-cover"
                alt="Principal's portrait"              />   

              {/* Name */}
              <h2
                style={{
                  color: "#f0e6c8",
                  fontSize: 22,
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
                style={{
                  color: "#c9a84c",
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  marginBottom: 20,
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
                  marginBottom: 20,
                  opacity: textVisible ? 1 : 0,
                  transition: "opacity 0.5s ease 0.8s",
                }}
              />

              {/* Credential */}
              <div
                className="flex items-center gap-3 w-full"
                style={{
                  background: "rgba(201,168,76,0.07)",
                  border: "1px solid rgba(201,168,76,0.18)",
                  borderRadius: 12,
                  padding: "10px 14px",
                  transform: textVisible ? "translateY(0)" : "translateY(15px)",
                  opacity: textVisible ? 1 : 0,
                  transition: "all 0.7s ease 0.85s",
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 8,
                    background: "rgba(201,168,76,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="#c9a84c" strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="#c9a84c" strokeWidth="1.8" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <div style={{ color: "#e8c96d", fontSize: 13, fontWeight: 600, fontFamily: "sans-serif" }}>Msc,. B.Ed and BCC</div>
                  <div style={{ color: "#8a9bb8", fontSize: 11, fontFamily: "sans-serif" }}>Educational Leadership</div>
                </div>
              </div>
            </div>

            {/* Right panel — Message */}
            <div className="flex-1 py-12 px-10 flex flex-col justify-between">
              {/* Section label */}
              <div
                style={{
                  transform: quoteVisible ? "translateX(0)" : "translateX(30px)",
                  opacity: quoteVisible ? 1 : 0,
                  transition: "all 0.7s ease 0s",
                }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div style={{ width: 28, height: 2, background: "#c9a84c" }} />
                  <span
                    style={{
                      color: "#c9a84c",
                      fontSize: 10,
                      letterSpacing: "0.22em",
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
                style={{
                  color: "rgba(201,168,76,0.2)",
                  fontSize: 96,
                  lineHeight: 0.7,
                  fontFamily: "Georgia, serif",
                  marginBottom: 16,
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
                    style={{
                      color: i === 0 ? "#d4c5a0" : "#8a9bb8",
                      fontSize: i === 0 ? 16 : 14,
                      lineHeight: 1.85,
                      marginBottom: 16,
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
                className="mt-8 pt-6 flex items-end justify-between"
                style={{
                  borderTop: "1px solid rgba(201,168,76,0.15)",
                  transform: quoteVisible ? "translateY(0)" : "translateY(20px)",
                  opacity: quoteVisible ? 1 : 0,
                  transition: "all 0.7s ease 0.75s",
                }}
              >
                <div>
                  <div
                    style={{
                      color: "#c9a84c",
                      fontSize: 22,
                      fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                      letterSpacing: "0.04em",
                      lineHeight: 1,
                      marginBottom: 4,
                    }}
                  >
                    Sr Therese John FCC  (Sr Vettymol VJ)
                  </div>
                  <div style={{ color: "#4d6080", fontSize: 11, letterSpacing: "0.12em", fontFamily: "sans-serif" }}>
                    PRINCIPAL 
                  </div>
                </div>

                {/* School seal */}
                <div
                  className="shrink-0"
                  style={{
                    width: 60,
                    height: 60,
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
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      border: "1px dashed rgba(201,168,76,0.4)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ color: "#c9a84c", fontSize: 16, fontStyle: "italic", fontWeight: 700 }}>TJ</span>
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
          className="flex justify-center mt-6"
          style={{
            transform: quoteVisible ? "translateY(0)" : "translateY(15px)",
            opacity: quoteVisible ? 1 : 0,
            transition: "all 0.6s ease 0.9s",
          }}
        >
          <div
            style={{
              color: "#4d6080",
              fontSize: 11,
              letterSpacing: "0.2em",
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