"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const galleryImages = [
  { src: "/images/gallery/gallery-1.jpg", alt: "Reception Area" },
  { src: "/images/gallery/gallery-2.jpg", alt: "Treatment Room" },
  { src: "/images/gallery/gallery-3.jpg", alt: "Clinic Hallway" },
  { src: "/images/gallery/gallery-4.jpg", alt: "Dental Equipment" },
  { src: "/images/gallery/gallery-5.jpg", alt: "Waiting Lounge" },
  { src: "/images/gallery/gallery-6.jpg", alt: "Sterilization Room" },
]

export function GallerySection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [imageStates, setImageStates] = useState<{ y: number; opacity: number; scale: number }[]>(
    galleryImages.map((_, i) => ({
      y: i === 0 ? 0 : 100,
      opacity: i === 0 ? 1 : 0,
      scale: i === 0 ? 1 : 0.9,
    }))
  )

  const sectionHeight = `${(galleryImages.length + 1) * 100}vh`

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const handleScroll = () => {
      const rect = section.getBoundingClientRect()
      const sectionHeight = section.offsetHeight
      const viewportHeight = window.innerHeight

      const scrollableDistance = sectionHeight - viewportHeight
      const scrolled = -rect.top
      const p = Math.max(0, Math.min(1, scrolled / scrollableDistance))
      setProgress(p)

      const numImages = galleryImages.length
      const currentIndex = Math.min(Math.floor(p * numImages), numImages - 1)
      setActiveIndex(currentIndex)

      const newStates = galleryImages.map((_, index) => {
        if (index < currentIndex) {
          return { y: 0, opacity: 1, scale: 1 }
        } else if (index === currentIndex) {
          const localStart = index / numImages
          const localEnd = (index + 1) / numImages
          const localProgress = Math.max(0, Math.min(1, (p - localStart) / ((localEnd - localStart) * 0.55)))
          const eased = 1 - Math.pow(1 - localProgress, 3)
          return {
            y: (1 - eased) * 100,
            opacity: Math.min(eased * 1.5, 1),
            scale: 0.9 + eased * 0.1,
          }
        } else {
          return { y: 100, opacity: 0, scale: 0.9 }
        }
      })

      setImageStates(newStates)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // "A Glimpse Inside" — original shrink logic, untouched
  const firstSlotEnd = 1 / galleryImages.length
  const titleProgress = Math.min(1, progress / firstSlotEnd)
  const eased = 1 - Math.pow(1 - titleProgress, 3)

  // Smaller base font on mobile via clamp
  const fontSizeRem = 4 - eased * 2

  const topPct = 42 * (1 - eased)
  const leftPct = 50 * (1 - eased)
  const translateX = -50 * (1 - eased)
  const translateY = -50 * (1 - eased)
  const topRem = eased * 2
  const leftRem = eased * 2

  const titleStyle: React.CSSProperties = {
    position: "absolute",
    top: `calc(${topPct}% + ${topRem}rem)`,
    left: `calc(${leftPct}% + ${leftRem}rem)`,
    transform: `translate(${translateX}%, ${translateY}%)`,
    zIndex: 60,
    pointerEvents: "none",
    maxWidth: "calc(100% - 2rem)",
  }

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative bg-secondary"
      style={{ height: sectionHeight }}
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden p-2 sm:p-3 flex flex-col">

        {/* "Our Space" label */}
        <div className="text-center py-1.5 sm:py-2 shrink-0 z-50">
          <p
            className="text-xs sm:text-sm tracking-[0.3em] uppercase font-semibold"
            style={{ color: "oklch(0.65 0.06 75)" }}
          >
            Our Space
          </p>
        </div>

        {/* Image container — Akaroa border */}
        <div
          className="relative w-full flex-1 overflow-hidden rounded-xl sm:rounded-2xl min-h-0"
          style={{
            border: "1.5px solid oklch(0.72 0.05 80 / 0.55)",
            boxShadow: `
              0 0 0 3px oklch(0.98 0.005 85 / 0.65),
              0 0 0 4.5px oklch(0.65 0.06 75 / 0.18),
              0 10px 40px oklch(0.65 0.06 75 / 0.1)
            `,
          }}
        >
          {/* Corner bracket ornaments */}
          <div className="absolute top-2 left-2 sm:top-3 sm:left-3 w-5 h-5 sm:w-7 sm:h-7 z-50 pointer-events-none" style={{ borderTop: "1.5px solid oklch(0.65 0.06 75 / 0.5)", borderLeft: "1.5px solid oklch(0.65 0.06 75 / 0.5)", borderRadius: "4px 0 0 0" }} />
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 w-5 h-5 sm:w-7 sm:h-7 z-50 pointer-events-none" style={{ borderTop: "1.5px solid oklch(0.65 0.06 75 / 0.5)", borderRight: "1.5px solid oklch(0.65 0.06 75 / 0.5)", borderRadius: "0 4px 0 0" }} />
          <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 w-5 h-5 sm:w-7 sm:h-7 z-50 pointer-events-none" style={{ borderBottom: "1.5px solid oklch(0.65 0.06 75 / 0.5)", borderLeft: "1.5px solid oklch(0.65 0.06 75 / 0.5)", borderRadius: "0 0 0 4px" }} />
          <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 w-5 h-5 sm:w-7 sm:h-7 z-50 pointer-events-none" style={{ borderBottom: "1.5px solid oklch(0.65 0.06 75 / 0.5)", borderRight: "1.5px solid oklch(0.65 0.06 75 / 0.5)", borderRadius: "0 0 4px 0" }} />

          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="absolute inset-0"
              style={{
                transform: `translateY(${imageStates[index].y}vh) scale(${imageStates[index].scale})`,
                opacity: imageStates[index].opacity,
                zIndex: index <= activeIndex ? galleryImages.length + index : index,
              }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-linear-to-t from-foreground/50 via-transparent to-transparent" />
              <div className="absolute bottom-5 sm:bottom-8 left-4 sm:left-8 right-4 sm:right-8">
                <p className="text-card text-base sm:text-xl md:text-2xl font-bold drop-shadow-lg">
                  {image.alt}
                </p>
              </div>
            </div>
          ))}

          {/* "A Glimpse Inside" — original logic intact */}
          <div style={titleStyle}>
            <h2
              className="font-serif font-bold text-foreground"
              style={{
                fontSize: `clamp(1.6rem, ${fontSizeRem}vw + 1rem, ${fontSizeRem}rem)`,
                lineHeight: 1.1,
                textAlign: eased < 0.5 ? "center" : "left",
                whiteSpace: eased > 0.8 ? "nowrap" : "normal",
              }}
            >
              A Glimpse Inside
            </h2>
          </div>

          {/* Progress dots */}
          <div className="absolute bottom-4 sm:bottom-8 left-0 right-0 flex justify-center gap-2 sm:gap-3 z-50">
            {galleryImages.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 ${
                  index <= activeIndex ? "bg-white scale-110" : "bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}