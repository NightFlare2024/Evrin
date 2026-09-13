import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Clock,
  Compass,
  Users,
  Layers3,
  PenTool,
  Box,
  FileCheck2,
  HardHat,
  Cuboid,
  Phone,
  Mail,
  MapPin,
  Star,
  ChevronDown,
  Plus,
} from "lucide-react";
import logoWhite from "@/assets/evrin-logo-white.png.asset.json";
import logoDark from "@/assets/evrin-logo-dark.png.asset.json";
import northstar from "@/assets/partners/northstar.png.asset.json";
import portauthority from "@/assets/partners/portauthority.png.asset.json";
import avid from "@/assets/partners/avid.png.asset.json";
import walmart from "@/assets/partners/walmart.png.asset.json";
import cgm from "@/assets/partners/cgm.png.asset.json";
import sanford from "@/assets/partners/sanford.png.asset.json";
import usbank from "@/assets/partners/usbank.png.asset.json";
import { CustomCursor } from "@/components/CustomCursor";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Evrin Engineering Consultants — Pre-Construction Done Right" },
      {
        name: "description",
        content:
          "Pre-construction engineering, estimating, BIM coordination, shop drawings & drafting for contractors, architects and developers across the USA, Canada and Australia.",
      },
      { property: "og:title", content: "Evrin Engineering Consultants" },
      {
        property: "og:description",
        content: "Building confidence before construction begins.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <CustomCursor />
      <Header />
      <Hero />
      <Intro />
      <WhatWeDeliver />
      <OurStory />
      <Services />
      <WhyEvrin />
      <Process />
      <Testimonials />
      <FAQ />
      <Partners />
      <QuoteSection />
      <Contact />
      <Footer />
    </div>
  );
}

/* ---------- Header ---------- */
function Header() {
  // (component below)
  return HeaderInner();
}

