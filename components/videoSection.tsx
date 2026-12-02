"use client";

import { useState } from "react";

interface Video {
  id: string;
  title: string;
  tag: string;
  duration: string;
  meta: string;
}

const videos: Video[] = [
  {
    id: "NOymXnaXEqc",
    title: "Karate Competition Winners 2026",
    tag: "Events",
    duration: "0:30",
    meta: "Extracurricular & Fun",
  },
  {
    id: "ol6zIlPenrQ",
    title: "Friday Activities & Fun Moments",
    tag: "Events",
    duration: "1:23",
    meta: "Extracurricular & Fun",
  },
  {
    id: "dHRXfi60q14",
    title: "Polite Words & Friendly Gestures",
    tag: "Academics",
    duration: "0:45",
    meta: "Academics & Learning",
  },
  {
    id: "hIvolD-_5Rs",
    title: "Pink Day Celebration Highlights",
    tag: "Events",
    duration: "2:24",
    meta: "Events & Celebrations",
  },
  {
    id: "ZMgnZk_oAwM",
    title: "SPL and ASPL Election",
    tag: "Events",
    duration: "1:31",
    meta: "Students Election",
  },
//   {
//     id: "LXb3EKWsInQ",
//     title: "School Campus Tour",
//     tag: "Campus",
//     duration: "5:10",
//     meta: "Campus Life",
//   },
//   {
//     id: "tgbNymZ7vqY",
//     title: "Science Fair & Project Expo",
//     tag: "Academics",
//     duration: "6:02",
//     meta: "STEM Activities",
//   },
//   {
//     id: "pRpeEdMmmQ0",
//     title: "Parent-Teacher Meet 2024",
//     tag: "Community",
//     duration: "3:48",
//     meta: "Parent Engagement",
//   },
];

const stats = [
  { value: "40+", label: "Years of Excellence" },
  { value: "2000+", label: "Happy Families" },
  { value: "4.9★", label: "Avg. Rating" },
  { value: "100%", label: "Parent Satisfaction" },
];

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M5 3L15 9L5 15V3Z" fill="#0a0f2c" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 4L16 16M16 4L4 16" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

interface VideoCardProps {
  video: Video;
  onPlay: (id: string) => void;
}

function VideoCard({ video, onPlay }: VideoCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={() => onPlay(video.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#111830",
        borderRadius: "12px",
        overflow: "hidden",
        border: `1px solid ${hovered ? "#c9a84c" : "#1e2d55"}`,
        cursor: "pointer",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        transition: "transform 0.25s ease, border-color 0.25s ease",
      }}
    >
      {/* Thumbnail */}
      <div style={{ position: "relative", width: "100%", aspectRatio: "16/9", overflow: "hidden" }}>
        <img
          src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
          alt={video.title}
          loading="lazy"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transform: hovered ? "scale(1.04)" : "scale(1)",
            transition: "transform 0.3s ease",
          }}
        />
        {/* Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: hovered ? "rgba(10,15,44,0.2)" : "rgba(10,15,44,0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background 0.25s ease",
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "50%",
              background: "#c9a84c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: hovered ? "scale(1.12)" : "scale(1)",
              boxShadow: hovered ? "0 0 0 10px rgba(201,168,76,0.15)" : "0 0 0 0 rgba(201,168,76,0.4)",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
            }}
          >
            <span style={{ marginLeft: "3px", display: "flex" }}>
              <PlayIcon />
            </span>
          </div>
        </div>

        {/* Tag */}
        <span
          style={{
            position: "absolute",
            top: "10px",
            left: "10px",
            background: "#c9a84c",
            color: "#0a0f2c",
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "1px",
            textTransform: "uppercase",
            padding: "3px 8px",
            borderRadius: "4px",
          }}
        >
          {video.tag}
        </span>

        {/* Duration */}
        <span
          style={{
            position: "absolute",
            bottom: "8px",
            right: "10px",
            background: "rgba(10,15,44,0.85)",
            color: "#c9a84c",
            fontSize: "11px",
            fontWeight: 600,
            padding: "2px 7px",
            borderRadius: "4px",
            letterSpacing: "0.5px",
          }}
        >
          {video.duration}
        </span>
      </div>

      {/* Info */}
      <div style={{ padding: "1rem 1.1rem" }}>
        <p
          style={{
            fontSize: "0.95rem",
            fontWeight: 600,
            color: "#e8eaf6",
            marginBottom: "0.4rem",
            lineHeight: 1.4,
          }}
        >
          {video.title}
        </p>
        <p style={{ fontSize: "0.78rem", color: "#5566a0", display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ color: "#c9a84c" }}>▶</span>
          {video.meta}
        </p>
      </div>
    </div>
  );
}

