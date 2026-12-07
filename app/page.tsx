"use client"

import { useEffect, useRef, useState, type PointerEvent } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, GraduationCap, ImageIcon, Landmark, Pause, Play, Plus, ShoppingCart, Utensils } from "lucide-react"
import { MainNav } from "@/components/main-nav"
import { SiteFooter } from "@/components/site-footer"
import { VantraButton } from "@/components/vantra-button"
import { CalDirectEmbed } from "@/components/cal-direct-embed"
import { ScrollReveal } from "@/components/scroll-reveal"
import BookingModal from "@/components/booking-modal"
import ContactSupportModal from "@/components/contact-support-modal"
import styles from "./home.module.css"

const products = [
  {
    name: "School ERP+",
    service: "School ERP",
    category: "Education & Biometric",
    year: "2026",
    image: "/erp_hero_bg.png",
    alt: "School ERP Platform",
    href: "/erp",
    icon: GraduationCap,
    features: ["Biometric attendance", "Fee management", "Student LMS"],
    cover: "/veritasco-school-erp-artwork.webp",
    description: "In-hand biometric attendance, automated fee management, student LMS, and parent tracking apps.",
  },
  {
    name: "Restaurant POS",
    service: "Restaurant POS",
    category: "QR Ordering & KDS",
    year: "2026",
    image: "/pos-bg.png",
    alt: "Restaurant POS System",
    href: "/pos",
    icon: Utensils,
    features: ["QR ordering", "Kitchen display", "UPI billing"],
    preview: "/veritasco-pos-preview.webp",
    cover: "/pos-bg.png",
    description: "QR table ordering, real-time kitchen displays, auto-billing with instant UPI, and inventory sync.",
  },
  {
    name: "BazarChowk+",
    service: "Local Commerce",
    category: "Local Commerce Super App",
    year: "2026",
    image: "/clients.png",
    alt: "BazarChowk Super App",
    href: "https://bazarchowk.com/",
    external: true,
    icon: ShoppingCart,
    features: ["Local shops", "Essentials", "Rapid delivery"],
    cover: "/veritasco-commerce-work.webp",
    description: "BazarChowk super app connecting towns and villages with rapid 10-minute essential deliveries.",
  },
  {
    name: "Nidhi Banking",
    service: "Nidhi Banking",
    category: "Govt Act Core Banking",
    year: "2025",
    image: "/workspace.png",
    alt: "Nidhi Banking Software",
    href: "/nidhi",
    icon: Landmark,
    features: ["Core banking", "IMPS / NEFT", "MIS reports"],
    cover: "/veritasco-banking-work.webp",
    description: "Enterprise banking platform strictly per Government Act with IMPS/NEFT and 100+ MIS reports.",
  },
]

const partners = ["Delhi Public School", "Spice Route Bistro", "St. Mary's Convent", "BazarChowk Local", "Modern Academy"]
const heroWords = ["Smarter.", "Faster.", "Sharper.", "Stronger."]

const testimonials = [
  {
    name: "Dr. Rajesh Kumar",
    role: "Principal · Delhi Public School",
    image: products[0].image,
    quote: "VeritasCo ERP transformed our attendance. 1,200 students are checked in under 12 minutes every morning with zero proxy marking. Outstanding engineering.",
  },
  {
    name: "Vikram Singh",
    role: "Owner · Spice Route Bistro",
    image: products[1].image,
    quote: "Table turnover increased by 35% in our first two weeks. Customers scan the QR, order instantly, and tickets stream straight to the kitchen display.",
  },
  {
    name: "Sunita Sharma",
    role: "Director · Modern Academy",
    image: products[0].image,
    quote: "Parents love the instant WhatsApp/SMS notification the moment their child enters school. Fee collection dues dropped by 40% in our first quarter.",
  },
]

