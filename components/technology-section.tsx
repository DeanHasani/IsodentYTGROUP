"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowBigLeft, ArrowBigRight } from "lucide-react"

const technologies = [
  {
    image: "/images/tech/tech-1.png",
    title: "VHF K5 Milling Machine",
    category: "MILLING",
    description:
      "High-precision 5-axis dental milling machine for zirconia, PMMA, wax, and other materials. Delivers exceptional accuracy and surface quality for crowns, bridges, and implant components.",
    link: "https://www.vhf.com/en/products/dental/dental-milling-machines/k5/",
  },
  {
    image: "/images/tech/tech-2.png",
    title: "Ynde SCANDUE Scanner",
    category: "SCANNING",
    description:
      "Advanced desktop scanner with high-resolution optical sensors for precise digital impressions. Perfect for scanning models, impressions, and articulator setups with exceptional detail.",
    link: "https://www.yndetech.com/it/sistema-digitale-per-odontotecnici/ynde-scan-due/",
  },
  {
    image: "/images/tech/tech-3.png",
    title: "Zirconia Sintering Furnace",
    category: "SINTERING",
    description:
      "Professional dental zirconia sintering furnace with precise temperature control up to 1600°C. Ensures optimal sintering of zirconia restorations with consistent results.",
    link: "https://www.baotdent.com/baot-bt-en18-dental-zirconia-sintering-furnace_p70.html",
  },
  {
    image: "/images/tech/tech-4.png",
    title: "Zubler Vario 200ZR Ceramic Furnace",
    category: "FIRING",
    description:
      "Premium ceramic firing furnace with advanced heating technology for porcelain and ceramic restorations. Features precise temperature control and uniform heat distribution.",
    link: "https://zublerusa.com/legacy-ceramic-ovens/",
  },
  {
    image: "/images/tech/tech-5.png",
    title: "Zubler Vario Press 330.e Zr",
    category: "PRESSING",
    description:
      "State-of-the-art press furnace for lithium disilicate and pressable ceramics. Combines pressing and firing capabilities for efficient production of high-quality restorations.",
    link: "https://www.zubler.de/en/products/furnaces/firing-and-press-furnaces",
  },
]

interface CardState {
  imageY: number
  imageOpacity: number
  textY: number
  textOpacity: number
}

