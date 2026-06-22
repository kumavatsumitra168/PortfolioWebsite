import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Download,
  Code2,
  Sparkles,
  Trophy,
  Users,
  ExternalLink,
  Award,
} from "lucide-react";
import profAsset from "@/assets/profphoto.jpg.asset.json";
import { Nav } from "@/components/portfolio/Nav";
import { Reveal } from "@/components/portfolio/Reveal";
import { Counter } from "@/components/portfolio/Counter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sumitra — Software Engineer & Web Developer" },
      { name: "description", content: "Final-year IT student building software that solves real-world problems. Open to internships and placements." },
      { property: "og:title", content: "Sumitra — Software Engineer & Web Developer" },
      { property: "og:description", content: "Final-year IT student building software that solves real-world problems." },
    ],
  }),
  component: Portfolio,
});

const skills = [
  {
    label: "Languages",
    items: ["C++", "Python", "Java", "JavaScript", "SQL"],
  },
  {
    label: "Web Development",
    items: ["HTML", "CSS", "React", "Modern Frontend"],
  },
  {
    label: "Core Computer Science",
    items: ["Data Structures", "Algorithms", "OOP", "Problem Solving"],
  },
  {
    label: "AI & Emerging Tech",
    items: ["Generative AI", "AI Applications", "Data Science"],
  },
];

const projects = [
  {
    name: "Zentra",
    tag: "AI Study Companion",
    description:
      "AI-powered study companion designed to support neurodivergent and typical learners by personalising learning experiences in real time.",
    highlights: ["Personalized learning", "Adaptive content delivery", "Accessibility-focused", "AI recommendations"],
    tech: ["React", "Python", "Generative AI", "TailwindCSS"],
    featured: true,
  },
  {
    name: "Lost & Found Portal",
    tag: "Community Utility",
    description:
      "A platform that helps users report and recover lost items efficiently with image uploads and intelligent matching.",
    highlights: ["Lost item reporting", "Image uploads", "Item matching", "Notifications"],
    tech: ["React", "Node.js", "SQL"],
  },
  {
    name: "Smart Travel Planner",
    tag: "Optimisation",
    description:
      "An intelligent travel planning system that generates optimised travel experiences with route, budget and accommodation suggestions.",
    highlights: ["Route optimization", "Budget estimation", "Accommodation", "Scheduling"],
    tech: ["Python", "JavaScript", "APIs"],
  },
  {
    name: "Personal Portfolio",
    tag: "Web",
    description:
      "Modern portfolio website showcasing projects, achievements, technical skills and professional journey.",
    highlights: ["Responsive", "Modern UI/UX", "Performance optimized"],
    tech: ["React", "TypeScript", "TailwindCSS", "Framer Motion"],
  },
];

const certifications = [
  "Introduction to Cybersecurity",
  "Introduction to Generative AI",
  "Introduction to Data Science",
  "Python Essentials 1",
  "Python Essentials 2",
  "Introduction to Modern AI",
];

const leadership = [
  {
    role: "Event Management — Member",
    detail: "Contributed to organising hackathon events and coordinated participant activities end-to-end.",
  },
  {
    role: "Coordinator — Chemistry Department",
    detail: "Managed event execution and logistics across multiple departmental initiatives.",
  },
  {
    role: "Active Participant",
    detail: "Engaged in hackathons, techno-cultural events, and continuous learning in emerging technologies.",
  },
];

