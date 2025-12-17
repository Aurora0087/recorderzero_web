"use client"

import { Shield, HardDrive, Zap } from "lucide-react"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function PrivacyFirst() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftColRef = useRef<HTMLDivElement>(null)
  const rightColRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(leftColRef.current?.children, {
        scrollTrigger: {
          trigger: leftColRef.current,
          start: "top 75%",
        },
        x: -80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      })

      const featureItems = featuresRef.current?.querySelectorAll(".feature-item")
      gsap.from(featureItems, {
        scrollTrigger: {
          trigger: featuresRef.current,
          start: "top 75%",
        },
        x: -60,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out",
      })

      gsap.from(rightColRef.current, {
        scrollTrigger: {
          trigger: rightColRef.current,
          start: "top 75%",
        },
        x: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      })

      const corners = rightColRef.current?.querySelectorAll(".corner-accent")
      gsap.from(corners, {
        scrollTrigger: {
          trigger: rightColRef.current,
          start: "top 75%",
        },
        scale: 0,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)",
        delay: 0.5,
      })

      const privacyBars = rightColRef.current?.querySelectorAll(".privacy-bar")
      gsap.from(privacyBars, {
        scrollTrigger: {
          trigger: rightColRef.current,
          start: "top 70%",
        },
        scaleX: 0,
        transformOrigin: "left",
        duration: 0.8,
        stagger: 0.05,
        ease: "power2.out",
        delay: 0.8,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="privacy" className="py-20 lg:py-32 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div ref={leftColRef}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-8 bg-primary" />
              <span className="text-sm font-mono text-primary font-bold">SECURITY CLEARANCE</span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">
              YOUR DATA STAYS
              <br />
              <span className="text-primary">YOURS</span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              RecorderZero operates with zero-trust architecture. Every frame, every edit, every export happens
              exclusively in your browser. No uploads. No cloud processing. No external servers. Complete operational
              security guaranteed.
            </p>

            <div ref={featuresRef} className="space-y-6">
              <div className="feature-item flex gap-4">
                <div className="w-12 h-12 border-2 border-primary flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">ZERO SERVER TRANSMISSION</h3>
                  <p className="text-sm text-muted-foreground">
                    All processing happens locally. Your recordings never touch external servers.
                  </p>
                </div>
              </div>

              <div className="feature-item flex gap-4">
                <div className="w-12 h-12 border-2 border-primary flex items-center justify-center flex-shrink-0">
                  <HardDrive className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">LOCAL STORAGE ONLY</h3>
                  <p className="text-sm text-muted-foreground">
                    Recordings stored in your browser until you choose to export or delete.
                  </p>
                </div>
              </div>

              <div className="feature-item flex gap-4">
                <div className="w-12 h-12 border-2 border-primary flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">INSTANT PROCESSING</h3>
                  <p className="text-sm text-muted-foreground">
                    No upload delays. Edit and export at full speed without network bottlenecks.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div ref={rightColRef} className="relative">
            <div className="relative border-2 border-border bg-card p-8">
              {/* Corner accents */}
              <div className="corner-accent absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-primary" />
              <div className="corner-accent absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-primary" />
              <div className="corner-accent absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-primary" />
              <div className="corner-accent absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-primary" />

              <div className="space-y-4 font-mono text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-primary animate-pulse" />
                  <span className="text-primary">SYSTEM STATUS: SECURE</span>
                </div>

                <div className="border-l-2 border-primary pl-4 space-y-2 text-muted-foreground">
                  <div>
                    SERVER CONNECTION: <span className="text-destructive">DISABLED</span>
                  </div>
                  <div>
                    CLOUD SYNC: <span className="text-destructive">DISABLED</span>
                  </div>
                  <div>
                    DATA UPLOAD: <span className="text-destructive">DISABLED</span>
                  </div>
                  <div>
                    LOCAL PROCESSING: <span className="text-primary">ENABLED</span>
                  </div>
                  <div>
                    ENCRYPTION: <span className="text-primary">ACTIVE</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="text-xs text-muted-foreground mb-2">PRIVACY SCORE</div>
                  <div className="flex gap-1">
                    {[...Array(10)].map((_, i) => (
                      <div key={i} className="privacy-bar w-full h-2 bg-primary" />
                    ))}
                  </div>
                  <div className="text-right text-primary mt-1">100/100</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