const faqItems = [
  {
    q: "How does the biometric attendance hardware operate?",
    a: "Our handheld biometric devices operate in-hand anywhere across classrooms, assembly fields, or school buses. With full offline storage for up to 10,000 records, attendance marks in under 2 seconds per student and automatically synchronizes with the cloud when connected.",
  },
  {
    q: "How long does onboarding and deployment take?",
    a: "For schools, full deployment, staff onboarding, and device setup are completed in just 6 days. For Restaurant POS, we configure digital menus and kitchen displays within 48 hours.",
  },
  {
    q: "Can parents monitor attendance and pay school fees via mobile?",
    a: "Yes. Parents receive instant SMS alerts the moment a child checks in. The native parent mobile app provides real-time access to digital diaries, fee payment via UPI/cards, homework submissions, and bus tracking.",
  },
  {
    q: "What makes Restaurant POS different from standard billing software?",
    a: "VeritasCo Restaurant POS eliminates waiter bottlenecks with contactless QR table ordering. Customers scan, order, and pay from their phones while orders stream straight to the Kitchen Display System (KDS) in real time.",
  },
  {
    q: "Is Nidhi Software compliant with Government of India regulations?",
    a: "Strictly. Our Nidhi core banking software is designed purely as per the Government Nidhi Companies Act, providing full member KYC, share management, loans, term deposits, and 100+ automated MIS accounting reports.",
  },
]

