"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const stepsRef = useRef<HTMLDivElement>(null)
  const topLineRef = useRef<HTMLDivElement>(null)
  const bottomLineRef = useRef<HTMLDivElement>(null)

  const steps = [
    {
      number: "01",
      title: "INITIATE CAPTURE",
      description: "Click the extension icon and select your recording target: tab, window, or full screen.",
    },
    {
      number: "02",
      title: "LIVE OPERATIONS",
      description: "While recording, use blur tools to protect sensitive data and drawing tools to annotate.",
    },
    {
      number: "03",
      title: "POST-PROCESSING",
      description: "After stopping, the editor opens automatically. Trim, adjust, and perfect your recording.",
    },
    {
      number: "04",
      title: "DEPLOY ASSET",
      description: "Export as MP4 for high-quality video or GIF for quick sharing. Download to your device.",
    },
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(topLineRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        scaleX: 0,
        transformOrigin: "left",
        duration: 1.2,
        ease: "power3.inOut",
      })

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

      const stepCards = stepsRef.current?.querySelectorAll(".step-card")
      const connectingLines = stepsRef.current?.querySelectorAll(".connecting-line")

      gsap.from(stepCards, {
        scrollTrigger: {
          trigger: stepsRef.current,
          start: "top 70%",
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
      })

      gsap.from(connectingLines, {
        scrollTrigger: {
          trigger: stepsRef.current,
          start: "top 70%",
        },
        scaleX: 0,
        transformOrigin: "left",
        duration: 0.6,
        stagger: 0.2,
        ease: "power2.inOut",
        delay: 0.4,
      })

      const numbers = stepsRef.current?.querySelectorAll(".step-number")
      numbers?.forEach((number) => {
        gsap.from(number, {
          scrollTrigger: {
            trigger: number,
            start: "top 80%",
          },
          scale: 0.5,
          opacity: 0,
          duration: 0.6,
          ease: "back.out(1.7)",
        })
      })

      gsap.from(bottomLineRef.current, {
        scrollTrigger: {
          trigger: bottomLineRef.current,
          start: "top 90%",
        },
        scaleX: 0,
        transformOrigin: "right",
        duration: 1.2,
        ease: "power3.inOut",
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="how-it-works" className="py-32 lg:py-40 bg-secondary/30 relative overflow-hidden">
      <div className=" w-3xl h-192 absolute p-8 -top-[50%] -right-[50%] lg:-right-[25%] -z-20 pointer-events-none border border-primary opacity-20 rounded-full">
  <div className="w-full h-full rounded-full animate-spin animation-duration-[8s] border-y-4 border-primary"></div>
</div>
      {/* Accent lines */}
      <div
        ref={topLineRef}
        className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-primary to-transparent opacity-50"
      />

      <div className="absolute top-8 left-8 flex items-center gap-2 opacity-40">
        <div className="w-2 h-2 bg-primary" />
        <span className="text-[10px] font-mono text-muted-foreground">PROTOCOL.FLOW</span>
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div ref={headerRef} className="max-w-3xl mb-24 relative">
          <svg className="absolute -left-12 top-4 w-16 h-16 opacity-30" viewBox="0 0 100 100">
            <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="1" className="text-primary" />
            <circle cx="100" cy="50" r="2" fill="currentColor" className="text-primary" />
          </svg>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-primary" />
            <span className="text-sm font-mono text-primary font-bold">OPERATION MANUAL</span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">MISSION PROTOCOL</h2>

          <div className="flex items-center gap-2 mt-4 opacity-30">
            <span className="text-[10px] font-mono text-muted-foreground">STEP.SEQUENCE_A1</span>
            <div className="h-px w-20 bg-primary/50" />
          </div>
        </div>

        {/* Increased gap from gap-8 to gap-12 */}
        <div ref={stepsRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="step-card relative">
              <div className="absolute -top-8 left-0 flex items-center gap-2 opacity-40">
                <span className="text-[9px] font-mono text-muted-foreground">STEP.{step.number}</span>
                <div className="h-px w-8 bg-primary/40" />
              </div>

              {/* Connecting line */}
              {index < steps.length - 1 && (
                <div className="connecting-line hidden lg:block absolute top-14 left-full w-full h-0.5 bg-border" />
              )}

              <div className="relative z-10">
                <div className="step-number text-6xl font-bold font-mono text-primary/20 mb-6">{step.number}</div>

                <div className="w-6 h-6 border-2 border-primary bg-background mb-6 relative">
                  <div className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-primary/50" />
                </div>

                <h3 className="text-xl font-bold mb-4 tracking-tight">{step.title}</h3>

                <p className="text-muted-foreground leading-relaxed mb-6">{step.description}</p>

                <div className="flex items-center gap-2 opacity-40">
                  <div className="w-1 h-1 bg-primary animate-pulse" />
                  <span className="text-[9px] font-mono text-muted-foreground">ACTIVE</span>
                </div>
              </div>

              <svg className="absolute -bottom-6 right-4 w-12 h-12 opacity-20" viewBox="0 0 100 100">
                <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="1" className="text-primary" />
              </svg>
            </div>
          ))}
        </div>
      </div>

      <div
        ref={bottomLineRef}
        className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"
      />

      <div className="absolute bottom-8 right-8 flex items-center gap-2 opacity-40">
        <span className="text-[10px] font-mono text-muted-foreground">END.PROTOCOL</span>
        <div className="w-2 h-2 bg-primary" />
      </div>
    </section>
  )
}
