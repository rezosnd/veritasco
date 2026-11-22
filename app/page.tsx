"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { MainNav } from "@/components/main-nav"
import { SiteFooter } from "@/components/site-footer"
import { VantraButton } from "@/components/vantra-button"
import { CalDirectEmbed } from "@/components/cal-direct-embed"
import { ScrollReveal } from "@/components/scroll-reveal"
import { WordRotate } from "@/components/word-rotate"
import { WordReveal } from "@/components/word-reveal"
import { Tilt } from "@/components/tilt"
import { TopographyBackground } from "@/components/animate-ui/backgrounds/topography"
import BookingModal from "@/components/booking-modal"
import ContactSupportModal from "@/components/contact-support-modal"
import {
  GraduationCap,
  Utensils,
  ShoppingCart,
  Landmark,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
} from "lucide-react"

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [isSupportOpen, setIsSupportOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setScrollProgress(max > 0 ? h.scrollTop / max : 0)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleSpotlight = (e: { clientX: number; clientY: number; currentTarget: HTMLElement }) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    el.style.setProperty("--mx", `${e.clientX - r.left}px`)
    el.style.setProperty("--my", `${e.clientY - r.top}px`)
  }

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

  return (
    <>
      <main className="relative min-h-svh overflow-x-hidden bg-[#f5f4f0] text-[#0a0a0a]">
        {/* Scroll progress */}
        <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress})` }} aria-hidden="true" />

        {/* Top Minimal Floating Navbar */}
        <MainNav
          onSupportOpen={() => setIsSupportOpen(true)}
          onBookingOpen={() => setIsBookingOpen(true)}
        />

        {/* ══ 1. HERO SECTION (Framed Canvas with 4-Side Soft Bone Border) ══ */}
        <div className="hero_frame_wrap">
          <section data-surface="dark" data-screen-label="Hero" className="section_hero">
            {/* Cinematic Background Image */}
            <div className="hero_image">
              <Image
                src="/hero1.png"
                alt="VeritasCo Platform Background"
                fill
                priority
                quality={95}
                className="object-cover animate-hero-bg"
              />
            </div>

            {/* Ambient drifting glows */}
            <div className="hero_glow" aria-hidden="true" />
            <div className="hero_glow is-second" aria-hidden="true" />

            {/* Interactive topographic terrain — cursor raises a peak, clicks drop waves */}
            <TopographyBackground
              className="absolute inset-0 z-[5] flex flex-col justify-end"
              lineColor="rgba(245, 244, 240, 0.30)"
              speed={0.6}
              peak={0.9}
            >
            <div className="hero_content">
              <div className="padding-global">
                <div className="container-max">
                  <div className="hero_layout">
                    {/* Left Column: Editorial Heading & Subtitle */}
                    <div className="max-w-2xl">

                      <h1 className="heading-style-h0 text-white mb-6">
                        <span className="hero-mask">
                          <span style={{ animationDelay: "0.15s" }}>Build.</span>
                        </span>
                        <span className="hero-mask">
                          <span className="hero-title-outline" style={{ animationDelay: "0.3s" }}>
                            Every System.
                          </span>
                        </span>
                        <span className="hero-mask">
                          <span style={{ animationDelay: "0.45s" }}>
                            <WordRotate words={["Smarter.", "Faster.", "Sharper.", "Stronger."]} />
                          </span>
                        </span>
                      </h1>

                      <p className="text-sm sm:text-base md:text-lg font-normal leading-relaxed text-[#f5f4f0]/75 max-w-lg mb-8 hero-fade" style={{ animationDelay: "0.65s" }}>
                        We engineer unified operational platforms — from India&apos;s #1 School ERP &amp; Handheld Biometrics to QR Restaurant POS, Nidhi Core Banking, and Custom Software Architecture.
                      </p>

                      <div className="buttons_row hero-fade" style={{ animationDelay: "0.85s" }}>
                        <VantraButton
                          href="#work"
                          variant="light"
                          ariaLabel="Explore Solutions"
                        >
                          Explore Solutions
                        </VantraButton>

                        <VantraButton
                          onClick={() => setIsBookingOpen(true)}
                          variant="ghost"
                          className="text-white border-white/30"
                          ariaLabel="Book a Free Demo"
                        >
                          Book a Free Demo
                        </VantraButton>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </TopographyBackground>
          </section>
        </div>

        {/* ══ 2. STATEMENT & MARQUEE SECTION ══ */}
        <section className="section_statement">
          <div className="padding-global">
            <div className="container-max">
              <div className="statement_wrap">
                <WordReveal
                  className="statement_text"
                  text="VeritasCo builds School ERP, digital POS, and local commerce. All of it made to hold together."
                />

                {/* Infinite Partner / Institution Marquee */}
                <ScrollReveal animation="fade-up" delay={200}>
                <div className="statement_marquee">
                  <div className="statement_track">
                    {/* First Loop */}
                    <div className="statement_set">
                      <div className="flex items-center gap-3 font-display font-semibold text-xl tracking-tight text-black/60">
                        <GraduationCap className="w-6 h-6 text-black/40" />
                        <span>Delhi Public School</span>
                      </div>
                      <div className="flex items-center gap-3 font-display font-semibold text-xl tracking-tight text-black/60">
                        <Utensils className="w-6 h-6 text-black/40" />
                        <span>Spice Route Bistro</span>
                      </div>
                      <div className="flex items-center gap-3 font-display font-semibold text-xl tracking-tight text-black/60">
                        <GraduationCap className="w-6 h-6 text-black/40" />
                        <span>St. Mary's Convent</span>
                      </div>
                      <div className="flex items-center gap-3 font-display font-semibold text-xl tracking-tight text-black/60">
                        <ShoppingCart className="w-6 h-6 text-black/40" />
                        <span>BazarChowk Local</span>
                      </div>
                      <div className="flex items-center gap-3 font-display font-semibold text-xl tracking-tight text-black/60">
                        <Landmark className="w-6 h-6 text-black/40" />
                        <span>Modern Academy</span>
                      </div>
                    </div>

                    {/* Duplicate Loop for Continuous Marquee */}
                    <div className="statement_set" aria-hidden="true">
                      <div className="flex items-center gap-3 font-display font-semibold text-xl tracking-tight text-black/60">
                        <GraduationCap className="w-6 h-6 text-black/40" />
                        <span>Delhi Public School</span>
                      </div>
                      <div className="flex items-center gap-3 font-display font-semibold text-xl tracking-tight text-black/60">
                        <Utensils className="w-6 h-6 text-black/40" />
                        <span>Spice Route Bistro</span>
                      </div>
                      <div className="flex items-center gap-3 font-display font-semibold text-xl tracking-tight text-black/60">
                        <GraduationCap className="w-6 h-6 text-black/40" />
                        <span>St. Mary's Convent</span>
                      </div>
                      <div className="flex items-center gap-3 font-display font-semibold text-xl tracking-tight text-black/60">
                        <ShoppingCart className="w-6 h-6 text-black/40" />
                        <span>BazarChowk Local</span>
                      </div>
                      <div className="flex items-center gap-3 font-display font-semibold text-xl tracking-tight text-black/60">
                        <Landmark className="w-6 h-6 text-black/40" />
                        <span>Modern Academy</span>
                      </div>
                    </div>
                  </div>
                  <div className="statement_cover" />
                </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* ══ 3. WORK & SOLUTIONS GRID (Vantra Project Cards) ══ */}
        <section id="work" data-screen-label="Selected work" className="section_work padding-section">
          <div className="padding-global">
            <div className="container-max">
              {/* Header */}
              <ScrollReveal animation="fade-up">
              <div className="section_header">
                <div>
                  <h2 className="heading-style-h2 text-[#0a0a0a]">
                    Solutions{" "}
                    <br className="hidden sm:inline" />
                    that last.
                  </h2>
                </div>
              </div>
              </ScrollReveal>

              {/* 2x2 Grid */}
              <div className="work_grid">
                {/* Card 1: School ERP */}
                <ScrollReveal animation="fade-up" delay={0}>
                <Tilt>
                <Link href="/erp" className="work_card group">
                  <Image
                    src="/erp_hero_bg.png"
                    alt="School ERP Platform"
                    fill
                    className="work_card-img"
                  />
                  <div className="work_panel">
                    <div className="work_panel-left">
                      <h3 className="work_client">School ERP+</h3>
                      <div className="work_meta-stack">
                        <span className="work_meta-year">2026</span>
                        <span className="work_meta-cat">Education &amp; Biometric</span>
                      </div>
                    </div>
                    <div className="work_cta-wrap">
                      <div className="work_link">
                        <span className="work_link-text">Discover platform</span>
                        <ArrowUpRight className="work_link-icon w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
                </Tilt>
                </ScrollReveal>

                {/* Card 2: Restaurant POS */}
                <ScrollReveal animation="fade-up" delay={120}>
                <Tilt>
                <Link href="/pos" className="work_card group">
                  <Image
                    src="/pos-bg.png"
                    alt="Restaurant POS System"
                    fill
                    className="work_card-img"
                  />
                  <div className="work_panel">
                    <div className="work_panel-left">
                      <h3 className="work_client">Restaurant POS®</h3>
                      <div className="work_meta-stack">
                        <span className="work_meta-year">2026</span>
                        <span className="work_meta-cat">QR Ordering &amp; KDS</span>
                      </div>
                    </div>
                    <div className="work_cta-wrap">
                      <div className="work_link">
                        <span className="work_link-text">Discover platform</span>
                        <ArrowUpRight className="work_link-icon w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
                </Tilt>
                </ScrollReveal>

                {/* Card 3: BazarChowk Super App */}
                <ScrollReveal animation="fade-up" delay={240}>
                <Tilt>
                <a
                  href="https://bazarchowk.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work_card group"
                >
                  <Image
                    src="/clients.png"
                    alt="BazarChowk Super App"
                    fill
                    className="work_card-img object-cover"
                  />
                  <div className="work_panel">
                    <div className="work_panel-left">
                      <h3 className="work_client">BazarChowk+</h3>
                      <div className="work_meta-stack">
                        <span className="work_meta-year">2026</span>
                        <span className="work_meta-cat">Local Commerce Super App</span>
                      </div>
                    </div>
                    <div className="work_cta-wrap">
                      <div className="work_link">
                        <span className="work_link-text">Visit BazarChowk</span>
                        <ArrowUpRight className="work_link-icon w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </a>
                </Tilt>
                </ScrollReveal>

                {/* Card 4: Nidhi Banking Software */}
                <ScrollReveal animation="fade-up" delay={360}>
                <Tilt>
                <Link href="/nidhi" className="work_card group">
                  <Image
                    src="/workspace.png"
                    alt="Nidhi Banking Software"
                    fill
                    className="work_card-img"
                  />
                  <div className="work_panel">
                    <div className="work_panel-left">
                      <h3 className="work_client">Nidhi Banking®</h3>
                      <div className="work_meta-stack">
                        <span className="work_meta-year">2025</span>
                        <span className="work_meta-cat">Govt Act Core Banking</span>
                      </div>
                    </div>
                    <div className="work_cta-wrap">
                      <div className="work_link">
                        <span className="work_link-text">Discover platform</span>
                        <ArrowUpRight className="work_link-icon w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
                </Tilt>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* ══ EDITORIAL PRODUCT TICKER ══ */}
        <div className="giant_marquee" aria-hidden="true">
          <div className="giant_track">
            {[0, 1].map((i) => (
              <span className="giant_set" key={i}>
                <span className="giant_word">School ERP</span>
                <span className="giant_sep">◆</span>
                <span className="giant_word">Restaurant POS</span>
                <span className="giant_sep">◆</span>
                <span className="giant_word">Nidhi Banking</span>
                <span className="giant_sep">◆</span>
                <span className="giant_word">BazarChowk</span>
                <span className="giant_sep">◆</span>
              </span>
            ))}
          </div>
        </div>

        {/* ══ 4. SERVICES / PRACTICES (What we actually do.) ══ */}
        <section id="services" data-screen-label="Services" className="section_services padding-section">
          <div className="padding-global">
            <div className="container-max">
              <ScrollReveal animation="fade-up">
              <div className="section_header">
                <div>
                  <h2 className="heading-style-h2 text-[#0a0a0a]">
                    What{" "}
                    <br className="hidden sm:inline" />
                    we do.
                  </h2>
                </div>
              </div>
              </ScrollReveal>

              <div className="services_grid">
                {/* 001 */}
                <ScrollReveal animation="fade-up" delay={0}>
                <div className="services_card spotlight" onMouseMove={handleSpotlight}>
                  <div className="services_glyph-wrap">
                    <GraduationCap className="w-5 h-5 text-[#0a0a0a]" />
                  </div>
                  <div className="services_card-body">
                    <div className="services_card-label">School ERP</div>
                    <div className="services_card-text">
                      In-hand biometric attendance, automated fee management, student LMS, and parent tracking apps.
                    </div>
                  </div>
                </div>
                </ScrollReveal>

                {/* 002 */}
                <ScrollReveal animation="fade-up" delay={100}>
                <div className="services_card spotlight" onMouseMove={handleSpotlight}>
                  <div className="services_glyph-wrap">
                    <Utensils className="w-5 h-5 text-[#0a0a0a]" />
                  </div>
                  <div className="services_card-body">
                    <div className="services_card-label">Restaurant POS</div>
                    <div className="services_card-text">
                      QR table ordering, real-time kitchen displays, auto-billing with instant UPI, and inventory sync.
                    </div>
                  </div>
                </div>
                </ScrollReveal>

                {/* 003 */}
                <ScrollReveal animation="fade-up" delay={200}>
                <div className="services_card spotlight" onMouseMove={handleSpotlight}>
                  <div className="services_glyph-wrap">
                    <ShoppingCart className="w-5 h-5 text-[#0a0a0a]" />
                  </div>
                  <div className="services_card-body">
                    <div className="services_card-label">Local Commerce</div>
                    <div className="services_card-text">
                      BazarChowk super app connecting towns and villages with rapid 10-minute essential deliveries.
                    </div>
                  </div>
                </div>
                </ScrollReveal>

                {/* 004 */}
                <ScrollReveal animation="fade-up" delay={300}>
                <div className="services_card spotlight" onMouseMove={handleSpotlight}>
                  <div className="services_glyph-wrap">
                    <Landmark className="w-5 h-5 text-[#0a0a0a]" />
                  </div>
                  <div className="services_card-body">
                    <div className="services_card-label">Nidhi Banking</div>
                    <div className="services_card-text">
                      Enterprise banking platform strictly per Government Act with IMPS/NEFT and 100+ MIS reports.
                    </div>
                  </div>
                </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* ══ 5. DIRECT CAL.COM INTERACTIVE SCHEDULER ══ */}
        <section id="custom-software" className="padding-section pt-0">
          <div className="padding-global">
            <div className="container-max">
              <ScrollReveal animation="fade-up">
              <div className="border border-[rgba(10,10,10,0.08)] bg-white rounded-3xl p-6 sm:p-10 lg:p-14 shadow-sm spotlight" onMouseMove={handleSpotlight}>
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-8 border-b border-[rgba(10,10,10,0.08)]">
                  <div>
                    <h2 className="heading-style-h2 text-[#0a0a0a] tracking-tight">
                      Create Custom Software{" "}
                      <br className="hidden sm:inline" />
                      &amp; Dedicated Services.
                    </h2>
                  </div>
                  <p className="text-sm md:text-base text-[#737373] max-w-md font-normal leading-relaxed">
                    Book a dedicated 30-minute discovery call directly with the VeritasCo engineering leadership on Cal.com. Pick your preferred date and time slot below.
                  </p>
                </div>

                {/* Live Embedded Cal.com Interactive Calendar */}
                <div className="max-w-4xl mx-auto">
                  <CalDirectEmbed height="620px" />
                </div>

                <div className="mt-8 pt-6 border-t border-[rgba(10,10,10,0.06)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                  <div className="flex flex-wrap items-center gap-3 text-[#737373]">
                    <span>Direct Mail: <a href="mailto:info@veritasco.tech" className="text-[#0a0a0a] font-medium hover:underline">info@veritasco.tech</a></span>
                    <span>·</span>
                    <span>Direct Phone: <a href="tel:+918709442363" className="text-[#0a0a0a] font-medium hover:underline">+91-8709442363</a></span>
                  </div>
                </div>
              </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ══ 6. TESTIMONIALS (What clients say back.) ══ */}
        <section id="testimonials" data-screen-label="Testimonials" className="section_testimonials padding-section pt-0">
          <div className="padding-global">
            <div className="container-max">
              <ScrollReveal animation="fade-up">
              <div className="section_header">
                <div>
                  <h2 className="heading-style-h2 text-[#0a0a0a]">
                    What our{" "}
                    <br className="hidden sm:inline" />
                    clients say.
                  </h2>
                </div>
              </div>
              </ScrollReveal>

              <div className="testimonial_grid">
                {/* Vantra Score Card */}
                <ScrollReveal animation="fade-up" delay={0}>
                <div className="testimonial_card is-score spotlight spotlight-dark" onMouseMove={handleSpotlight}>
                  <div className="testimonial_score-row">
                    <div className="testimonial_score">
                      <span>4.9</span>
                      <span className="testimonial_score-max">/5</span>
                    </div>
                    <div className="testimonial_score-text">
                      Across 500+ school launches and restaurant setups, rated by the administrators and teams we shipped with.
                    </div>
                  </div>

                  <div className="testimonial_faces">
                    <div className="testimonial_stack">
                      <Image
                        src="/rehan.png"
                        alt="Client avatar"
                        width={34}
                        height={34}
                        className="testimonial_face"
                      />
                      <Image
                        src="/aman.png"
                        alt="Client avatar"
                        width={34}
                        height={34}
                        className="testimonial_face"
                      />
                    </div>
                    <div className="testimonial_faces-label">Trusted by 50,000+ daily users</div>
                  </div>
                </div>
                </ScrollReveal>

                {/* Card 1 */}
                <ScrollReveal animation="fade-up" delay={100}>
                <div className="testimonial_card spotlight" onMouseMove={handleSpotlight}>
                  <div className="testimonial_person">
                    <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center font-bold text-sm">
                      RK
                    </div>
                    <div className="testimonial_person-meta">
                      <div className="testimonial_name">Dr. Rajesh Kumar</div>
                      <div className="testimonial_role">Principal · Delhi Public School</div>
                    </div>
                  </div>
                  <div className="testimonial_quote">
                    "VeritasCo ERP transformed our attendance. 1,200 students are checked in under 12 minutes every morning with zero proxy marking. Outstanding engineering."
                  </div>
                </div>
                </ScrollReveal>

                {/* Card 2 */}
                <ScrollReveal animation="fade-up" delay={200}>
                <div className="testimonial_card spotlight" onMouseMove={handleSpotlight}>
                  <div className="testimonial_person">
                    <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center font-bold text-sm">
                      VS
                    </div>
                    <div className="testimonial_person-meta">
                      <div className="testimonial_name">Vikram Singh</div>
                      <div className="testimonial_role">Owner · Spice Route Bistro</div>
                    </div>
                  </div>
                  <div className="testimonial_quote">
                    "Table turnover increased by 35% in our first two weeks. Customers scan the QR, order instantly, and tickets stream straight to the kitchen display."
                  </div>
                </div>
                </ScrollReveal>

                {/* Card 3 */}
                <ScrollReveal animation="fade-up" delay={300}>
                <div className="testimonial_card spotlight" onMouseMove={handleSpotlight}>
                  <div className="testimonial_person">
                    <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center font-bold text-sm">
                      SS
                    </div>
                    <div className="testimonial_person-meta">
                      <div className="testimonial_name">Sunita Sharma</div>
                      <div className="testimonial_role">Director · Modern Academy</div>
                    </div>
                  </div>
                  <div className="testimonial_quote">
                    "Parents love the instant WhatsApp/SMS notification the moment their child enters school. Fee collection dues dropped by 40% in our first quarter."
                  </div>
                </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* ══ 7. FAQ (Before you brief us.) ══ */}
        <section id="faq" data-screen-label="FAQ" className="section_faq padding-section pt-0">
          <div className="padding-global">
            <div className="container-max">
              <div className="faq_layout">
                {/* Left Column: Sticky Heading */}
                <ScrollReveal animation="slide-right">
                <div className="faq_head">
                  <h2 className="heading-style-h2 text-[#0a0a0a]">
                    Frequently{" "}
                    <br className="hidden sm:inline" />
                    asked questions.
                  </h2>
                  <p className="mt-4 text-sm text-[#737373] max-w-xs font-normal leading-relaxed">
                    Clear answers on implementation timelines, hardware specs, and software support.
                  </p>
                </div>
                </ScrollReveal>

                {/* Right Column: Accordion */}
                <ScrollReveal animation="slide-left" delay={150}>
                <div className="faq_list">
                  {faqItems.map((item, idx) => {
                    const isOpen = openFaq === idx
                    return (
                      <div
                        key={idx}
                        className={`faq_row ${isOpen ? "is-open" : ""}`}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                      >
                        <div className="faq_row-head">
                          <div className="faq_question">{item.q}</div>
                          <div className="faq_icon">
                            <div className="faq_icon-h" />
                            <div className="faq_icon-v" />
                          </div>
                        </div>
                        <div className="faq_answer">
                          <p className="faq_answer-text">{item.a}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* ══ 8. CAREERS / START DEPLOYMENT BANNER ══ */}
        <div className="hero_frame_wrap">
          <section id="careers" className="section_careers">
            <div className="careers_media">
              <Image
                src="/about_hero_v3.png"
                alt="VeritasCo Team"
                fill
                className="image-cover"
              />
            </div>

            <TopographyBackground
              className="absolute inset-0 z-[2] flex flex-col justify-center"
              lineColor="rgba(245, 244, 240, 0.16)"
              speed={0.4}
              peak={0.6}
            >
            <div className="padding-global">
              <div className="container-max">
                <ScrollReveal animation="fade-up">
                <div className="careers_content">
                  <div className="careers_title-wrap">
                    <h2 className="careers_title">
                      Build{" "}
                      <br className="hidden sm:inline" />
                      what’s next with us.
                    </h2>
                  </div>

                  <p className="careers_text">
                    Wherever you sit at VeritasCo, there is room to shape real institutions and leave a lasting mark.
                  </p>

                  <div className="buttons_row">
                    <VantraButton
                      onClick={() => setIsBookingOpen(true)}
                      variant="light"
                    >
                      Start a Project
                    </VantraButton>

                    <VantraButton
                      href="/join-us"
                      variant="dark"
                    >
                      Join the Team
                    </VantraButton>
                  </div>
                </div>
                </ScrollReveal>
              </div>
            </div>
            </TopographyBackground>
          </section>
        </div>

        {/* ══ 9. FOOTER ══ */}
        <SiteFooter
          onSupportOpen={() => setIsSupportOpen(true)}
          onBookingOpen={() => setIsBookingOpen(true)}
        />
      </main>

      {/* Booking and Support Modals */}
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      <ContactSupportModal isOpen={isSupportOpen} onClose={() => setIsSupportOpen(false)} />
    </>
  )
}
