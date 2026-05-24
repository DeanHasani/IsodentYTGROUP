"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    number: "01",
    title: "Implant Work",
    subtitles: ["All on 4", "All on 6", "All on 8", "Bridges & Crowns"],
    images: [
      "/images/services/implant/implant-1.jpg",
      "/images/services/implant/implant-2.jpg",
      "/images/services/implant/implant-3.jpg",
      "/images/services/implant/implant-4.jpg",
    ],
  },
  {
    number: "02",
    title: "Disilicate Work",
    subtitles: ["Inlay / Onlay / Overlay", "Veneers", "Full Anatomy"],
    images: [
      "/images/services/disilicate/disilicate-1.jpg",
      "/images/services/disilicate/disilicate-2.jpg",
      "/images/services/disilicate/disilicate-3.jpg",
      "/images/services/disilicate/disilicate-4.jpg",
    ],
  },
  {
    number: "03",
    title: "Zirconia / Zircon Ceramic",
    subtitles: [],
    images: [
      "/images/services/zirconia/zirconia-1.jpg",
      "/images/services/zirconia/zirconia-2.jpg",
      "/images/services/zirconia/zirconia-3.jpg",
      "/images/services/zirconia/zirconia-4.jpg",
    ],
  },
  {
    number: "04",
    title: "Metal Ceramic Work",
    subtitles: [],
    images: [
      "/images/services/metal/metal-1.jpg",
      "/images/services/metal/metal-2.jpg",
      "/images/services/metal/metal-3.jpg",
      "/images/services/metal/metal-4.jpg",
    ],
  },
  {
    number: "05",
    title: "Provisional Work",
    subtitles: ["Crowns", "Immediate Fillings"],
    images: [
      "/images/services/provisional/provisional-1.jpg",
      "/images/services/provisional/provisional-2.jpg",
      "/images/services/provisional/provisional-3.jpg",
      "/images/services/provisional/provisional-4.jpg",
    ],
  },
  {
    number: "06",
    title: "Waxup",
    subtitles: [],
    images: [
      "/images/services/waxup/waxup-1.jpg",
      "/images/services/waxup/waxup-2.jpg",
      "/images/services/waxup/waxup-3.jpg",
      "/images/services/waxup/waxup-4.jpg",
    ],
  },
  {
    number: "07",
    title: "Bite",
    subtitles: [],
    images: [
      "/images/services/bite/bite-1.jpg",
      "/images/services/bite/bite-2.jpg",
      "/images/services/bite/bite-3.jpg",
      "/images/services/bite/bite-4.jpg",
    ],
  },
]

function ServiceRow({ service, index }: { service: typeof services[0]; index: number }) {
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(false)
  const galleryRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = galleryRef.current
    if (!el) return
    if (open) {
      gsap.fromTo(el,
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.5, ease: "power3.out" }
      )
    } else {
      gsap.to(el, { height: 0, opacity: 0, duration: 0.4, ease: "power3.in" })
    }
  }, [open])

  const titleShifted = hovered || open
  const arrowActive = hovered || open

  return (
    <div className="relative border-b border-border">
      {/* Row header */}
      <div
        className="flex items-center justify-between py-5 md:py-8 gap-3 sm:gap-6 cursor-pointer"
        onClick={() => setOpen(o => !o)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Left — number + title */}
        <div className="flex items-center gap-3 sm:gap-6 md:gap-10 flex-1 min-w-0">
          <span
            className="font-serif text-2xl md:text-2xl lg:text-3xl font-bold shrink-0 transition-colors duration-300"
            style={{ color: (hovered || open) ? "oklch(0.65 0.06 75)" : "oklch(0.75 0.02 60)" }}
          >
            {service.number}
          </span>
          <h3
            className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold transition-all duration-300 truncate"
            style={{
              transform: titleShifted ? "translateX(6px)" : "translateX(0px)",
              color: titleShifted ? "oklch(0.25 0.02 60)" : "oklch(0.35 0.02 60)",
            }}
          >
            {service.title}
          </h3>
        </div>

        {/* Right — subtitles (desktop only) + arrow */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <div className="hidden md:flex flex-row-reverse gap-3 overflow-visible">
            {[...service.subtitles].reverse().map((sub, si) => (
              <span
                key={si}
                className="font-medium rounded-full border transition-all duration-300 shrink-0"
                style={{
                  borderColor: open ? "oklch(0.65 0.06 75)" : "oklch(0.85 0.02 75)",
                  color: open ? "oklch(0.65 0.06 75)" : "oklch(0.55 0.02 60)",
                  background: open ? "oklch(0.65 0.06 75 / 0.08)" : "transparent",
                  fontSize: open ? "0.9rem" : "0.75rem",
                  padding: open ? "0.35rem 1.1rem" : "0.25rem 0.8rem",
                }}
              >
                {sub}
              </span>
            ))}
          </div>

          {/* Arrow */}
          <div
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-300 shrink-0"
            style={{
              background: arrowActive ? "oklch(0.65 0.06 75)" : "transparent",
              border: "1.5px solid",
              borderColor: arrowActive ? "oklch(0.65 0.06 75)" : "oklch(0.85 0.02 75)",
            }}
          >
            <svg
              width="13" height="13" viewBox="0 0 14 14"
              fill="none"
              style={{
                transform: open ? "rotate(90deg)" : "rotate(0deg)",
                transition: "transform 0.35s ease",
              }}
            >
              <path
                d="M2 7h10M7 2l5 5-5 5"
                stroke={arrowActive ? "white" : "oklch(0.65 0.06 75)"}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Expanding gallery */}
      <div
        ref={galleryRef}
        style={{ height: 0, overflow: "hidden", opacity: 0 }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 pb-6 sm:pb-8">
          {service.images.map((src, i) => (
            <div
              key={i}
              className="relative aspect-4/3 rounded-lg overflow-hidden bg-muted"
              style={{
                animation: open ? `fadeSlideUp 0.4s ease forwards ${i * 0.07}s` : "none",
                opacity: 0,
              }}
            >
              <Image
                src={src}
                alt={`${service.title} ${i + 1}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Akaroa underline sweep */}
      <div
        className="absolute bottom-0 left-0 h-px transition-all duration-500 ease-out"
        style={{
          width: open ? "100%" : "0%",
          background: "oklch(0.65 0.06 75)",
        }}
      />

      <style jsx>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current?.children ?? [], {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          once: true,
        },
      })

      const rows = listRef.current?.children ?? []
      gsap.set(rows, { opacity: 0, x: -40 })
      gsap.to(rows, {
        opacity: 1,
        x: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: listRef.current,
          start: "top 80%",
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-16 md:py-24 lg:py-32 bg-secondary"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div ref={headingRef} className="mb-10 md:mb-16 lg:mb-20">
          <p
            className="text-sm tracking-[0.3em] uppercase font-semibold mb-4"
            style={{ color: "oklch(0.65 0.06 75)" }}
          >
            Services
          </p>
          {/* Raised font sizes across all breakpoints */}
          <h2 className="font-serif text-5xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance">
            What We Offer
          </h2>
        </div>

        <div ref={listRef} className="divide-y divide-border">
          {services.map((service, index) => (
            <ServiceRow key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}