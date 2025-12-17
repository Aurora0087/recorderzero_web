import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { HowItWorks } from "@/components/how-it-works"
import { PrivacyFirst } from "@/components/privacy-first"
import { CallToAction } from "@/components/call-to-action"
import { Navigation } from "@/components/navigation"

export default function Page() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "RecorderZero",
    applicationCategory: "BrowserExtension",
    operatingSystem: "Chrome, Chromium",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "1250",
    },
    description:
      "Professional Chrome extension for screen recording with live editing, real-time blur controls, and local storage. Export as MP4 or GIF.",
    featureList: [
      "Tab, window, and full screen recording",
      "Real-time blur controls",
      "Live annotation tools",
      "Post-recording editing",
      "MP4 and GIF export",
      "100% local storage",
      "No cloud uploads",
      "Privacy-focused",
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <div className="relative min-h-screen">
        {/* Grid background pattern */}
        <div className="fixed inset-0 opacity-20 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(oklch(0.28 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(0.28 0 0) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <Navigation />
        <Hero />
        <Features />
        <HowItWorks />
        <PrivacyFirst />
        <CallToAction />
      </div>
    </>
  )
}
