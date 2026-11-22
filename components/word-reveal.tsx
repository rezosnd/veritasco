"use client"

import { useEffect, useRef } from "react"

interface WordRevealProps {
  text: string
  className?: string
  stagger?: number
}

export function WordReveal({ text, className = "", stagger = 32 }: WordRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const words = el.querySelectorAll(".wr-word")
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          words.forEach((w, i) => {
            setTimeout(() => w.classList.add("wr-on"), i * stagger)
          })
          observer.disconnect()
        }
      },
      { threshold: 0.35 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [stagger])

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="wr-word">
          {word}
          {i < text.split(" ").length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  )
}