interface ModalProps {
  videoId: string | null;
  onClose: () => void;
}

function VideoModal({ videoId, onClose }: ModalProps) {
  if (!videoId) return null;

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(5,8,22,0.92)",
        zIndex: 999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
      }}
    >
      <div style={{ width: "100%", maxWidth: "820px", position: "relative" }}>
        <button
          onClick={onClose}
          aria-label="Close video"
          style={{
            position: "absolute",
            top: "-40px",
            right: 0,
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "4px",
          }}
        >
          <CloseIcon />
        </button>
        <div
          style={{
            aspectRatio: "16/9",
            width: "100%",
            borderRadius: "10px",
            overflow: "hidden",
            border: "1px solid #1e2d55",
            background: "#000",
          }}
        >
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            allow="autoplay; encrypted-media"
            allowFullScreen
            style={{ width: "100%", height: "100%", border: "none", display: "block" }}
            title="School video"
          />
        </div>
      </div>
    </div>
  );
}

export function VideoSection() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <>
      <section
        style={{
          background: "#0a0f2c",
          padding: "4rem 1.5rem",
          fontFamily: "'Segoe UI', sans-serif",
          color: "#fff",
        }}
      >
        {/* Header */}
        <p
          style={{
            textAlign: "center",
            fontSize: "11px",
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: "#c9a84c",
            marginBottom: "0.6rem",
          }}
        >
          Learning with Fun at Vimala
        </p>

        <h2
          style={{
            textAlign: "center",
            fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
            fontWeight: 700,
            color: "#fff",
            lineHeight: 1.2,
            marginBottom: "0.5rem",
          }}
        >
          See Our School{" "}
          <span style={{ color: "#c9a84c" }}>In Action</span>
        </h2>

        {/* Divider */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            margin: "1rem auto 1.8rem",
          }}
        >
          <div style={{ width: "48px", height: "1px", background: "#c9a84c", opacity: 0.5 }} />
          <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#c9a84c" }} />
          <div style={{ width: "48px", height: "1px", background: "#c9a84c", opacity: 0.5 }} />
        </div>

        <p
          style={{
            textAlign: "center",
            color: "#8899bb",
            fontSize: "0.95rem",
            maxWidth: "520px",
            margin: "0 auto 2.5rem",
            lineHeight: 1.6,
          }}
        >
          From classrooms to Extracurricular Activities - watch the moments that make Vimala a place where children truly grow.
        </p>

        {/* Stats Bar */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "1.5rem 2.5rem",
            borderTop: "1px solid #1e2d55",
            borderBottom: "1px solid #1e2d55",
            padding: "1.5rem 1rem",
            maxWidth: "860px",
            margin: "0 auto 2.2rem",
          }}
        >
          {stats.map((s) => (
            <div
              key={s.label}
              style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem", color: "#8899bb" }}
            >
              <strong style={{ color: "#c9a84c", fontSize: "1rem" }}>{s.value}</strong>
              {s.label}
            </div>
          ))}
        </div>
        

        {/* Video Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
            maxWidth: "1100px",
            margin: "0 auto 2rem",
          }}
        >
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} onPlay={setActiveVideo} />
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <a
            href="#admissions"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "#c9a84c",
              color: "#0a0f2c",
              fontSize: "0.9rem",
              fontWeight: 700,
              padding: "0.75rem 2rem",
              borderRadius: "8px",
              textDecoration: "none",
              letterSpacing: "0.3px",
              transition: "background 0.2s",
            }}
          >
            Apply for Admission →
          </a>
        </div>
      </section>

      {/* Modal */}
      <VideoModal videoId={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}