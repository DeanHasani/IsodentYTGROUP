"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ChevronDown, ArrowRight } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

function useCountUp(end: number, duration: number = 2, decimals: number = 0) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    let startTime: number | null = null
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      setCount(parseFloat((eased * end).toFixed(decimals)))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, end, duration, decimals])

  return { count, ref }
}

function StatCard({ stat }: { stat: { end: number; suffix: string; label: string; display: (n: number) => string } }) {
  const decimals = stat.end % 1 !== 0 ? 1 : 0
  const { count, ref } = useCountUp(stat.end, 3.5, decimals)

  return (
    <div
      ref={ref}
      className="flex flex-col items-center text-center py-2.5 px-2 rounded-xl cursor-default transition-all duration-300 hover:scale-105"
      style={{ border: "1px solid oklch(0.65 0.06 75 / 0.5)" }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.background = "oklch(0.65 0.06 75)"
        ;(el.querySelector(".stat-value") as HTMLElement).style.color = "white"
        ;(el.querySelector(".stat-label") as HTMLElement).style.color = "white"
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.background = "transparent"
        ;(el.querySelector(".stat-value") as HTMLElement).style.color = "oklch(0.72 0.06 75)"
        ;(el.querySelector(".stat-label") as HTMLElement).style.color = "rgba(255,255,255,0.5)"
      }}
    >
      <p
        className="stat-value font-serif text-2xl font-bold transition-colors duration-300"
        style={{ color: "oklch(0.72 0.06 75)" }}
      >
        {stat.display(count)}
      </p>
      <p
        className="stat-label text-sm font-medium mt-0.5 transition-colors duration-300"
        style={{ color: "rgba(255,255,255,0.5)" }}
      >
        {stat.label}
      </p>
    </div>
  )
}

const stats = [
  { end: 10000, suffix: "k+", label: "Patients", display: (n: number) => `${Math.floor(n/1000)}k+` },
  { end: 12, suffix: "+", label: "Years", display: (n: number) => `${Math.floor(n)}+` },
  { end: 5.0, suffix: "★", label: "Rating", display: (n: number) => `${n.toFixed(1)}★` },
]

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })

      gsap.to(contentRef.current, {
        opacity: 0,
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "50% top",
          scrub: true,
        },
      })

      gsap.from(".hero-animate", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.1,
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={heroRef} className="relative h-screen overflow-hidden bg-secondary px-3 pt-3">
      {/* Background image */}
      <div className="absolute inset-x-3 top-1 bottom-0 rounded-2xl overflow-hidden">
        <div ref={imageRef} className="absolute inset-5 -top-90 scale-110">
          <Image
            src="/images/hero-dental.jpg"
            alt="ISODENT YT Dental Clinic Interior"
            fill
            className="object-cover object-top"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 h-full flex items-center justify-between px-5 sm:px-10 md:px-16 lg:px-20 gap-12 pt-20"
      >
        {/* LEFT — full width on mobile, half on desktop */}
        <div className="flex flex-col items-start justify-center w-full lg:w-auto">
          <div className="hero-animate mb-3 md:mb-4">
            <Image
              src="/logo.png"
              alt="ISODENT YT"
              width={0}
              height={0}
              sizes="100vw"
              style={{ width: "clamp(180px, 45vw, 300px)", height: "auto" }}
              priority
            />
          </div>
          <h1 className="hero-animate font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-5 leading-[1.05]">
            Your Smile,
            <br />
            <span style={{ color: "oklch(0.85 0.06 75)" }}>Our Passion</span>
          </h1>
          <p className="hero-animate text-sm sm:text-base md:text-lg text-white/65 max-w-xs sm:max-w-sm mb-6 md:mb-8 font-medium leading-relaxed">
            Experience world-class dental care in a serene, luxurious
            environment designed for your comfort.
          </p>
          <div className="hero-animate flex items-center gap-3 flex-wrap">
            <a
              href="#services"
              className="flex items-center gap-2 px-6 sm:px-10 py-2.5 sm:py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 border border-white/45 text-white/90 hover:bg-white/10 hover:border-white/80"
            >
              Our Services
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#about"
              className="px-6 sm:px-10 py-2.5 sm:py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 text-white hover:brightness-110"
              style={{ background: "oklch(0.65 0.06 75)" }}
            >
              Discover More
            </a>
          </div>

          {/* Stats — visible on mobile below buttons, hidden on lg (shown in right panel) */}
          <div
            className="hero-animate lg:hidden grid grid-cols-3 gap-2 mt-8 w-full max-w-xs"
          >
            {stats.map((stat, i) => (
              <StatCard key={i} stat={stat} />
            ))}
          </div>
        </div>

        {/* RIGHT — desktop only */}
        <div className="hidden lg:flex items-stretch">
          <div
            className="hero-animate w-120 xl:w-130 rounded-2xl p-8 xl:p-10 flex flex-col justify-between"
            style={{
              background: "rgba(10, 8, 6, 0.35)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.10)",
              boxShadow: "0 8px 40px rgba(0,0,0,0.25)",
            }}
          >
            <h2
              className="font-serif text-3xl xl:text-4xl font-bold mb-5 leading-tight"
              style={{ color: "oklch(0.75 0.06 75)" }}
            >
              Why Choose Us?
            </h2>
            <p className="text-white/80 text-base xl:text-lg leading-relaxed font-medium mb-8">
              At ISODENT YT, we combine precision craftsmanship with cutting-edge
              technology to deliver dental prosthetics that exceed expectations.
              Our commitment to quality, fast turnaround times, and personalized
              service makes us the trusted partner for dental clinics across
              Albania. We use only premium materials and advanced manufacturing
              processes to ensure every piece meets the highest standards of
              excellence.
            </p>
            <div
              className="grid grid-cols-3 gap-3 pt-6"
              style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
            >
              {stats.map((stat, i) => (
                <StatCard key={i} stat={stat} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white/80" />
      </div>
    </section>
  )
}