function SectionTitle({
  num,
  eyebrow,
  line1,
  line2,
  dark = false,
  align = "left",
}: {
  num: string;
  eyebrow: string;
  line1: string;
  line2: string;
  dark?: boolean;
  align?: "left" | "center";
}) {
  const mutedText = dark ? "text-white/50" : "text-black/50";
  const lineColor = dark ? "bg-white/40" : "bg-black/40";
  const faded = dark ? "text-white/25" : "text-black/20";
  const solid = dark ? "text-white" : "text-black";
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <Reveal>
        <div
          className={`mb-8 flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.45em] ${mutedText} ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className="font-mono">{num}</span>
          <span className={`h-px w-14 ${lineColor} animate-line-grow`} />
          <span>{eyebrow}</span>
        </div>
      </Reveal>
      <Reveal delay={140}>
        <h2 className="font-hero uppercase text-[clamp(2.4rem,7.5vw,6.5rem)] leading-[0.92]">
          <span className={`block ${faded}`}>{line1}</span>
          <span className={`block ${solid}`}>{line2}</span>
        </h2>
      </Reveal>
    </div>
  );
}

function HeaderInner() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = [
    { href: "#services", label: "Services" },
    { href: "#story", label: "About" },
    { href: "#process", label: "Process" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-black/70 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="group flex items-baseline gap-2">
          <span className="font-hero text-2xl text-white md:text-3xl">EVRIN</span>
          <span className="hidden text-[9px] font-medium uppercase tracking-[0.35em] text-white/50 md:inline">
            Engineering
          </span>
        </a>
        <nav className="hidden items-center gap-10 md:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="group relative text-sm font-medium uppercase tracking-widest text-white/80 transition hover:text-white"
            >
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-white transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>
        <a
          href="#quote"
          className="group hidden items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-white hover:text-black md:inline-flex"
        >
          Get Quote
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-black text-white"
    >
      {/* Subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      {/* Ghost word */}
      <div
        aria-hidden
        className="font-hero animate-ghost-drift pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[22vw] leading-none text-white/[0.04]"
      >
        Build.
      </div>

      {/* Vertical side nav */}
      <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 lg:block">
        <div className="flex flex-col items-center gap-6 text-[10px] font-medium uppercase tracking-[0.4em] text-white/40 [writing-mode:vertical-rl]">
          <span>USA</span>
          <span className="h-12 w-px bg-white/20" />
          <span>Canada</span>
          <span className="h-12 w-px bg-white/20" />
          <span>Australia</span>
        </div>
      </div>

      {/* Year marker */}
      <div className="absolute left-6 top-28 hidden text-[10px] font-medium uppercase tracking-[0.4em] text-white/40 md:block">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-white/30" />
          Plano, Texas · Est. 2024
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        <div className="mb-6 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.4em] text-white/60 animate-hero-word">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
          </span>
          Pre-Construction Engineering
        </div>

        <h1 className="font-hero text-[clamp(3.5rem,12vw,12rem)] uppercase">
          <span className="block overflow-hidden">
            <span className="animate-hero-word inline-block" style={{ animationDelay: "0.05s" }}>
              We are
            </span>
          </span>
          <span className="block overflow-hidden">
            <span
              className="animate-hero-word inline-block bg-gradient-to-b from-white via-white to-white/30 bg-clip-text text-transparent"
              style={{ animationDelay: "0.2s" }}
            >
              EVRIN
            </span>
          </span>
          <span className="block overflow-hidden">
            <span
              className="animate-hero-word inline-flex items-center gap-6"
              style={{ animationDelay: "0.35s" }}
            >
              <span className="hidden h-[3px] w-32 bg-white md:inline-block" />
              <span className="text-white/60">Engineering.</span>
            </span>
          </span>
        </h1>

        <div
          className="mt-12 grid max-w-3xl gap-10 animate-hero-word md:grid-cols-[1fr_auto] md:items-end"
          style={{ animationDelay: "0.55s" }}
        >
          <p className="text-lg font-light leading-relaxed text-white/70 md:text-xl">
            A pre-construction engineering studio that <span className="text-white">solves problems before the first shovel hits the ground.</span>
            <br />
            Trusted by contractors, architects &amp; developers across the USA, Canada &amp; Australia.
          </p>
        </div>
      </div>

      {/* Scroll Down */}
      <a
        href="#intro"
        className="group absolute bottom-10 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/30 bg-white/[0.03] px-6 py-3 text-[10px] font-medium uppercase tracking-[0.4em] text-white/80 backdrop-blur transition hover:bg-white hover:text-black"
      >
        <span>Scroll Down</span>
        <span className="grid h-5 w-5 place-items-center rounded-full border border-current">
          <ChevronDown className="h-2.5 w-2.5" />
        </span>
      </a>
    </section>
  );
}

function Stars() {
  const stars = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    size: Math.random() * 2 + 1,
    delay: Math.random() * 3,
    duration: 2 + Math.random() * 3,
  }));
  return (
    <div className="pointer-events-none absolute inset-0">
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

function CornerTicks() {
  const cls = "absolute h-6 w-6 border-white/40";
  return (
    <>
      <span className={`${cls} left-6 top-24 border-l border-t`} />
      <span className={`${cls} right-6 top-24 border-r border-t`} />
      <span className={`${cls} bottom-6 left-6 border-b border-l`} />
      <span className={`${cls} bottom-6 right-6 border-b border-r`} />
    </>
  );
}

/* ---------- Intro (white) ---------- */
function Intro() {
  return (
    <section id="intro" className="relative overflow-hidden bg-white py-32 text-black">
      <div className="mx-auto max-w-5xl px-6">
        <SectionTitle
          num="01"
          eyebrow="The Evrin Difference"
          line1="Your project deserves"
          line2="better than guesswork."
        />
        <Reveal delay={250}>
          <div className="mt-12 grid gap-10 text-lg leading-relaxed text-black/70 md:grid-cols-2">
            <p>
              The most expensive mistakes in construction aren't made with concrete —
              they're made with assumptions.
            </p>
            <p>
              At <span className="font-semibold text-black">Evrin Engineering</span>, we
              eliminate costly surprises before the first shovel hits the ground. From
              estimating and BIM coordination to shop drawings and construction
              documentation, we give contractors, architects, and developers the
              confidence to build smarter, faster, and with fewer headaches.
            </p>
          </div>
        </Reveal>
        <Reveal delay={400}>
          <div className="mt-14 flex flex-wrap gap-4">
            <a
              href="#quote"
              className="group inline-flex items-center gap-3 rounded-full bg-black px-8 py-4 text-sm font-medium uppercase tracking-widest text-white transition hover:bg-black/80"
            >
              Request an Estimate
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="group inline-flex items-center gap-3 rounded-full border border-black/20 px-8 py-4 text-sm font-medium uppercase tracking-widest text-black transition hover:border-black"
            >
              Explore Services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- What We Deliver (black + flip cards) ---------- */
function WhatWeDeliver() {
  const cards = [
    {
      icon: Calculator,
      title: "Accurate Estimation",
      front: "Win more bids with precision.",
      back: "Detailed quantity takeoffs and market-driven cost estimates. Every number reviewed — because one missing item becomes thousands later.",
    },
    {
      icon: Clock,
      title: "Faster Turnaround",
      front: "Deadlines don't wait. Neither do we.",
      back: "Our streamlined workflow delivers high-quality engineering packages without sacrificing precision or accuracy.",
    },
    {
      icon: Compass,
      title: "Engineering Excellence",
      front: "From shop drawings to BIM.",
      back: "Every detail created with constructability, compliance, and real-world execution in mind. Engineered for the field, not just the file.",
    },
    {
      icon: Users,
      title: "A Team That Feels Like Yours",
      front: "Your engineering department on demand.",
      back: "No overhead. No training. No delays. Just an extension of your team — ready when you need extra capacity.",
    },
  ];
  return (
    <section className="relative overflow-hidden bg-black py-32 text-white">
      <BackgroundGrid />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-20 max-w-4xl">
          <SectionTitle
            num="02"
            eyebrow="What We Deliver"
            line1="Engineering that"
            line2="pays for itself."
            dark
          />
          <Reveal delay={240}>
            <p className="mt-8 text-lg text-white/60">
              Most construction problems don't begin on the job site. They begin with
              inaccurate estimates, incomplete drawings, and overlooked details. Our
              job is simple — <span className="text-white">find every problem while it's still cheap to fix.</span>
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 100}>
              <FlipCard card={c} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FlipCard({
  card,
  index,
}: {
  card: { icon: any; title: string; front: string; back: string };
  index: number;
}) {
  const Icon = card.icon;
  return (
    <div className="flip-card relative h-80 w-full">
      <div className="flip-card-inner relative h-full w-full">
        {/* Front */}
        <div className="flip-face absolute inset-0 flex flex-col justify-between rounded-2xl border border-white/15 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 backdrop-blur">
          <div className="flex items-start justify-between">
            <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/15 bg-white/5">
              <Icon className="h-5 w-5" />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/30">
              0{index + 1}
            </span>
          </div>
          <div>
            <h3 className="text-xl font-semibold leading-tight">{card.title}</h3>
            <p className="mt-3 text-sm text-white/50">{card.front}</p>
          </div>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/40">
            <span className="h-px w-6 bg-white/30" />
            Hover to read more
          </div>
        </div>
        {/* Back */}
        <div className="flip-face-back absolute inset-0 flex flex-col justify-between rounded-2xl border border-white/30 bg-white p-8 text-black">
          <Icon className="h-6 w-6" />
          <p className="text-base leading-relaxed">{card.back}</p>
          <div className="text-[10px] font-mono uppercase tracking-widest text-black/40">
            {card.title}
          </div>
        </div>
      </div>
    </div>
  );
}

function BackgroundGrid() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-20"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
      }}
    />
  );
}

/* ---------- Our Story (white) ---------- */
function OurStory() {
  return (
    <section id="story" className="bg-white py-32 text-black">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <div>
          <SectionTitle
            num="03"
            eyebrow="Our Story"
            line1="From Plano,"
            line2="to the world."
          />
          <Reveal delay={240}>
            <p className="mt-10 text-2xl font-light italic leading-relaxed text-black/70">
              "What if we solved the problems before construction even started?"
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-10 flex items-center gap-4">
              <img src={logoDark.url} alt="Evrin" className="h-12 w-auto" />
              <div className="text-xs uppercase tracking-widest text-black/50">
                HQ — Plano, Texas
              </div>
            </div>
          </Reveal>
        </div>

        <div className="space-y-8 text-lg leading-relaxed text-black/70">
          <Reveal delay={150}>
            <p>
              That question became the foundation of{" "}
              <span className="font-semibold text-black">Evrin Engineering</span>.
              Founded to simplify pre-construction engineering, we believed contractors
              deserved more than rushed drawings, inaccurate estimates, and endless RFIs.
            </p>
          </Reveal>
          <Reveal delay={250}>
            <p>
              From our headquarters in Plano, Texas, we started by supporting local
              construction professionals with dependable drafting and estimating
              services. Word spread quickly.
            </p>
          </Reveal>
          <Reveal delay={350}>
            <p>
              Today, we proudly partner with contractors, architects, engineers,
              developers, fabricators, and builders across the{" "}
              <span className="font-semibold text-black">United States, Canada, and Australia</span>.
            </p>
          </Reveal>

          <Reveal delay={450}>
            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-black/10 pt-10">
              {[
                { k: "500+", l: "Projects" },
                { k: "3", l: "Countries" },
                { k: "100%", l: "Commitment" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-4xl font-bold tracking-tight md:text-5xl">{s.k}</div>
                  <div className="mt-2 text-[10px] uppercase tracking-[0.3em] text-black/50">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Services (black) ---------- */
function Services() {
  const items = [
    {
      icon: Calculator,
      title: "Construction Estimation & Quantity Takeoffs",
      front: "Win more bids with confidence.",
      back: "Highly accurate material takeoffs and cost estimates that help you submit competitive bids while protecting project profitability.",
    },
    {
      icon: PenTool,
      title: "Shop Drawings",
      front: "Fabrication-ready precision.",
      back: "Detailed shop drawings with the precision manufacturers and installers need for smooth project execution in the field.",
    },
    {
      icon: Layers3,
      title: "BIM Coordination & Clash Detection",
      front: "Catch clashes before concrete.",
      back: "Coordinated BIM models that identify conflicts before construction begins — reducing delays, RFIs, and change orders.",
    },
    {
      icon: HardHat,
      title: "Drafting Services",
      front: "Clean, coordinated CAD drafting.",
      back: "Architectural, structural, mechanical, steel detailing, and full construction documentation — drawn to your standards.",
    },
    {
      icon: Cuboid,
      title: "2D & 3D Visualization",
      front: "See it before you build it.",
      back: "Realistic renderings and detailed 3D models that transform concepts into visuals every stakeholder instantly understands.",
    },
    {
      icon: FileCheck2,
      title: "Permit & Construction Documentation",
      front: "Approvals, accelerated.",
      back: "Permit-ready documentation prepared to local requirements — helping reviews happen faster and projects break ground sooner.",
    },
  ];
  return (
    <section id="services" className="relative overflow-hidden bg-black py-32 text-white">
      <BackgroundGrid />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-20 flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <SectionTitle
              num="04"
              eyebrow="Our Services"
              line1="Complete pre-construction"
              line2="engineering."
              dark
            />
          </div>
          <Reveal delay={200}>
            <p className="max-w-sm text-white/60">
              Everything you need before construction begins — under one trusted roof.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 90}>
              <FlipCard
                card={{ icon: it.icon, title: it.title, front: it.front, back: it.back }}
                index={i}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Why Evrin (white) ---------- */
function WhyEvrin() {
  const items = [
    {
      k: "Precision",
      d: "Every dimension. Every annotation. Every calculation. Reviewed carefully — because accuracy isn't optional.",
    },
    {
      k: "Experience",
      d: "Residential. Commercial. Industrial. Multi-sector expertise for projects with unique challenges.",
    },
    {
      k: "Modern Technology",
      d: "Latest BIM, CAD, and estimation tooling to improve collaboration, reduce errors, and streamline delivery.",
    },
    {
      k: "Reliability",
      d: "Communication matters as much as engineering. You'll always know where your project stands.",
    },
  ];
  return (
    <section className="bg-white py-32 text-black">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-20 max-w-4xl">
          <SectionTitle
            num="05"
            eyebrow="Why Evrin"
            line1="We sweat the details"
            line2="so you don't have to."
          />
        </div>
        <div className="grid gap-px overflow-hidden rounded-2xl bg-black/10 md:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={it.k} delay={i * 80}>
              <div className="group relative h-full bg-white p-10 transition-colors hover:bg-black hover:text-white">
                <div className="text-6xl font-bold tracking-tight opacity-10 transition group-hover:opacity-20">
                  0{i + 1}
                </div>
                <h3 className="mt-6 text-2xl font-semibold">{it.k}</h3>
                <p className="mt-4 text-sm leading-relaxed opacity-70">{it.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Process (black) ---------- */
function Process() {
  const steps = [
    {
      n: "01",
      t: "Tell Us About Your Project",
      d: "Send your plans, drawings, specifications, or project requirements. We review everything carefully before recommending a solution.",
    },
    {
      n: "02",
      t: "Receive Your Proposal",
      d: "A clear proposal outlining scope, timeline, deliverables, and pricing. No hidden costs. No confusing fine print.",
    },
    {
      n: "03",
      t: "We Get to Work",
      d: "Our estimators, BIM specialists, and drafting professionals begin using industry-leading software and proven workflows.",
    },
    {
      n: "04",
      t: "Delivery & Ongoing Support",
      d: "Receive your completed project on time. Need revisions, clarification, or post-delivery support? We're still here.",
    },
  ];
  return (
    <section id="process" className="relative overflow-hidden bg-black py-32 text-white">
      <BackgroundGrid />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-20 max-w-4xl">
          <SectionTitle
            num="06"
            eyebrow="Our Process"
            line1="Simple. Transparent."
            line2="Efficient."
            dark
          />
        </div>

        <div className="relative space-y-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <div className="group grid grid-cols-[auto_1fr_auto] items-center gap-6 border-t border-white/10 py-10 transition hover:border-white/40 md:gap-12">
                <div className="font-mono text-sm text-white/40">{s.n}</div>
                <div className="min-w-0">
                  <h3 className="text-2xl font-semibold transition group-hover:translate-x-2 md:text-4xl">
                    {s.t}
                  </h3>
                  <p className="mt-3 max-w-2xl text-white/60">{s.d}</p>
                </div>
                <ArrowRight className="hidden h-8 w-8 -translate-x-4 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:block" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials (white) ---------- */
function Testimonials() {
  const t = [
    {
      q: "Evrin Engineering has become our go-to estimating partner. Their accuracy has significantly improved our bid success while saving our team countless hours.",
      n: "Michael Anderson",
      r: "General Contractor",
    },
    {
      q: "Their BIM coordination prevented several major clashes before construction began. Excellent communication and even better engineering.",
      n: "Sarah Mitchell",
      r: "Senior Architect",
    },
    {
      q: "Professional, responsive, and incredibly detailed. Every deliverable exceeded expectations.",
      n: "Daniel Roberts",
      r: "Project Manager",
    },
    {
      q: "We've worked with several engineering firms over the years. Evrin consistently delivers the highest quality documentation with impressive turnaround times.",
      n: "Jason Walker",
      r: "Construction Director",
    },
  ];
  return (
    <section className="bg-white py-32 text-black">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-20 max-w-4xl">
          <SectionTitle
            num="07"
            eyebrow="Client Testimonials"
            line1="Trusted by people"
            line2="who build."
          />
        </div>
      </div>
      <div className="marquee-mask mt-8 overflow-hidden">
        <div className="flex w-max animate-marquee items-stretch gap-6 px-6">
          {[...t, ...t].map((it, i) => (
            <figure
              key={i}
              className="flex w-[340px] shrink-0 flex-col justify-between rounded-2xl border border-black/10 bg-white p-6 transition hover:border-black hover:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.5)]"
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-3.5 w-3.5 fill-black text-black" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-black/80">
                "{it.q}"
              </blockquote>
              <figcaption className="mt-5 border-t border-black/10 pt-4">
                <div className="text-sm font-semibold">{it.n}</div>
                <div className="mt-0.5 text-[10px] uppercase tracking-[0.25em] text-black/50">
                  {it.r}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ (white) ---------- */
function FAQ() {
  const faqs = [
    {
      q: "What services does Evrin Engineering provide?",
      a: "We provide comprehensive pre-construction engineering services, including quantity takeoffs, cost estimation, shop drawings, BIM modeling, drafting, 2D & 3D visualization, permit documentation, and engineering support for residential, commercial, and industrial projects.",
    },
    {
      q: "Who do you work with?",
      a: "We work with general contractors, subcontractors, architects, engineers, developers, fabricators, and construction managers across the United States, Canada, and Australia.",
    },
    {
      q: "How accurate are your estimates?",
      a: "Every estimate is prepared using industry-standard methods and carefully reviewed before delivery. Our goal is to help you submit competitive bids while minimizing costly surprises during construction.",
    },
    {
      q: "What software do you use?",
      a: "Our team works with leading industry software, including AutoCAD, Revit, Navisworks, Bluebeam, SketchUp, Primavera P6, Lumion, and other professional engineering tools to ensure accurate and coordinated deliverables.",
    },
    {
      q: "What types of projects do you handle?",
      a: "We support residential, commercial, industrial, institutional, healthcare, hospitality, retail, and mixed-use developments of all sizes.",
    },
    {
      q: "How quickly can you deliver a project?",
      a: "Turnaround time depends on the project scope and complexity. Smaller estimating or drafting projects can often be delivered within a few business days, while larger engineering packages are scheduled based on project requirements. We always provide a clear timeline before work begins.",
    },
    {
      q: "Can you help us meet tight bid deadlines?",
      a: "Absolutely. We understand how competitive construction bidding can be. Our team is equipped to handle urgent requests while maintaining the quality and accuracy your project deserves.",
    },
    {
      q: "Do you provide revisions after delivery?",
      a: "Yes. We stand behind our work and provide reasonable revisions if project requirements change or additional adjustments are needed after delivery.",
    },
    {
      q: "Do you only work with companies in Texas?",
      a: "Not at all. While we're based in Plano, Texas, we proudly serve clients throughout the United States, Canada, and Australia through our fully remote engineering workflow.",
    },
    {
      q: "Why should we choose Evrin Engineering?",
      a: "Because we believe construction should begin with confidence — not guesswork. We combine engineering expertise, modern technology, responsive communication, and dependable turnaround times to become an extension of your team. We catch problems while they're still lines on a drawing... because fixing them after concrete is poured is a lot less fun.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-black py-32 text-white relative overflow-hidden">
      <BackgroundGrid />
      <div className="relative mx-auto max-w-5xl px-6">
        <div className="mb-20 max-w-4xl">
          <SectionTitle
            num="08"
            eyebrow="Frequently Asked Questions"
            line1="Everything you"
            line2="wanted to ask."
            dark
          />
        </div>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} delay={Math.min(i * 50, 300)}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex w-full items-start justify-between gap-8 py-7 text-left transition hover:text-white"
                  aria-expanded={isOpen}
                >
                  <div className="flex flex-1 items-start gap-6">
                    <span className="font-mono text-xs text-white/40 pt-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-lg font-semibold leading-snug md:text-xl">
                      {f.q}
                    </h3>
                  </div>
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/30 transition-all duration-500 ${
                      isOpen ? "rotate-45 bg-white text-black" : "text-white"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <div
                  className={`grid overflow-hidden transition-all duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr] pb-8" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0">
                    <p className="max-w-3xl pl-12 text-base leading-relaxed text-white/60">
                      {f.a}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Partners (black, marquee) ---------- */
function Partners() {
  const logos = [
    { src: northstar.url, alt: "North Star" },
    { src: portauthority.url, alt: "Port Authority NY NJ" },
    { src: avid.url, alt: "Avid Hotel" },
    { src: walmart.url, alt: "Walmart" },
    { src: cgm.url, alt: "CGM" },
    { src: sanford.url, alt: "Sanford Federal" },
    { src: usbank.url, alt: "US Bank" },
  ];
  const loop = [...logos, ...logos];
  return (
    <section className="relative overflow-hidden bg-white py-32 text-black">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <Reveal>
          <div className="mb-10 flex items-center justify-center gap-4 text-[11px] font-medium uppercase tracking-[0.45em] text-black/50">
            <span className="font-mono">08</span>
            <span className="h-px w-14 bg-black/40 animate-line-grow" />
            <span>Our Proud Partners</span>
          </div>
        </Reveal>
        <Reveal delay={140}>
          <h2 className="mx-auto max-w-5xl font-hero text-[clamp(2.2rem,6.4vw,5.6rem)] uppercase leading-[0.95]">
            Trusted by contractors, developers
            <br className="hidden md:block" />{" "}
            &amp; construction professionals
            <br className="hidden md:block" />{" "}
            across the{" "}
            <span className="text-brand-red">United States</span>
          </h2>
        </Reveal>
        <Reveal delay={280}>
          <p className="mx-auto mt-10 max-w-2xl text-base leading-relaxed text-black/60">
            We proudly support construction firms, general contractors,
            subcontractors, architects, engineers, and developers through
            accurate estimating and pre-construction services.
          </p>
        </Reveal>
      </div>

      <div className="marquee-mask mt-24 overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-20 px-6">
          {loop.map((l, i) => (
            <div
              key={i}
              className="flex h-20 w-40 shrink-0 items-center justify-center grayscale opacity-70 transition hover:opacity-100 hover:grayscale-0"
            >
              <img
                src={l.src}
                alt={l.alt}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Quote Section (full black, reference layout) ---------- */
function QuoteSection() {
  return (
    <section
      id="quote"
      className="relative isolate overflow-hidden bg-black py-32 text-white md:py-44"
    >
      {/* Grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)",
          backgroundSize: "70px 70px",
          maskImage:
            "radial-gradient(ellipse at center, black 35%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 35%, transparent 85%)",
        }}
      />
      <div className="absolute -left-32 top-1/3 h-96 w-96 animate-float-slow rounded-full bg-white/[0.04] blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 animate-float-slow-2 rounded-full bg-white/[0.04] blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <p className="mb-10 text-[11px] font-medium uppercase tracking-[0.5em] text-white/70">
            Start Your Project
          </p>
        </Reveal>

        <Reveal delay={120}>
          <h2 className="font-hero text-[clamp(2.5rem,9vw,8rem)] uppercase leading-[0.95]">
            <span className="block">Send Us Your Drawings.</span>
            <span className="mt-2 block italic">
              We'll Send Back Certainty.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={280}>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:info@evrinengg.com"
              className="group inline-flex items-center gap-3 bg-white px-8 py-5 text-xs font-semibold uppercase tracking-[0.3em] text-black transition hover:bg-white/90"
            >
              <Mail className="h-4 w-4" />
              info@evrinengg.com
            </a>
            <a
              href="tel:+17372311654"
              className="group inline-flex items-center gap-3 border border-white/60 px-8 py-5 text-xs font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-white hover:text-black"
            >
              <Phone className="h-4 w-4" />
              +1 ‪(214) 814-2673‬
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Contact (black) ---------- */
function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-black py-32 text-white">
      <BackgroundGrid />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
        <div>
          <SectionTitle
            num="09"
            eyebrow="Contact Us"
            line1="Let's talk about"
            line2="your next build."
            dark
          />
          <Reveal delay={240}>
            <img src={logoWhite.url} alt="Evrin" className="mt-10 h-16 w-auto" />
          </Reveal>
        </div>

        <div className="space-y-px overflow-hidden rounded-2xl border border-white/10">
          {[
            { Icon: MapPin, label: "Address", value: "558 Wilson Avenue, Plano, Texas 75074" },
            { Icon: Phone, label: "Phone", value: "‪(214) 814-2673‬", href: "tel:+17372311654" },
            { Icon: Mail, label: "Email", value: "info@evrinengg.com", href: "mailto:info@evrinengg.com" },
            { Icon: Clock, label: "Hours", value: "Mon – Fri · 8:00 AM – 6:00 PM" },
          ].map(({ Icon, label, value, href }, i) => (
            <Reveal key={label} delay={i * 80}>
              <a
                href={href || "#"}
                className="group flex items-center gap-6 border-b border-white/10 bg-white/[0.02] p-6 transition hover:bg-white hover:text-black last:border-b-0"
              >
                <Icon className="h-6 w-6 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-[0.3em] opacity-60">
                    {label}
                  </div>
                  <div className="mt-1 truncate text-lg font-medium">{value}</div>
                </div>
                <ArrowUpRight className="ml-auto h-5 w-5 -translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <img src={logoWhite.url} alt="Evrin Engineering" className="h-14 w-auto" />
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/60">
            Building confidence before construction begins. Pre-construction
            engineering trusted by contractors, architects, developers, and
            construction professionals throughout the USA, Canada and Australia.
          </p>
          <p className="mt-6 max-w-md text-xs italic leading-relaxed text-white/40">
            Engineering isn't just about drawings. It's about making sure the
            building behaves exactly the way it was supposed to.
          </p>
        </div>
        <div>
          <div className="mb-4 text-[10px] uppercase tracking-[0.3em] text-white/40">
            Explore
          </div>
          <ul className="space-y-3 text-sm">
            {["Services", "About", "Process", "Contact"].map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  className="text-white/70 transition hover:text-white"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-4 text-[10px] uppercase tracking-[0.3em] text-white/40">
            Reach Us
          </div>
          <ul className="space-y-3 text-sm text-white/70">
            <li>558 Wilson Ave, Plano, TX</li>
            <li>
              <a href="tel:+17372311654" className="hover:text-white">
                ‪(214) 814-2673‬
              </a>
            </li>
            <li>
              <a href="mailto:info@evrinengg.com" className="hover:text-white">
                info@evrinengg.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-7xl flex-col items-start justify-between gap-4 border-t border-white/10 px-6 pt-8 text-[10px] uppercase tracking-[0.3em] text-white/40 md:flex-row md:items-center">
        <div>© 2024 Evrin Engineering. All Rights Reserved.</div>
        <div>USA · Canada · Australia</div>
      </div>
    </footer>
  );
}
