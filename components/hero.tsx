"use client"

import { Button } from "@/components/ui/button"
import { Chrome, Play } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const accentRef = useRef<HTMLDivElement>(null)
  const videoContainerRef = useRef<HTMLDivElement>(null)
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Accent line animation
      gsap.from(accentRef.current, {
        x: -200,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      })

      // Status badge entrance
      gsap.from(badgeRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        delay: 0.2,
      })

      // Title words reveal
      const titleWords = titleRef.current?.querySelectorAll(".word")
      gsap.from(titleWords, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.4,
      })

      // Description fade in
      gsap.from(descRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        delay: 1,
      })

      // Buttons slide up
      gsap.from(buttonsRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
        delay: 1.3,
      })

      // Stats counter animation
      const statNumbers = statsRef.current?.querySelectorAll(".stat-number")
      gsap.from(statNumbers, {
        scale: 0.5,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.7)",
        delay: 1.6,
      })

      gsap.from(videoContainerRef.current, {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.8,
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={heroRef} className="relative pt-40 pb-32 lg:pt-52 lg:pb-40 overflow-hidden">
      {/* Diagonal accent lines */}
      <div ref={accentRef} className="absolute top-20 right-0 w-96 h-96 opacity-10">
        <div className="absolute inset-0 bg-primary rotate-45 transform translate-x-48" />
      </div>

      {/* Decorative technical labels scattered throughout */}
      <div className="absolute top-24 left-8 flex items-center gap-2 opacity-40">
        <div className="w-2 h-2 bg-primary" />
        <span className="text-[10px] font-mono text-muted-foreground">SYS.v2.4.1</span>
      </div>

      <div className="absolute top-32 right-12 flex items-center gap-2 opacity-40">
        <span className="text-[10px] font-mono text-muted-foreground">AUTH.VERIFIED</span>
        <div className="w-2 h-2 bg-primary" />
      </div>

      <svg className="absolute top-2/9 left-2/4 lg:left-1/4 w-32 h-32 opacity-20" viewBox="0 0 100 100">
        <line x1="45" y1="0" x2="100" y2="50" stroke="currentColor" strokeWidth="1" className="text-primary" />
        <line x1="100" y1="50" x2="80" y2="50" stroke="currentColor" strokeWidth="1" className="text-primary" />
        <circle cx="80" cy="50" r="2" fill="currentColor" className="text-primary" />
      </svg>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div className="max-w-2xl">
            <div
              ref={badgeRef}
              className="inline-flex items-center gap-2 px-4 py-2 bg-secondary border border-border mb-12 relative"
            >
              <div className="w-2 h-2 bg-primary animate-pulse" />
              <span className="text-sm font-mono text-muted-foreground">STATUS: OPERATIONAL</span>
              <div className="absolute -top-1 -left-1 w-3 h-3 border-l border-t border-primary" />
            </div>

            <div className="flex items-center gap-2 mb-4 opacity-30">
              <div className="h-px w-8 bg-primary" />
              <span className="text-[9px] font-mono text-primary uppercase">PRIMARY.HEADER</span>
            </div>

            <h1
              ref={titleRef}
              className="text-5xl lg:text-7xl font-bold tracking-tight mb-10 text-balance overflow-hidden"
            >
              <span className="block">
                <span className="word inline-block">TACTICAL</span> <span className="word inline-block">SCREEN</span>
              </span>
              <span className="block">
                <span className="word inline-block">RECORDING</span>
              </span>
              <span className="block">
                <span className="word inline-block text-primary">DEPLOYED</span>
              </span>
            </h1>

            <p ref={descRef} className="text-lg lg:text-xl text-muted-foreground max-w-2xl mb-12 leading-relaxed">
              Mission-critical screen recording with real-time editing capabilities. Record, blur sensitive data,
              annotate, and export - all locally in your browser. No servers. No data leaks. Total operational security.
            </p>

            <div className="flex items-center gap-2 mb-8 opacity-30">
              <span className="text-[9px] font-mono text-muted-foreground">DESC.MODULE_A7</span>
              <div className="h-px w-12 bg-border" />
            </div>

            <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 mb-16">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold tracking-wide text-base"
              >
                <Chrome className="w-5 h-5 mr-2" />
                INSTALL FOR CHROME
              </Button>
              <Button size="lg" variant="outline" className="font-bold tracking-wide text-base border-2 bg-transparent">
                VIEW DOCUMENTATION
              </Button>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-3 gap-10 pt-12 border-t border-border">
              <div>
                <div className="stat-number text-3xl font-bold text-primary font-mono">100%</div>
                <div className="text-sm text-muted-foreground font-medium mt-1">LOCAL STORAGE</div>
                <div className="h-px w-8 bg-primary/30 mt-2" />
              </div>
              <div>
                <div className="stat-number text-3xl font-bold text-primary font-mono">0MS</div>
                <div className="text-sm text-muted-foreground font-medium mt-1">CLOUD DELAY</div>
                <div className="h-px w-8 bg-primary/30 mt-2" />
              </div>
              <div>
                <div className="stat-number text-3xl font-bold text-primary font-mono">LIVE</div>
                <div className="text-sm text-muted-foreground font-medium mt-1">EDITING MODE</div>
                <div className="h-px w-8 bg-primary/30 mt-2" />
              </div>
            </div>
          </div>

          <div ref={videoContainerRef} className="relative">
            <svg className="absolute -top-12 -right-12 w-24 h-24 opacity-30" viewBox="0 0 100 100">
              <line x1="0" y1="100" x2="100" y2="0" stroke="currentColor" strokeWidth="1" className="text-primary" />
              <circle cx="100" cy="0" r="3" fill="currentColor" className="text-primary" />
            </svg>

            <div className="absolute -top-8 left-0 flex items-center gap-2 opacity-40">
              <div className="w-1.5 h-1.5 bg-primary" />
              <span className="text-[10px] font-mono text-muted-foreground">MEDIA.PREVIEW_01</span>
            </div>

            {/* Corner brackets */}
            <div className="absolute -top-3 -left-3 w-8 h-8 border-l-2 border-t-2 border-primary" />
            <div className="absolute -top-3 -right-3 w-8 h-8 border-r-2 border-t-2 border-primary" />
            <div className="absolute -bottom-3 -left-3 w-8 h-8 border-l-2 border-b-2 border-primary" />
            <div className="absolute -bottom-3 -right-3 w-8 h-8 border-r-2 border-b-2 border-primary" />

            {/* Video container */}
            <div className="relative aspect-video bg-secondary border-2 border-border overflow-hidden">
              <video
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                onLoadedData={() => setIsVideoLoaded(true)}
                poster="/recorderzero-screen-recording-demo-interface.jpg"
              >
                <source src="/demo-video.mp4" type="video/mp4" />
                <source src="/demo-video.webm" type="video/webm" />
              </video>

              {!isVideoLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-secondary/80">
                  <div className="flex items-center gap-3">
                    <Play className="w-8 h-8 text-primary animate-pulse" />
                    <span className="text-sm font-mono text-muted-foreground">LOADING DEMO...</span>
                  </div>
                </div>
              )}

              <div className="absolute top-4 left-4 px-3 py-1 bg-background/90 border border-primary">
                <span className="text-xs font-mono text-primary">DEMO // LIVE RECORDING</span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between px-4 py-2 bg-secondary/50 border border-border font-mono text-xs">
                <span className="text-muted-foreground">FORMAT: MP4 / GIF</span>
                <span className="text-muted-foreground">STORAGE: LOCAL</span>
                <span className="text-primary">READY</span>
              </div>

              <div className="flex items-center gap-4 px-4 py-2 bg-secondary/30 border-l-2 border-primary font-mono text-[10px]">
                <span className="text-muted-foreground/60">RES: 1920x1080</span>
                <div className="w-px h-3 bg-border" />
                <span className="text-muted-foreground/60">FPS: 60</span>
                <div className="w-px h-3 bg-border" />
                <span className="text-muted-foreground/60">CODEC: H.264</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-32 right-16 flex items-center gap-2 opacity-30">
        <div className="h-px w-16 bg-primary/50" />
        <span className="text-[9px] font-mono text-muted-foreground">END.SECTION_01</span>
        <div className="w-1.5 h-1.5 bg-primary" />
      </div>
    </section>
  )
}