// ─── Desktop: scroll-driven section ───────────────────────────────────────────
function TechDesktop() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [cardStates, setCardStates] = useState<CardState[]>(
    technologies.map((_, i) =>
      i === 0
        ? { imageY: 0, imageOpacity: 1, textY: 0, textOpacity: 1 }
        : { imageY: 60, imageOpacity: 0, textY: 30, textOpacity: 0 }
    )
  )

  const sectionHeight = `${(technologies.length + 1) * 100}vh`

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const handleScroll = () => {
      const rect = section.getBoundingClientRect()
      const viewportHeight = window.innerHeight
      const scrolled = Math.max(0, -rect.top)
      const totalScrollable = section.offsetHeight - viewportHeight
      const overallProgress = Math.min(scrolled / totalScrollable, 0.999)

      const totalCards = technologies.length
      const currentIndex = Math.floor(overallProgress * totalCards)
      setActiveIndex(currentIndex)

      const segmentProgress = overallProgress * totalCards - currentIndex
      const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
      const imageProgress = easeOut(Math.min(segmentProgress / 0.45, 1))
      const textProgress = easeOut(Math.max(0, (segmentProgress - 0.25) / 0.45))

      const newStates = technologies.map((_, i) => {
        if (i !== currentIndex) return { imageY: 60, imageOpacity: 0, textY: 30, textOpacity: 0 }
        return {
          imageY: (1 - imageProgress) * 60,
          imageOpacity: imageProgress,
          textY: (1 - textProgress) * 30,
          textOpacity: textProgress,
        }
      })
      setCardStates(newStates)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section ref={sectionRef} id="technology" className="relative bg-secondary" style={{ height: sectionHeight }}>
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col px-6 md:px-12 lg:px-20 pt-14 pb-6">
        <div className="mb-8 shrink-0">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3 font-semibold">Technology</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">Cutting-Edge Innovation</h2>
        </div>

        <div className="relative flex-1 w-full">
          {technologies.map((tech, index) => (
            <div key={index} className="absolute inset-0 flex gap-8 lg:gap-12"
              style={{ pointerEvents: index === activeIndex ? "auto" : "none", zIndex: index === activeIndex ? 2 : 0 }}>

              {/* IMAGE */}
              <div className="relative rounded-2xl shrink-0 bg-white"
                style={{
                  width: "45%",
                  transform: `translateY(${cardStates[index].imageY}px)`,
                  opacity: cardStates[index].imageOpacity,
                  transition: "transform 0.05s linear, opacity 0.05s linear",
                  border: "1.5px solid oklch(0.72 0.05 80 / 0.6)",
                  boxShadow: `0 0 0 4px oklch(0.98 0.005 85 / 0.7),0 0 0 5.5px oklch(0.65 0.06 75 / 0.18),0 12px 48px oklch(0.65 0.06 75 / 0.12)`,
                }}>
                <div className="absolute top-4 left-4 w-7 h-7 z-10 pointer-events-none" style={{ borderTop: "1.5px solid oklch(0.65 0.06 75 / 0.45)", borderLeft: "1.5px solid oklch(0.65 0.06 75 / 0.45)", borderRadius: "3px 0 0 0" }} />
                <div className="absolute top-4 right-4 w-7 h-7 z-10 pointer-events-none" style={{ borderTop: "1.5px solid oklch(0.65 0.06 75 / 0.45)", borderRight: "1.5px solid oklch(0.65 0.06 75 / 0.45)", borderRadius: "0 3px 0 0" }} />
                <div className="absolute bottom-4 left-4 w-7 h-7 z-10 pointer-events-none" style={{ borderBottom: "1.5px solid oklch(0.65 0.06 75 / 0.45)", borderLeft: "1.5px solid oklch(0.65 0.06 75 / 0.45)", borderRadius: "0 0 0 3px" }} />
                <div className="absolute bottom-4 right-4 w-7 h-7 z-10 pointer-events-none" style={{ borderBottom: "1.5px solid oklch(0.65 0.06 75 / 0.45)", borderRight: "1.5px solid oklch(0.65 0.06 75 / 0.45)", borderRadius: "0 0 3px 0" }} />
                <div className="absolute inset-0 p-10 md:p-14">
                  <Image src={tech.image} alt={tech.title} fill className="object-contain scale-90" priority={index === 0} />
                </div>
              </div>

              {/* TEXT */}
              <div className="flex flex-col justify-center flex-1"
                style={{
                  transform: `translateY(${cardStates[index].textY}px)`,
                  opacity: cardStates[index].textOpacity,
                  transition: "transform 0.05s linear, opacity 0.05s linear",
                }}>
                <p className="font-display font-bold mb-3 leading-none tracking-[0.18em] select-none"
                  style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "oklch(0.65 0.06 75 / 0.18)" }}>
                  {tech.category}
                </p>
                <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">{tech.title}</h3>
                <p className="text-base md:text-lg text-muted-foreground font-medium leading-relaxed mb-8 max-w-md">{tech.description}</p>
                <a href={tech.link} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold self-start transition-all duration-300 hover:brightness-110 hover:scale-105"
                  style={{ background: "oklch(0.65 0.06 75)", color: "white" }}>
                  Learn More →
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-3 pt-4 shrink-0">
          {technologies.map((_, index) => (
            <div key={index} className={`h-1.5 rounded-full transition-all duration-300 ${index <= activeIndex ? "bg-primary w-8" : "bg-muted-foreground/30 w-4"}`} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Mobile: simple tap/swipe card carousel ────────────────────────────────────
function TechMobile() {
  const [current, setCurrent] = useState(0)
  const touchStartX = useRef(0)

  const prev = () => setCurrent(i => Math.max(i - 1, 0))
  const next = () => setCurrent(i => Math.min(i + 1, technologies.length - 1))

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (diff > 40) next()
    else if (diff < -40) prev()
  }

  const tech = technologies[current]

  return (
    <section id="technology" className="bg-secondary py-16 px-4">
      <div className="mb-8">
        <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3 font-semibold">Technology</p>
        <h2 className="font-serif text-4xl font-bold text-foreground">Cutting-Edge Innovation</h2>
      </div>

      <div
        className="flex flex-col gap-5"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Image */}
        <div
          className="relative w-full rounded-2xl bg-white overflow-hidden"
          style={{
            aspectRatio: "4/3",
            border: "1.5px solid oklch(0.72 0.05 80 / 0.6)",
            boxShadow: `0 0 0 4px oklch(0.98 0.005 85 / 0.7),0 0 0 5.5px oklch(0.65 0.06 75 / 0.18),0 12px 48px oklch(0.65 0.06 75 / 0.12)`,
          }}
        >
          <div className="absolute top-3 left-3 w-5 h-5 z-10" style={{ borderTop: "1.5px solid oklch(0.65 0.06 75 / 0.45)", borderLeft: "1.5px solid oklch(0.65 0.06 75 / 0.45)", borderRadius: "3px 0 0 0" }} />
          <div className="absolute top-3 right-3 w-5 h-5 z-10" style={{ borderTop: "1.5px solid oklch(0.65 0.06 75 / 0.45)", borderRight: "1.5px solid oklch(0.65 0.06 75 / 0.45)", borderRadius: "0 3px 0 0" }} />
          <div className="absolute bottom-3 left-3 w-5 h-5 z-10" style={{ borderBottom: "1.5px solid oklch(0.65 0.06 75 / 0.45)", borderLeft: "1.5px solid oklch(0.65 0.06 75 / 0.45)", borderRadius: "0 0 0 3px" }} />
          <div className="absolute bottom-3 right-3 w-5 h-5 z-10" style={{ borderBottom: "1.5px solid oklch(0.65 0.06 75 / 0.45)", borderRight: "1.5px solid oklch(0.65 0.06 75 / 0.45)", borderRadius: "0 0 3px 0" }} />
          <div className="absolute inset-0 p-8">
            <Image
              key={current}
              src={tech.image}
              alt={tech.title}
              fill
              className="object-contain scale-90"
              priority
            />
          </div>
        </div>

        {/* Text */}
        <div key={current} style={{ animation: "fadeUp 0.35s ease forwards" }}>
          <p className="font-display font-bold mb-1 tracking-[0.18em] select-none"
            style={{ fontSize: "2rem", color: "oklch(0.65 0.06 75 / 0.18)" }}>
            {tech.category}
          </p>
          <h3 className="font-serif text-3xl font-bold text-foreground mb-3 leading-tight">{tech.title}</h3>
          <p className="text-base text-muted-foreground font-medium leading-relaxed mb-5">{tech.description}</p>
          <a href={tech.link} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-base font-semibold transition-all duration-300"
            style={{ background: "oklch(0.65 0.06 75)", color: "white" }}>
            Learn More →
          </a>
        </div>

        {/* Nav row */}
        <div className="flex items-center justify-between mt-2">
          <button
            onClick={prev}
            disabled={current === 0}
            className="transition-all duration-200 disabled:opacity-25 active:scale-90"
            style={{ color: "oklch(0.65 0.06 75)", background: "none", border: "none", padding: 0 }}
            onMouseDown={e => (e.currentTarget.querySelector("svg") as SVGElement | null)?.style.setProperty("fill", "oklch(0.65 0.06 75)")}
            onMouseUp={e => (e.currentTarget.querySelector("svg") as SVGElement | null)?.style.setProperty("fill", "transparent")}
            onTouchStart={e => (e.currentTarget.querySelector("svg") as SVGElement | null)?.style.setProperty("fill", "oklch(0.65 0.06 75)")}
            onTouchEnd={e => (e.currentTarget.querySelector("svg") as SVGElement | null)?.style.setProperty("fill", "transparent")}
          >
            <ArrowBigLeft size={36} strokeWidth={1.5} style={{ fill: "transparent", transition: "fill 0.15s ease" }} />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {technologies.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: i === current ? "2rem" : "0.75rem",
                  background: i === current ? "oklch(0.65 0.06 75)" : "oklch(0.65 0.06 75 / 0.25)",
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            disabled={current === technologies.length - 1}
            className="transition-all duration-200 disabled:opacity-25 active:scale-90"
            style={{ color: "oklch(0.65 0.06 75)", background: "none", border: "none", padding: 0 }}
            onMouseDown={e => (e.currentTarget.querySelector("svg") as SVGElement | null)?.style.setProperty("fill", "oklch(0.65 0.06 75)")}
            onMouseUp={e => (e.currentTarget.querySelector("svg") as SVGElement | null)?.style.setProperty("fill", "transparent")}
            onTouchStart={e => (e.currentTarget.querySelector("svg") as SVGElement | null)?.style.setProperty("fill", "oklch(0.65 0.06 75)")}
            onTouchEnd={e => (e.currentTarget.querySelector("svg") as SVGElement | null)?.style.setProperty("fill", "transparent")}
          >
            <ArrowBigRight size={36} strokeWidth={1.5} style={{ fill: "transparent", transition: "fill 0.15s ease" }} />
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}

// ─── Exported component — picks mobile or desktop based on screen ──────────────
export function TechnologySection() {
  const [isMobile, setIsMobile] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    setMounted(true)
    window.addEventListener("resize", check)
    return () => window.removeEventListener("resize", check)
  }, [])

  if (!mounted) return null

  return isMobile ? <TechMobile /> : <TechDesktop />
}