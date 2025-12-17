"use client"

import { Monitor, Paintbrush, EyeOff, Download, Edit, Lock } from "lucide-react"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: Monitor,
    title: "MULTI-TARGET CAPTURE",
    description: "Record individual tabs, entire windows, or full screen. Choose your operational theater.",
    code: "TAB | WINDOW | FULLSCREEN",
  },
  {
    icon: EyeOff,
    title: "TACTICAL BLUR",
    description: "Real-time privacy protection. Blur sensitive elements during recording with precision targeting.",
    code: "BLUR.APPLY(TARGET)",
  },
  {
    icon: Paintbrush,
    title: "LIVE ANNOTATION",
    description: "Draw, highlight, and annotate during recording. Mark critical information in real-time.",
    code: "DRAW.ENABLE(CANVAS)",
  },
  {
    icon: Edit,
    title: "POST-OP EDITING",
    description: "Trim, cut, and refine your recordings in the built-in editor. No external tools needed.",
    code: "EDIT.TIMELINE()",
  },
  {
    icon: Download,
    title: "DUAL EXPORT",
    description: "Export as MP4 for quality or GIF for rapid deployment. Your mission, your format.",
    code: "EXPORT(MP4 | GIF)",
  },
  {
    icon: Lock,
    title: "ZERO-SERVER ARCHITECTURE",
    description: "All processing happens locally in your browser. Your data never leaves your device.",
    code: "CLOUD.STATUS: OFFLINE",
  },
]

export function Features() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation on scroll
      gsap.from(headerRef.current, {
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 80%",
        },
        x: -60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      })

      // Cards stagger animation
      const cards = cardsRef.current?.querySelectorAll(".feature-card")
      gsap.from(cards, {
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 75%",
        },
        y: 80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      })

      // Hover animations for cards
      cards?.forEach((card) => {
        const icon = card.querySelector(".feature-icon")
        const corner = card.querySelector(".corner-accent")

        card.addEventListener("mouseenter", () => {
          gsap.to(icon, {
            scale: 1.1,
            rotation: 5,
            duration: 0.3,
            ease: "back.out(1.7)",
          })
          gsap.to(corner, {
            scale: 1.1,
            duration: 0.3,
            ease: "power2.out",
          })
        })

        card.addEventListener("mouseleave", () => {
          gsap.to(icon, {
            scale: 1,
            rotation: 0,
            duration: 0.3,
            ease: "power2.out",
          })
          gsap.to(corner, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
          })
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="features" className="py-32 lg:py-40 relative">
      <div className="absolute top-12 right-8 flex items-center gap-2 opacity-30">
        <span className="text-[9px] font-mono text-muted-foreground">FEATURE.GRID_02</span>
        <div className="w-2 h-2 bg-primary/50" />
      </div>

      <svg className="absolute top-20 left-12 w-20 h-20 opacity-20" viewBox="0 0 100 100">
        <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="1" className="text-primary" />
        <circle cx="0" cy="0" r="2" fill="currentColor" className="text-primary" />
      </svg>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Section header */}
        <div ref={headerRef} className="max-w-3xl mb-20 relative">
          <div className="absolute -left-8 top-0 flex flex-col items-center gap-2 opacity-40">
            <div className="w-px h-16 bg-primary/50" />
            <span className="text-[8px] font-mono text-muted-foreground rotate-90">SEC.02</span>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-primary" />
            <span className="text-sm font-mono text-primary font-bold">FEATURE SET</span>
            <div className="h-px w-24 bg-primary/30" />
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            ADVANCED RECORDING
            <br />
            <span className="text-primary">CAPABILITIES</span>
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed">
            Full-spectrum recording suite with real-time privacy controls and post-processing capabilities.
          </p>

          <div className="flex items-center gap-2 mt-4 opacity-30">
            <div className="w-1 h-1 bg-primary" />
            <span className="text-[10px] font-mono text-muted-foreground">SYS.CAP_MATRIX</span>
          </div>
        </div>

        {/* Features grid */}
        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card group relative bg-card border border-border p-8 hover:border-primary transition-colors duration-300"
            >
              <div className="absolute -top-3 left-4 px-2 py-0.5 bg-background border border-border">
                <span className="text-[8px] font-mono text-muted-foreground">
                  F.{String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="corner-accent absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity" />

              <svg className="absolute top-8 left-2 w-8 h-8 opacity-20" viewBox="0 0 100 100">
                <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="1" className="text-primary" />
              </svg>

              <feature.icon className="feature-icon w-10 h-10 text-primary mb-6" strokeWidth={1.5} />

              <h3 className="text-xl font-bold mb-3 tracking-tight">{feature.title}</h3>

              <p className="text-muted-foreground mb-6 leading-relaxed">{feature.description}</p>

              <div className="font-mono text-xs text-primary/80 bg-secondary p-3 border-l-2 border-primary relative">
                {feature.code}
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-primary/30" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-16 left-16 flex items-center gap-2 opacity-30">
        <div className="w-1.5 h-1.5 bg-primary" />
        <span className="text-[9px] font-mono text-muted-foreground">END.FEATURES</span>
        <div className="h-px w-12 bg-border" />
      </div>
    </section>
  )
}
