"use client"

import { useLayoutEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import styles from "./page-transition.module.css"

type Effect = "split" | "wipe" | "curtain" | "fade"

const productRoutes = new Set(["erp", "nidhi", "pos"])
const companyRoutes = new Set(["about", "category-proof", "founders", "testimonials"])

function pickEffect(pathname: string): Effect {
  const section = pathname.split("/")[1]
  if (!section) return "split"
  if (productRoutes.has(section)) return "wipe"
  if (companyRoutes.has(section)) return "curtain"
  return "fade"
}

export function PageTransition() {
  const pathname = usePathname()
  const previous = useRef(pathname)
  const [transition, setTransition] = useState<{ pathname: string; effect: Effect } | null>(null)

  useLayoutEffect(() => {
    const from = previous.current
    if (!pathname || pathname === from) return
    previous.current = pathname

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!from || from.startsWith("/admin-veritasco") || pathname.startsWith("/admin-veritasco") || motion.matches) {
      setTransition(null)
      return
    }

    setTransition({ pathname, effect: pickEffect(pathname) })
    const stop = () => {
      if (motion.matches) setTransition(null)
    }
    motion.addEventListener("change", stop)
    return () => motion.removeEventListener("change", stop)
  }, [pathname])

  if (!transition || transition.pathname !== pathname) return null

  return (
    <div
      key={pathname}
      className={styles.overlay}
      data-page-transition={transition.effect}
      aria-hidden="true"
      onAnimationEnd={event => {
        if (!event.nativeEvent.pseudoElement) {
          setTransition(current => current === transition ? null : current)
        }
      }}
    />
  )
}
