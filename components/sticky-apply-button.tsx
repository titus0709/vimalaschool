"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function StickyApplyButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past hero section
      setIsVisible(window.scrollY > 600)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 shadow-2xl p-4 md:hidden ">
      <Button asChild className="w-full bg-primary hover:bg-primary/90 h-12 rounded-full flex items-center justify-center text-white font-medium text-sm transition-all duration-200">
        <Link href="#admission">
          Apply Now
          <ArrowRight className="ml-2 h-4 w-4 animate-shimmer" />
        </Link>
      </Button>
    </div>
  )
}
