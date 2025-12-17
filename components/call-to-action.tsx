"use client"

import { Button } from "@/components/ui/button"
import { Chrome, Github } from "lucide-react"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function CallToAction() {
  const sectionRef = useRef<HTMLElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(badgeRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(1.7)",
      })

      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 75%",
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.2,
      })

      gsap.from(descRef.current, {
        scrollTrigger: {
          trigger: descRef.current,
          start: "top 80%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        delay: 0.4,
      })

      gsap.from(buttonsRef.current, {
        scrollTrigger: {
          trigger: buttonsRef.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out",
        delay: 0.6,
      })

      const statCards = statsRef.current?.querySelectorAll(".stat-card")
      gsap.from(statCards, {
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 85%",
        },
        scale: 0.7,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)",
        delay: 0.8,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 relative overflow-hidden">

<div className=" w-3xl h-192 absolute p-8 -top-[50%] -left-[50%] lg:-left-[25%] -z-20 pointer-events-none border border-primary opacity-20 rounded-full">
  <div className="w-full h-full rounded-full animate-spin animation-duration-[8s] border-y-4 border-primary"></div>
</div>
      {/* Background accent */}
      <div className="absolute inset-0 bg-linear-to-b from-secondary/50 to-transparent" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div
            ref={badgeRef}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary mb-8"
          >
            <span className="text-sm font-mono text-primary font-bold">READY FOR DEPLOYMENT</span>
          </div>

          <h2 ref={titleRef} className="text-4xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
            START RECORDING
            <br />
            <span className="text-primary">WITH ZERO COMPROMISES</span>
          </h2>

          <p ref={descRef} className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Join the mission. Install RecorderZero and take control of your screen recordings with military-grade
            privacy and professional-grade features.
          </p>

          <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold tracking-wide text-base"
            >
              <Chrome className="w-5 h-5 mr-2" />
              ADD TO CHROME - FREE
            </Button>
            <Button size="lg" variant="outline" className="font-bold tracking-wide text-base border-2 bg-transparent">
              <Github className="w-5 h-5 mr-2" />
              VIEW ON GITHUB
            </Button>
          </div>

          {/* Footer stats */}
          <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-border">
            <div className="stat-card">
              <div className="text-2xl font-bold text-primary font-mono">FREE</div>
              <div className="text-sm text-muted-foreground mt-1">FOREVER</div>
            </div>
            <div className="stat-card">
              <div className="text-2xl font-bold text-primary font-mono">OPEN</div>
              <div className="text-sm text-muted-foreground mt-1">SOURCE</div>
            </div>
            <div className="stat-card">
              <div className="text-2xl font-bold text-primary font-mono">NO ADS</div>
              <div className="text-sm text-muted-foreground mt-1">EVER</div>
            </div>
            <div className="stat-card">
              <div className="text-2xl font-bold text-primary font-mono">PRIVATE</div>
              <div className="text-sm text-muted-foreground mt-1">BY DEFAULT</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="container mx-auto px-4 lg:px-8 mt-20 pt-8 border-t border-border">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <div className="font-mono">
            RECORDER<span className="text-primary">ZERO</span> © 2025
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">
              DOCUMENTATION
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              SUPPORT
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              PRIVACY POLICY
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
