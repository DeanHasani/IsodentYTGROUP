"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { MapPin, Mail, Clock, Facebook, Instagram } from "lucide-react"
import { FaTiktok, FaWhatsapp } from "react-icons/fa"

gsap.registerPlugin(ScrollTrigger)

const workingHours = [
  { day: "Monday - Friday", hours: "9:00 AM - 5:00 PM" },
  { day: "Saturday", hours: "Closed" },
  { day: "Sunday", hours: "Closed" },
]

const contactInfo = [
  { icon: "map", text: "Former Airfield Park, Tirana, Albania" },
  { icon: "whatsapp", text: "+355 69 555 5055" },
  { icon: "mail", text: "isodent.yt@gmail.com" },
]

export function Footer() {
  const footerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current?.children ?? [], {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 90%",
        },
      })
    }, footerRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="text-card py-14 md:py-20 lg:py-32"
      style={{ background: "oklch(0.38 0.03 60)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div ref={contentRef} className="flex flex-col gap-10 md:gap-16">

          {/* TOP GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 items-start">

            {/* BRAND (moved up) */}
            <div className="sm:col-span-2 md:col-span-1 -mt-8 md:-mt-10">
              <div className="mb-5 md:mb-6">
                <Image
                  src="/logo.png"
                  alt="ISODENT YT Logo"
                  width={0}
                  height={0}
                  sizes="100vw"
                  style={{ width: "clamp(160px, 45vw, 240px)", height: "auto" }}
                />
              </div>

              <div className="flex gap-6 mb-6">
                <a href="https://facebook.com/p/Isodent-YT-61553458702450/" target="_blank" className="text-card/70 hover:text-primary transition-colors">
                  <Facebook size={30} />
                </a>
                <a href="https://instagram.com/isodent.yt" target="_blank" className="text-card/70 hover:text-primary transition-colors">
                  <Instagram size={30} />
                </a>
                <a href="https://tiktok.com/@isodent.yt.group" target="_blank" className="text-card/70 hover:text-primary transition-colors">
                  <FaTiktok size={28} />
                </a>
              </div>

              <p className="text-card/70 text-sm sm:text-base leading-relaxed font-medium max-w-xs">
                Creating beautiful smiles with precision, care, and the latest in
                dental technology.
              </p>
            </div>

            {/* CONTACT */}
            <div>
              <h3 className="font-sans text-xl sm:text-2xl font-bold mb-4 sm:mb-6" style={{ color: "oklch(0.65 0.06 75)" }}>
                Contact Us
              </h3>

              <ul className="space-y-4">
                {contactInfo.map((item, index) => {

                  if (item.icon === "whatsapp") {
                    return (
                      <li key={index} className="flex items-start gap-3">
                        <FaWhatsapp className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <a href="https://wa.me/3550695555055" target="_blank" className="text-card/70 hover:text-primary transition-colors">
                          {item.text}
                        </a>
                      </li>
                    )
                  }

                  if (item.icon === "mail") {
                    return (
                      <li key={index} className="flex items-start gap-3">
                        <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <a href="mailto:isodent.yt@gmail.com" className="text-card/70 hover:text-primary transition-colors">
                          {item.text}
                        </a>
                      </li>
                    )
                  }

                  return (
                    <li key={index} className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-card/70">{item.text}</span>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* HOURS */}
            <div>
              <h3 className="font-sans text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2" style={{ color: "oklch(0.65 0.06 75)" }}>
                <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                Working Hours
              </h3>

              <ul className="space-y-3 sm:space-y-4">
                {workingHours.map((item, index) => (
                  <li key={index} className="flex justify-between">
                    <span className="text-card/70">{item.day}</span>
                    <span className="text-card font-medium">{item.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* MAP BACK */}
          <div>
            <h3 className="font-sans text-xl sm:text-2xl font-bold mb-4 sm:mb-6" style={{ color: "oklch(0.65 0.06 75)" }}>
              Find Us
            </h3>
            <div className="w-full h-52 sm:h-72 md:h-96 rounded-xl overflow-hidden bg-card/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d403.2764746195208!2d19.790572753541703!3d41.3333638738496!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2s!4v1775599379780!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
              />
            </div>
          </div>

        </div>
      </div>
    </footer>
  )
}