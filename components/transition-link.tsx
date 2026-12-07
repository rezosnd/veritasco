"use client"

import Link from "next/link"
import type { ReactNode } from "react"

interface TransitionLinkProps {
  href: string
  children: ReactNode
  className?: string
  style?: React.CSSProperties
  onClick?: () => void
}

export function TransitionLink({ href, children, className, style, onClick }: TransitionLinkProps) {
  return (
    <Link href={href} onClick={onClick} className={className} style={style}>
      {children}
    </Link>
  )
}
