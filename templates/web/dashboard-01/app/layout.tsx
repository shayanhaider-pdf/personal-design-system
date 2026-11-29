import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"
import "./typeset.css"

const geist = Geist({ subsets: ["latin"], variable: "--geist-sans" })
const mono = Geist_Mono({ subsets: ["latin"], variable: "--geist-mono" })
export const metadata: Metadata = { title: "Dashboard", description: "Personal Design System dashboard starter" }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${geist.variable} ${mono.variable}`}><body>{children}<Toaster /></body></html>
}
