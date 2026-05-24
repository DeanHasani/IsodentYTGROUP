"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#gallery", label: "Gallery" },
  { href: "#services", label: "Services" },
  { href: "#technology", label: "Technology" },
  { href: "#contact", label: "Contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = navLinks.map(link => link.href.replace("#", ""))
      let current = ""

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 80 && rect.bottom >= 80) {
            current = `#${section}`
            break
          }
        }
      }

      setActiveSection(current)
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {/* ── Mobile navbar — floating, wider pill, rounded, Akaroa colors ── */}
      <nav
        className={`md:hidden fixed top-4 left-4 right-4 z-50 transition-all duration-500 border border-white/10 rounded-2xl backdrop-blur-md ${
          scrolled ? "bg-white/10 shadow-sm px-5 py-3" : "bg-white/5 px-5 py-4"
        }`}
      >
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/icon.png"
              alt="ISODENT YT Logo"
              width={40}
              height={40}
              className={`transition-all duration-500 ${scrolled ? "w-9 h-9" : "w-10 h-10"}`}
            />
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-1 transition-colors duration-200"
            style={{ color: "oklch(0.65 0.06 75)" }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="mt-3 rounded-xl p-2 border border-white/10" style={{ background: "oklch(0.92 0.015 80 / 0.15)" }}>
            <ul className="flex flex-col gap-0.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block text-lg font-semibold transition-all duration-300 py-3 px-4 rounded-xl"
                    style={{
                      color: activeSection === link.href ? "white" : "oklch(0.65 0.06 75)",
                      background: activeSection === link.href ? "oklch(0.65 0.06 75)" : "transparent",
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* ── Desktop navbar — original pill, completely untouched ── */}
      <nav
        className={`hidden md:block fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 border border-white/10 rounded-full backdrop-blur-md ${
          scrolled
            ? "bg-white/10 shadow-sm px-5 py-3"
            : "bg-white/5 px-6 py-6"
        }`}
      >
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/icon.png"
              alt="ISODENT YT Logo"
              width={48}
              height={48}
              className={`transition-all duration-500 ${scrolled ? "w-10 h-10" : "w-12 h-12"}`}
            />
          </Link>
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                {link.href === "#contact" ? (
                  <Link
                    href={link.href}
                    className="text-base font-semibold transition-all duration-500 rounded-full text-white"
                    style={{
                      background: "oklch(0.38 0.03 60)",
                      padding: scrolled ? "0.5rem 0.75rem" : "0.9rem 0.75rem",
                    }}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <Link
                    href={link.href}
                    className={`text-base font-semibold transition-all duration-300 px-3 py-2 rounded-full ${
                      activeSection === link.href
                        ? "bg-primary/80 text-primary-foreground"
                        : "text-foreground/70 hover:text-foreground hover:bg-white/10"
                    }`}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  )
}