function Portfolio() {
  const year = new Date().getFullYear();
  return (
    <div id="top" className="bg-background text-foreground">
      <Nav />

      {/* HERO */}
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-32">
        {/* floating background */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
        </div>

        <div className="container-page">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-1.5 text-xs">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                  </span>
                  <span className="font-mono text-muted-foreground">
                    Available for internships &amp; placements 2026
                  </span>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="headline text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[5rem]">
                  Building software<br />
                  that solves<br />
                  <span className="text-primary">real-world problems.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  Future Software Engineer passionate about building impactful products, problem
                  solving, and developing scalable solutions through software engineering and web
                  technologies.
                </p>
              </Reveal>
              <Reveal delay={0.25}>
                <div className="mt-10 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
                  >
                    View Projects
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-hairline bg-surface px-6 text-sm font-medium transition-colors hover:bg-surface-muted"
                  >
                    <Download className="h-4 w-4" />
                    Download Resume
                  </a>
                </div>
              </Reveal>
              <Reveal delay={0.35}>
                <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-hairline pt-8">
                  <div>
                    <dt className="text-xs text-muted-foreground">CGPA</dt>
                    <dd className="mt-1 font-display text-2xl font-semibold tracking-tight">9.08</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">LeetCode</dt>
                    <dd className="mt-1 font-display text-2xl font-semibold tracking-tight">150+</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Hackathons</dt>
                    <dd className="mt-1 font-display text-2xl font-semibold tracking-tight">3+</dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.2}>
                <div className="relative mx-auto max-w-sm">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-hairline bg-surface-muted"
                  >
                    <img
                      src={profAsset.url}
                      alt="Sumitra — Software Engineer"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/40 to-transparent" />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="absolute -left-6 bottom-10 hidden rounded-xl border border-hairline bg-background/95 p-3 shadow-lg backdrop-blur sm:block"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Code2 className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground">Currently</div>
                        <div className="text-sm font-medium">Final-year IT</div>
                      </div>
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="absolute -right-4 top-10 hidden rounded-xl border border-hairline bg-background/95 p-3 shadow-lg backdrop-blur sm:block"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Sparkles className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground">Focus</div>
                        <div className="text-sm font-medium">SWE · Web · AI</div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <Section id="about" eyebrow="01 — About" title="A builder who cares about craft.">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="text-xl leading-relaxed text-foreground/90">
              I'm a final-year Information Technology student focused on shipping software that
              actually helps people. My work sits at the intersection of strong fundamentals —
              data structures, algorithms, systems thinking — and modern web and AI tooling.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              I enjoy decomposing ambiguous problems, designing clean architectures, and iterating
              quickly. Whether it's an accessibility-first learning companion or a community
              utility, I care about the details that make a product feel trustworthy and fast.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              {[
                { k: "Focus", v: "Software Engineering" },
                { k: "Strength", v: "DSA & Problem Solving" },
                { k: "Stack", v: "Web + AI" },
                { k: "Mindset", v: "Always Learning" },
              ].map((c) => (
                <div key={c.k} className="rounded-xl border border-hairline bg-surface p-5">
                  <div className="eyebrow">{c.k}</div>
                  <div className="mt-2 font-display text-base font-medium">{c.v}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" eyebrow="02 — Skills" title="Tools I reach for.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((cat, i) => (
            <Reveal key={cat.label} delay={i * 0.05}>
              <div className="group h-full rounded-2xl border border-hairline bg-surface p-6 transition-colors hover:bg-surface-muted">
                <div className="eyebrow">{cat.label}</div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.items.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-hairline bg-background px-3 py-1 font-mono text-xs text-foreground/80"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" eyebrow="03 — Projects" title="Selected work.">
        <div className="space-y-6">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.04}>
              <article className="group relative grid grid-cols-1 gap-6 rounded-2xl border border-hairline bg-surface p-6 transition-all hover:border-foreground/30 md:grid-cols-12 md:gap-10 md:p-8">
                <div className="md:col-span-4">
                  <div className="eyebrow">{p.tag}</div>
                  <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight">
                    {p.name}
                  </h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className="rounded-md bg-background px-2 py-1 font-mono text-[11px] text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center gap-3">
                    <a
                      href="#"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary"
                    >
                      <Github className="h-4 w-4" /> Code
                    </a>
                    <a
                      href="#"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary"
                    >
                      <ExternalLink className="h-4 w-4" /> Live
                    </a>
                  </div>
                </div>
                <div className="md:col-span-8">
                  <p className="text-lg leading-relaxed text-foreground/85">{p.description}</p>
                  <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-1.5 inline-block h-1 w-1 rounded-full bg-primary" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <ArrowUpRight className="absolute right-6 top-6 h-5 w-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CERTIFICATIONS */}
      <Section id="certifications" eyebrow="04 — Certifications" title="Continuously learning.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <Reveal key={c} delay={i * 0.04}>
              <div className="flex items-start gap-4 rounded-xl border border-hairline bg-surface p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-medium leading-snug">{c}</div>
                  <div className="mt-1 font-mono text-xs text-muted-foreground">Cisco</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ACHIEVEMENTS */}
      <Section id="achievements" eyebrow="05 — Achievements" title="The numbers behind the work.">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {[
            { v: <Counter to={150} suffix="+" />, label: "LeetCode Problems Solved", icon: Code2 },
            { v: <Counter to={9.08} decimals={2} />, label: "Current CGPA", icon: Sparkles },
            { v: "Runner-Up", label: "National-Level Hackathon", icon: Trophy },
            { v: <Counter to={3} suffix="+" />, label: "Hackathons Participated", icon: Users },
          ].map((m, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div className="h-full bg-background p-8">
                <m.icon className="h-5 w-5 text-primary" />
                <div className="mt-8 font-display text-4xl font-semibold tracking-tight md:text-5xl">
                  {m.v}
                </div>
                <div className="mt-2 text-sm text-muted-foreground">{m.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* LEADERSHIP */}
      <Section id="leadership" eyebrow="06 — Leadership & Activities" title="Beyond the code.">
        <div className="grid gap-5 md:grid-cols-3">
          {leadership.map((l, i) => (
            <Reveal key={l.role} delay={i * 0.05}>
              <div className="h-full rounded-2xl border border-hairline bg-surface p-6">
                <div className="font-display text-lg font-semibold tracking-tight">{l.role}</div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{l.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <section id="contact" className="border-t border-hairline bg-surface-muted py-24 md:py-32">
        <div className="container-page">
          <Reveal>
            <div className="eyebrow">07 — Contact</div>
            <h2 className="headline mt-4 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
              Let's build something <span className="text-primary">meaningful.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Open to internships, placements, collaborations, and opportunities to contribute to
              impactful technology projects.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              { icon: Mail, label: "Email", value: "sumitra@example.com", href: "mailto:sumitra@example.com" },
              { icon: Linkedin, label: "LinkedIn", value: "/in/sumitra", href: "#" },
              { icon: Code2, label: "LeetCode", value: "/u/sumitra", href: "#" },
            ].map((c, i) => (
              <Reveal key={c.label} delay={i * 0.05}>
                <a
                  href={c.href}
                  className="group flex h-full items-center justify-between rounded-2xl border border-hairline bg-background p-6 transition-all hover:border-foreground/30 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="eyebrow">{c.label}</div>
                    <div className="mt-2 font-display text-lg font-medium">{c.value}</div>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <c.icon className="h-4 w-4" />
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-10">
              <a
                href="#"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-hairline">
        <div className="container-page flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
          <div>
            <div className="font-display text-base font-semibold tracking-tight">
              Sumitra<span className="text-primary">.</span>
            </div>
            <div className="mt-1 text-sm text-muted-foreground">
              Building software that solves real-world problems.
            </div>
          </div>
          <div className="flex items-center gap-5 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground" aria-label="LinkedIn"><Linkedin className="h-4 w-4" /></a>
            <a href="#" className="hover:text-foreground" aria-label="LeetCode"><Code2 className="h-4 w-4" /></a>
            <a href="mailto:sumitra@example.com" className="hover:text-foreground" aria-label="Email"><Mail className="h-4 w-4" /></a>
            <span className="font-mono text-xs">© {year}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-t border-hairline py-24 md:py-32">
      <div className="container-page">
        <Reveal>
          <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <div className="eyebrow">{eyebrow}</div>
            </div>
            <div className="md:col-span-8">
              <h2 className="headline text-3xl sm:text-4xl lg:text-5xl">{title}</h2>
            </div>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
