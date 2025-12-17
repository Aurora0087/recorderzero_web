"use client"

import { Button } from "@/components/ui/button"
import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Initial entrance animation
    const ctx = gsap.context(() => {
      gsap.from(logoRef.current, {
        x: -30,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        delay: 0.1,
      })

      gsap.from(linksRef.current?.children, {
        y: -20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
        delay: 0.3,
      })

      gsap.from(buttonRef.current, {
        x: 30,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        delay: 0.5,
      })
    }, navRef)

    // Scroll detection for background effect
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      ctx.revert()
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 border-b border-border transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "bg-background/80 backdrop-blur-md"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div ref={logoRef} className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary clip-path-polygon relative">
              <div className="absolute inset-1 bg-background clip-path-polygon" />
            </div>
            <span className="text-xl font-bold tracking-tight font-mono">
              RECORDER<span className="text-primary">ZERO</span>
            </span>
          </div>

          <div ref={linksRef} className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">
              FEATURES
            </a>
            <a href="#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">
              HOW IT WORKS
            </a>
            <a href="#privacy" className="text-sm font-medium hover:text-primary transition-colors">
              PRIVACY
            </a>
          </div>

          <div ref={buttonRef}>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold tracking-wide">
              INSTALL EXTENSION
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
