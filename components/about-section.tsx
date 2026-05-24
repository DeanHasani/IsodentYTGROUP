"use client"

import { useEffect, useRef, useCallback } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: "/abouticons/medal.png",
    title: "Excellence",
    description: "Award-winning dental care with the highest standards of quality and precision.",
  },
  {
    icon: "/abouticons/heart.png",
    title: "Comfort",
    description: "A calming environment designed to make every visit a relaxing experience.",
  },
  {
    icon: "/abouticons/safety.png",
    title: "Safety",
    description: "State-of-the-art sterilization and the latest safety protocols for your peace of mind.",
  },
  {
    icon: "/abouticons/team.png",
    title: "Expert Team",
    description: "Highly trained professionals dedicated to your oral health and beautiful smile.",
  },
  {
    icon: "/abouticons/rate.png",
    title: "Highly Rated",
    description: "Consistently praised by our patients, earning top ratings for care, comfort, and outstanding results.",
  },
  {
    icon: "/abouticons/tech.png",
    title: "Future Tech",
    description: "We bring the latest dental innovations to every treatment using cutting-edge equipment.",
  },
]

function TiltCard({ feature }: { feature: (typeof features)[0] }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const circleRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const rotateX = ((y - cy) / cy) * -8
    const rotateY = ((x - cx) / cx) * 8
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`
    if (circleRef.current) { circleRef.current.style.background = "oklch(0.65 0.06 75)"; const img = circleRef.current.querySelector("img"); if (img) (img as HTMLImageElement).style.filter = "brightness(0) invert(1)"; }
  }, [])

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = `perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)`
    if (circleRef.current) { circleRef.current.style.background = "oklch(0.92 0.015 80)"; const img = circleRef.current.querySelector("img"); if (img) (img as HTMLImageElement).style.filter = "none"; }
  }, [])

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="bg-card p-6 sm:p-8 md:p-10 rounded-2xl border border-border hover:shadow-xl transition-shadow duration-300"
      style={{ transformStyle: "preserve-3d", transition: "transform 0.15s ease, box-shadow 0.3s ease" }}
    >
      <div
        ref={circleRef}
        className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mb-4 sm:mb-5 md:mb-7"
        style={{ background: "oklch(0.92 0.015 80)", transition: "background 0.3s ease" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={feature.icon}
          alt={feature.title}
          width={24}
          height={24}
          style={{ objectFit: "contain", width: "24px", height: "24px" }}
        />
      </div>
      <h3 className="font-serif text-xl sm:text-2xl font-bold text-foreground mb-2 sm:mb-3">
        {feature.title}
      </h3>
      <p className="text-muted-foreground text-sm sm:text-base leading-relaxed font-medium">
        {feature.description}
      </p>
    </div>
  )
}

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const row0Ref = useRef<HTMLDivElement>(null)
  const row1Ref = useRef<HTMLDivElement>(null)
  const row2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current?.children ?? [], {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          once: true,
        },
      })

      const rows = [row0Ref, row1Ref, row2Ref]
      rows.forEach((rowRef) => {
        const cards = rowRef.current?.children ?? []
        gsap.set(cards, { y: 60, opacity: 0 })
        gsap.to(cards, {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rowRef.current,
            start: "top 85%",
            once: true,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const rows = [
    features.slice(0, 2),
    features.slice(2, 4),
    features.slice(4, 6),
  ]
  const rowRefs = [row0Ref, row1Ref, row2Ref]

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-16 md:py-24 lg:py-32 bg-secondary"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">

          {/* Left — text */}
          <div ref={headingRef} className="lg:w-2/5 lg:sticky lg:top-32 shrink-0">
            <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-semibold">
              About Us
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-5 text-balance">
              Dedicated to Your Perfect Smile
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground font-medium leading-relaxed">
              At ISODENT YT, we combine advanced dental technology with a warm,
              personalized approach. Our mission is to provide exceptional care
              that exceeds your expectations.
            </p>

            <div className="mt-8 md:mt-10">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-5 text-balance">
                Mission
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground font-medium leading-relaxed">
                At Isodent YT we aim to accelerate delivery time without compromising the quality of the work.
                The secret lies in the selection of materials at the right height, moving away from scarce raw materials,
                and the avant-garde technology that allows us to minimize errors and complete the work in record time.
              </p>
            </div>
          </div>

          {/* Right — cards in 3 rows of 2 */}
          <div className="lg:w-3/5 flex flex-col gap-4 sm:gap-6 w-full">
            {rows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                ref={rowRefs[rowIndex]}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
              >
                {row.map((feature, index) => (
                  <TiltCard key={index} feature={feature} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}