function ProductLink({ product, className, children }: {
  product: (typeof products)[number]
  className: string
  children: React.ReactNode
}) {
  if (product.external) {
    return <a href={product.href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>
  }
  return <Link href={product.href} className={className}>{children}</Link>
}

function Hero({ onBookingOpen }: { onBookingOpen: () => void }) {
  const heroRef = useRef<HTMLElement>(null)
  const cursorFrame = useRef<number | null>(null)
  const canAnimate = useRef(false)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let scrollFrame: number | null = null

    function requestParallax() {
      if (!canAnimate.current || scrollFrame !== null) return
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = null
        if (!hero) return
        const bounds = hero.getBoundingClientRect()
        const progress = Math.min(1, Math.max(0, -bounds.top / bounds.height))
        hero.style.setProperty("--hero-scroll", String(progress))
      })
    }

    function syncMotion() {
      canAnimate.current = !motionPreference.matches
      if (canAnimate.current) {
        requestParallax()
      } else {
        if (scrollFrame !== null) cancelAnimationFrame(scrollFrame)
        if (cursorFrame.current !== null) cancelAnimationFrame(cursorFrame.current)
        scrollFrame = null
        cursorFrame.current = null
        if (!hero) return
        delete hero.dataset.pointer
        hero.style.removeProperty("--hero-scroll")
        hero.style.removeProperty("--shift-x")
        hero.style.removeProperty("--shift-y")
      }
    }

    syncMotion()
    motionPreference.addEventListener("change", syncMotion)
    window.addEventListener("scroll", requestParallax, { passive: true })
    window.addEventListener("resize", requestParallax)
    return () => {
      motionPreference.removeEventListener("change", syncMotion)
      window.removeEventListener("scroll", requestParallax)
      window.removeEventListener("resize", requestParallax)
      if (scrollFrame !== null) cancelAnimationFrame(scrollFrame)
      if (cursorFrame.current !== null) cancelAnimationFrame(cursorFrame.current)
    }
  }, [])

  function moveCursor(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || !canAnimate.current) return
    if (cursorFrame.current !== null) cancelAnimationFrame(cursorFrame.current)
    const hero = event.currentTarget
    const { clientX, clientY } = event
    cursorFrame.current = requestAnimationFrame(() => {
      const bounds = hero.getBoundingClientRect()
      const x = clientX - bounds.left
      const y = clientY - bounds.top
      hero.style.setProperty("--pointer-x", `${x}px`)
      hero.style.setProperty("--pointer-y", `${y}px`)
      hero.style.setProperty("--shift-x", `${(x / bounds.width - 0.5) * -22}px`)
      hero.style.setProperty("--shift-y", `${(y / bounds.height - 0.5) * -16}px`)
      hero.dataset.pointer = "active"
      cursorFrame.current = null
    })
  }

  function resetCursor(event: PointerEvent<HTMLElement>) {
    if (cursorFrame.current !== null) cancelAnimationFrame(cursorFrame.current)
    cursorFrame.current = null
    delete event.currentTarget.dataset.pointer
    event.currentTarget.style.setProperty("--shift-x", "0px")
    event.currentTarget.style.setProperty("--shift-y", "0px")
  }

  return (
    <section ref={heroRef} className={styles.hero} aria-labelledby="home-title"
      onPointerMove={moveCursor} onPointerLeave={resetCursor} onPointerCancel={resetCursor}>
      <div className={styles.heroMedia}>
        <Image src="/veritasco-hero-portrait.webp" alt="" fill priority unoptimized className={styles.heroImage} />
      </div>
      <div className={styles.heroShade} aria-hidden="true" />
      <div className={styles.cursorLight} aria-hidden="true" />
      <div className={styles.cursorRing} aria-hidden="true" />
      <div className={styles.heroContent}>
        <div className={styles.heroHighlights}>
          <Link href="/erp" className={styles.heroFeature}>
            <div className={styles.heroFeatureImage}>
              <Image src="/veritasco-school-erp-artwork.webp" alt="" fill unoptimized />
            </div>
            <div className={styles.heroFeatureCaption}>
              <span><strong>{products[0].name}</strong><small>{products[0].category}</small></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </div>
          </Link>
          <nav className={styles.heroIndex} aria-label="Explore products">
            {products.map(product => (
              <ProductLink key={product.name} product={product} className={styles.heroIndexLink}>
                <span aria-hidden="true" />
                {product.service}
                <ArrowUpRight size={15} aria-hidden="true" />
              </ProductLink>
            ))}
          </nav>
        </div>
        <h1 id="home-title" className={styles.heroTitle}>
          <span className={styles.heroTitleLead}>
            <span>Build.</span>{" "}
            <span className={styles.heroSystem}>Every System.</span>{" "}
          </span>
          <span className="sr-only">Smarter.</span>
          <span className={styles.heroWordTrack} aria-hidden="true">
            {heroWords.map((word, index) => (
              <span key={word} style={{ animationDelay: `${index * 3}s` }}>{word}</span>
            ))}
          </span>
        </h1>
        <div className={styles.heroBottom}>
          <p>We engineer unified operational platforms - from India&apos;s #1 School ERP &amp; Handheld Biometrics to QR Restaurant POS, Nidhi Core Banking, and Custom Software Architecture.</p>
          <div className={styles.actions}>
            <VantraButton href="#work" variant="light" ariaLabel="Explore Solutions">Explore Solutions</VantraButton>
            <VantraButton onClick={onBookingOpen} variant="ghost" className="text-white border-white/30" ariaLabel="Book a Free Demo">Book a Free Demo</VantraButton>
          </div>
          <a href="#overview" className={styles.scrollLink} aria-label="Scroll to the VeritasCo overview">
            <ArrowDown size={19} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

function Overview() {
  const overviewRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = overviewRef.current
    if (!section) return
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame: number | null = null

    const update = () => {
      if (motion.matches || frame !== null) return
      frame = requestAnimationFrame(() => {
        frame = null
        const { top, height } = section.getBoundingClientRect()
        const viewport = window.innerHeight
        const progress = Math.max(0, Math.min(1, (viewport - top) / (viewport + height)))
        section.style.setProperty("--overview-shift", `${14 * progress - 7}%`)
        section.style.setProperty("--overview-ink-first", `${Math.max(0, Math.min(100, (progress - 0.23) * 325))}%`)
        section.style.setProperty("--overview-ink-last", `${Math.max(0, Math.min(100, (progress - 0.4) * 340))}%`)
      })
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    motion.addEventListener("change", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
      motion.removeEventListener("change", update)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section ref={overviewRef} id="overview" className={`${styles.section} ${styles.overview}`} aria-labelledby="overview-title">
      <div className={`${styles.frame} ${styles.overviewGrid}`}>
        <ScrollReveal className={styles.overviewVisual}>
          <p className={styles.overviewLabel}>About us</p>
          <div className={styles.overviewPortrait}>
            <Image src="/veritasco-overview.webp" alt="" fill unoptimized />
          </div>
        </ScrollReveal>

        <div className={styles.overviewMessage}>
          <ScrollReveal className={styles.overviewDetail} threshold={0.05}>
            <Image src="/veritasco-school-erp-artwork.webp" alt="" fill unoptimized />
          </ScrollReveal>
          <h2 id="overview-title" className={styles.statement}>
            VeritasCo builds{" "}
            <span>School ERP, digital POS, and local commerce.</span>{" "}
            <span>All of it made to hold together.</span>
          </h2>
          <ScrollReveal threshold={0.1}>
            <p className={styles.overviewCopy}>
              Backed by a dedicated senior engineering team, we design, deploy, and support resilient
              operational software across India.
            </p>
            <ul className={styles.overviewProducts} aria-label="Our products">
              {products.map(product => (
                <li key={product.name}>
                  <ProductLink product={product} className={styles.overviewPill}>
                    {product.service}<ArrowUpRight size={13} aria-hidden="true" />
                  </ProductLink>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>

        <ScrollReveal className={styles.overviewLink}>
          <VantraButton href="/about" variant="ghost" ariaLabel="More about VeritasCo">More About Us</VantraButton>
        </ScrollReveal>

        <ScrollReveal className={styles.overviewStats}>
          <dl>
            <div><dt>Schools served</dt><dd>50+</dd></div>
            <div><dt>Daily users</dt><dd>50,000+</dd></div>
            <div><dt>Client rating</dt><dd>4.9<small>/5</small></dd></div>
          </dl>
        </ScrollReveal>
      </div>
    </section>
  )
}

function Services() {
  const [hovered, setHovered] = useState<number | null>(null)
  const [focused, setFocused] = useState<number | null>(null)
  const [pinned, setPinned] = useState<number | null>(null)
  const preview = hovered ?? focused ?? pinned

  return (
    <section id="services" className={`${styles.section} ${styles.services}`} aria-labelledby="services-title">
      <div className={styles.frame}>
        <ScrollReveal className={styles.servicesHeading}>
          <h2 id="services-title" className={styles.title}>What we do.</h2>
          <VantraButton href="#work" variant="ghost" ariaLabel="Explore VeritasCo solutions">Explore Solutions</VantraButton>
        </ScrollReveal>
        <div className={styles.serviceLabels} aria-hidden="true"><span>Services</span><span>Includes</span></div>
        <ul className={styles.serviceList}>
          {products.map((product, index) => (
            <li key={product.name} className={styles.serviceRow} data-preview={preview === index}
              onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(index) }}
              onPointerLeave={event => { if (event.pointerType === "mouse") setHovered(null) }}
              onFocus={event => setFocused(event.target.matches("a:focus-visible") ? index : null)}
              onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(null) }}
              onKeyDown={event => {
                if (event.key === "Escape") {
                  setHovered(null)
                  setFocused(null)
                  setPinned(null)
                }
              }}>
              <h3>
                <ProductLink product={product} className={styles.serviceName}>
                  <product.icon size={23} strokeWidth={1.45} aria-hidden="true" />
                  {product.service}
                </ProductLink>
              </h3>
              <div className={styles.serviceDetails}>
                <ul className={styles.serviceTags}>{product.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
                <p>{product.description}</p>
              </div>
              <div className={styles.serviceActions}>
                <button type="button" className={styles.circle} aria-pressed={pinned === index}
                  aria-label={`Keep ${product.service} preview open`}
                  onClick={() => setPinned(current => current === index ? null : index)}>
                  <ImageIcon size={17} aria-hidden="true" />
                </button>
                <ProductLink product={product} className={styles.circle}>
                  <span className="sr-only">Explore {product.service}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </ProductLink>
              </div>
              <div className={styles.servicePreview} aria-hidden="true">
                <div className={styles.previewStack}>
                  <div className={styles.previewBack}><Image src={product.image} alt="" fill sizes="170px" /></div>
                  <div className={styles.previewFront}><Image src={product.preview ?? product.cover} alt="" fill sizes="170px" /></div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ProjectInterlude() {
  return (
    <section className={styles.interlude} aria-labelledby="interlude-title">
      <div className={styles.interludeMedia} aria-hidden="true">
        <Image src="/veritasco-projects-interlude.webp" alt="" fill unoptimized />
      </div>
      <div className={`${styles.frame} ${styles.interludeContent}`}>
        <ScrollReveal threshold={0.08}>
          <h2 id="interlude-title">Built for daily<br /> operations.</h2>
          <VantraButton href="#work" variant="light">Explore Projects</VantraButton>
        </ScrollReveal>
      </div>
    </section>
  )
}

function ClientStories() {
  const [active, setActive] = useState(0)
  const client = testimonials[active]

  function step(direction: number) {
    setActive(current => (current + direction + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className={`${styles.section} ${styles.testimonials}`} aria-labelledby="clients-title">
      <div className={styles.frame}>
        <ScrollReveal>
          <h2 id="clients-title" className={styles.title}>What our<br /> clients say.</h2>
        </ScrollReveal>
        <div className={styles.storyGrid}>
          <div className={styles.storyMedia} aria-hidden="true">
            <Image key={client.name} src={client.image} alt="" fill sizes="(max-width: 760px) 92vw, 45vw" />
          </div>
          <div className={styles.storyContent}>
            <div aria-live="polite" aria-atomic="true">
              <div key={client.name} className={styles.storyQuote}>
                <span aria-hidden="true" className={styles.quoteMark}>“</span>
                <blockquote>{client.quote}</blockquote>
                <div className={styles.storyCredit}>
                  <strong>{client.name}</strong>
                  <span>{client.role}</span>
                </div>
              </div>
            </div>
            <div className={styles.storyBottom}>
              <div className={styles.rating}>
                <strong>4.9<small>/5</small></strong>
                <p>Across 500+ school launches and restaurant setups, rated by the administrators and teams we shipped with.</p>
                <span>Trusted by 50,000+ daily users</span>
              </div>
              <div className={styles.storyControls} aria-label="Testimonial controls">
                <button type="button" onClick={() => step(-1)} aria-label="Previous testimonial"><ArrowLeft size={18} aria-hidden="true" /></button>
                <button type="button" onClick={() => step(1)} aria-label="Next testimonial"><ArrowRight size={18} aria-hidden="true" /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [isSupportOpen, setIsSupportOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [tickerPaused, setTickerPaused] = useState(false)
  const openBooking = () => setIsBookingOpen(true)
  const openSupport = () => setIsSupportOpen(true)

  return (
    <>
      <div className={styles.nav}>
        <MainNav editorial onSupportOpen={openSupport} onBookingOpen={openBooking} />
      </div>
      <main className={styles.home}>
        <Hero onBookingOpen={openBooking} />

        <Overview />

        <Services />
        <ProjectInterlude />

        <div className={styles.ticker} aria-label="Institutions" data-paused={tickerPaused}>
          <button type="button" className={styles.tickerControl} onClick={() => setTickerPaused(paused => !paused)}
            aria-label={tickerPaused ? "Play institution ticker" : "Pause institution ticker"}>
            {tickerPaused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
          </button>
          <div className={styles.tickerTrack}>
            {[false, true].map(duplicate => (
              <ul key={String(duplicate)} aria-hidden={duplicate || undefined}>
                {partners.map(partner => <li key={partner}>{partner}<span aria-hidden="true">✦</span></li>)}
              </ul>
            ))}
          </div>
        </div>

        <section id="work" className={`${styles.section} ${styles.work}`} aria-labelledby="work-title">
          <div className={styles.frame}>
            <ScrollReveal className={styles.workHeading}>
              <div>
                <p className={styles.overviewLabel}>Selected work</p>
                <h2 id="work-title" className={styles.title}>Solutions<br /> that last.</h2>
              </div>
              <VantraButton href="#projects" variant="ghost">View Projects</VantraButton>
            </ScrollReveal>
            <div id="projects" className={styles.workGrid}>
              {products.map((product, index) => (
                <ScrollReveal key={product.name} delay={index % 2 * 120}>
                  <ProductLink product={product} className={styles.project}>
                    <div className={styles.projectImage}>
                      <Image src={product.cover} alt={product.alt} fill sizes="(max-width: 760px) 92vw, 54vw" />
                    </div>
                    <div className={styles.projectMeta}>
                      <div>
                        <h3>{product.name}</h3>
                        <div className={styles.projectTags}><span>{product.category}</span><span>{product.year}</span></div>
                      </div>
                      <span className={styles.projectAction}>
                        <span>{product.external ? "Visit BazarChowk" : "Discover platform"}</span>
                        <span className={styles.circle}><ArrowUpRight size={17} aria-hidden="true" /></span>
                      </span>
                    </div>
                  </ProductLink>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <ClientStories />

        <section id="faq" className={`${styles.section} ${styles.faq}`} aria-labelledby="faq-title">
          <div className={`${styles.frame} ${styles.split}`}>
            <ScrollReveal>
              <h2 id="faq-title" className={styles.title}>Frequently<br /> asked questions.</h2>
              <p>Clear answers on implementation timelines, hardware specs, and software support.</p>
            </ScrollReveal>
            <div className={styles.faqList}>
              {faqItems.map((item, index) => (
                <div key={item.q} className={styles.faqItem}>
                  <h3>
                    <button type="button" id={`faq-question-${index}`} aria-controls={`faq-answer-${index}`}
                      aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                      {item.q}<Plus size={18} aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={`faq-answer-${index}`} aria-labelledby={`faq-question-${index}`}
                    className={styles.faqAnswer} aria-hidden={openFaq !== index}>
                    <div><p>{item.a}</p></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="custom-software" className={`${styles.section} ${styles.booking}`} aria-labelledby="booking-title">
          <div className={`${styles.frame} ${styles.split}`}>
            <ScrollReveal>
              <h2 id="booking-title" className={styles.title}>Create Custom Software &amp; Dedicated Services.</h2>
              <p>Book a dedicated 30-minute discovery call directly with the VeritasCo engineering leadership on Cal.com. Pick your preferred date and time slot below.</p>
              <address className={styles.contactDetails}>
                <span>Direct Mail: <a href="mailto:info@veritasco.tech">info@veritasco.tech</a></span>
                <span>Direct Phone: <a href="tel:+918709442363">+91-8709442363</a></span>
              </address>
            </ScrollReveal>
            <CalDirectEmbed height="620px" />
          </div>
        </section>

        <section id="careers" className={styles.careers} aria-labelledby="careers-title">
          <Image src="/veritasco-editorial-hero.webp" alt="" fill unoptimized />
          <div className={styles.careersShade} aria-hidden="true" />
          <ScrollReveal className={`${styles.frame} ${styles.careersContent}`}>
            <h2 id="careers-title" className={styles.title}>Build<br /> what&apos;s next with us.</h2>
            <div>
              <p>Wherever you sit at VeritasCo, there is room to shape real institutions and leave a lasting mark.</p>
              <div className={styles.actions}>
                <VantraButton onClick={openBooking} variant="light" ariaLabel="Start a Project">Start a Project</VantraButton>
                <VantraButton href="/join-us" variant="ghost" className="text-white border-white/30" ariaLabel="Join the Team">Join the Team</VantraButton>
              </div>
            </div>
          </ScrollReveal>
        </section>
        <SiteFooter onSupportOpen={openSupport} onBookingOpen={openBooking} />
      </main>
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      <ContactSupportModal isOpen={isSupportOpen} onClose={() => setIsSupportOpen(false)} />
    </>
  )
}
