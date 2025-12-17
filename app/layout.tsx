import type React from "react"
import type { Metadata, Viewport } from "next"
import { Rajdhani, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: {
    default: "RecorderZero | Browser-Based Screen Recording Extension",
    template: "%s | RecorderZero",
  },
  description:
    "Professional Chrome extension for screen recording with live editing, real-time blur controls, annotation tools, and local storage. Record tabs, windows, or full screen. Export as MP4 or GIF. No cloud, no data leaks, complete privacy.",
  keywords: [
    "screen recorder",
    "chrome extension",
    "browser recording",
    "screen capture",
    "video recorder",
    "local storage",
    "privacy screen recorder",
    "blur tool",
    "annotation tool",
    "gif recorder",
    "mp4 recorder",
    "tab recorder",
    "window recorder",
    "RecorderZero",
  ],
  authors: [{ name: "RecorderZero Team" }],
  creator: "RecorderZero",
  publisher: "RecorderZero",
  metadataBase: new URL("https://recorderzero.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://recorderzero.com",
    title: "RecorderZero | Browser-Based Screen Recording Extension",
    description:
      "Professional screen recording with live editing, real-time blur, and annotation tools. All local, no cloud storage. Export as MP4 or GIF.",
    siteName: "RecorderZero",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "RecorderZero - Tactical Screen Recording",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RecorderZero | Browser-Based Screen Recording",
    description:
      "Professional screen recording with live editing and local storage. Record, blur, annotate, and export - all in your browser.",
    images: ["/twitter-image.png"],
    creator: "@recorderzero",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  alternates: {
    canonical: "https://recorderzero.com",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${rajdhani.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased font-sans">{children}</body>
    </html>
  )
}
