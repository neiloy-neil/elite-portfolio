"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  Mail,
  MoonStar,
  Sparkles,
  SunMedium,
  Globe,
} from "lucide-react";

type ProjectPreview = {
  metric: string;
  panelLabel: string;
  codeLabel: string;
  codeLines: string[];
  stats: string[];
};

const stack = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "SEO",
  "Firebase",
  "Node.js",
  "TypeScript",
  "Framer Motion",
];

const services = [
  {
    icon: Code2,
    title: "UI/UX Development",
    description:
      "Turning Figma designs into pixel-perfect, responsive code with thoughtful interactions.",
  },
  {
    icon: Sparkles,
    title: "Landing Page Optimization",
    description:
      "High-converting pages built for speed, SEO, and message clarity that supports growth.",
  },
  {
    icon: BriefcaseBusiness,
    title: "SaaS & MVP Building",
    description:
      "Scalable frontend architecture for startups shipping products quickly without compromising quality.",
  },
];

const projects = [
  {
    title: "GrowthStack Analytics",
    description:
      "A product-led SaaS dashboard focused on conversion funnels, retention insights, and executive reporting.",
    tags: ["Next.js", "Tailwind", "Firebase"],
    tone: "from-indigo-500/30 via-sky-400/20 to-transparent",
    preview: {
      metric: "Pipeline velocity",
      panelLabel: "Analytics shell",
      codeLabel: "dashboard/summary.tsx",
      codeLines: [
        "const revenue = useLiveMetric('mrr')",
        "return <Chart data={cohortSeries} />",
        "export default ExecutiveSnapshot",
      ],
      stats: ["MRR +18%", "CAC -11%", "Churn 2.8%"],
    } satisfies ProjectPreview,
  },
  {
    title: "Northline Studio",
    description:
      "A high-end marketing site with editorial storytelling, CMS-driven sections, and refined animations.",
    tags: ["React", "SEO", "Contentful"],
    tone: "from-emerald-500/30 via-cyan-400/20 to-transparent",
    preview: {
      metric: "Editorial conversion",
      panelLabel: "Marketing experience",
      codeLabel: "components/story-block.tsx",
      codeLines: [
        "const sections = await getCaseStudies()",
        "return <RevealGrid items={sections} />",
        "CTA tuned for message clarity",
      ],
      stats: ["CVR +24%", "LCP 1.4s", "SEO 99"],
    } satisfies ProjectPreview,
  },
  {
    title: "LaunchFlow MVP",
    description:
      "A startup product surface built to onboard users quickly, simplify setup, and reduce friction in the core flow.",
    tags: ["Next.js", "SaaS", "TypeScript"],
    tone: "from-fuchsia-500/30 via-orange-400/20 to-transparent",
    preview: {
      metric: "Activation rate",
      panelLabel: "Onboarding flow",
      codeLabel: "app/onboarding/flow.tsx",
      codeLines: [
        "const step = useDeferredValue(activeStep)",
        "startTransition(() => saveWorkspace())",
        "Friction removed across setup path",
      ],
      stats: ["Activation +31%", "Setup 4 min", "Drop-off -19%"],
    } satisfies ProjectPreview,
  },
];

function ProjectMockup({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <div className="aspect-[16/9] w-full bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_24%),linear-gradient(135deg,#09090b_0%,#111827_55%,#09090b_100%)] p-4 sm:p-6">
      <div
        className={`grid h-full grid-rows-[auto_1fr] rounded-[1.6rem] border border-white/10 bg-gradient-to-br ${project.tone} p-3 transition duration-500 group-hover:scale-[1.015]`}
      >
        <div className="flex items-center justify-between rounded-[1.2rem] bg-black/30 px-4 py-3 ring-1 ring-white/10 backdrop-blur">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-white/45">
              {project.preview.panelLabel}
            </p>
            <p className="mt-1 text-sm font-medium text-white/90">
              {project.preview.metric}
            </p>
          </div>
          <div className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70 ring-1 ring-white/10">
            Live UI
          </div>
        </div>

        <div className="mt-3 grid gap-3 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="rounded-[1.3rem] bg-black/32 p-4 ring-1 ring-white/10 backdrop-blur">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                {project.preview.codeLabel}
              </p>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.8)]" />
            </div>
            <div className="mt-4 space-y-3 font-mono text-[13px] text-white/78">
              {project.preview.codeLines.map((line) => (
                <div
                  key={line}
                  className="rounded-xl bg-white/5 px-3 py-2 transition duration-300 group-hover:bg-white/8"
                >
                  {line}
                </div>
              ))}
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-2 w-[76%] rounded-full bg-gradient-to-r from-[var(--highlight)] via-sky-400 to-emerald-300 transition-all duration-500 group-hover:w-[88%]" />
            </div>
          </div>

          <div className="grid gap-3">
            <div className="grid gap-3 sm:grid-cols-3">
              {project.preview.stats.map((stat) => (
                <div
                  key={stat}
                  className="rounded-[1.1rem] bg-black/32 px-3 py-4 text-center ring-1 ring-white/10 backdrop-blur transition duration-300 group-hover:-translate-y-0.5"
                >
                  <p className="text-sm font-medium text-white/92">{stat}</p>
                </div>
              ))}
            </div>
            <div className="rounded-[1.3rem] bg-black/32 p-4 ring-1 ring-white/10 backdrop-blur">
              <div className="flex items-end gap-2">
                {[38, 64, 52, 84, 73, 92].map((value, index) => (
                  <div key={value} className="flex flex-1 flex-col items-center gap-2">
                    <div
                      className="w-full rounded-t-xl bg-gradient-to-t from-fuchsia-500 via-sky-400 to-emerald-300 transition duration-500 group-hover:brightness-110"
                      style={{ height: `${value}px`, transitionDelay: `${index * 30}ms` }}
                    />
                    <span className="text-[10px] uppercase tracking-[0.16em] text-white/40">
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][index]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[1.3rem] bg-black/32 px-4 py-3 ring-1 ring-white/10 backdrop-blur">
              <div className="flex items-center justify-between text-sm text-white/75">
                <span>Interaction quality</span>
                <span className="rounded-full bg-white/10 px-2 py-1 text-xs text-white/72">
                  Refined
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SiteShell() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window === "undefined") {
      return "light";
    }

    const storedTheme = window.localStorage.getItem("elite-portfolio-theme");
    if (storedTheme === "dark" || storedTheme === "light") {
      return storedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("elite-portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("elite-portfolio-theme", nextTheme);
    setTheme(nextTheme);
  };

  return (
    <div className="min-h-screen overflow-x-clip">
      <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
        <div
          className={[
            "mx-auto flex max-w-6xl items-center justify-between rounded-full border px-5 py-4 transition-all duration-300",
            isScrolled
              ? "border-black/10 bg-white/70 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/70"
              : "border-transparent bg-transparent",
          ].join(" ")}
        >
          <Link href="#top" className="text-sm font-semibold tracking-tight">
            Farhad
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-zinc-600 dark:text-zinc-400 md:flex">
            <Link href="#work" className="transition hover:text-[var(--highlight)]">
              Work
            </Link>
            <Link
              href="#services"
              className="transition hover:text-[var(--highlight)]"
            >
              Services
            </Link>
            <Link href="#about" className="transition hover:text-[var(--highlight)]">
              About
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/80 text-zinc-800 transition hover:border-[var(--highlight)] hover:text-[var(--highlight)] dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100"
              suppressHydrationWarning
            >
              {theme === "dark" ? (
                <SunMedium className="h-4 w-4" />
              ) : (
                <MoonStar className="h-4 w-4" />
              )}
            </button>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/65 px-4 py-2 text-sm font-medium text-zinc-900 transition hover:border-[var(--highlight)] hover:text-[var(--highlight)] dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-100"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>
      </header>

      <main id="top" className="overflow-x-clip px-4 pb-16 sm:px-6 lg:px-8">
        <section className="mx-auto grid max-w-6xl gap-14 py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 py-2 text-sm text-zinc-700 shadow-sm dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-[var(--highlight)]" />
              Available for new projects
            </span>
            <h1 className="mt-8 text-balance text-5xl font-semibold tracking-tight text-zinc-950 sm:text-6xl lg:text-7xl dark:text-zinc-50">
              I build high-performance web experiences that drive results.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Hi, I&apos;m Farhad. A Frontend Developer specializing in React and
              Next.js. I turn complex ideas into clean, functional, and user-centric
              products.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="#work"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-base font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                View Work <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/90 px-6 py-3 text-base font-medium text-zinc-900 transition hover:border-[var(--highlight)] hover:text-[var(--highlight)] dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100"
              >
                Start a Project
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.18),transparent_28%),radial-gradient(circle_at_85%_15%,rgba(56,189,248,0.16),transparent_22%)] blur-2xl" />
            <div className="grid gap-4 rounded-[2rem] border border-black/8 bg-white/85 p-4 shadow-[0_30px_90px_rgba(15,23,42,0.08)] backdrop-blur dark:border-white/10 dark:bg-zinc-950/80 sm:grid-cols-[1.1fr_0.9fr] sm:p-5">
              <div className="overflow-hidden rounded-[1.75rem] border border-black/8 bg-zinc-950 text-white dark:border-white/10">
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="space-y-4 p-5">
                  <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/8">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                      app/page.tsx
                    </p>
                    <div className="mt-4 space-y-3 font-mono text-sm text-white/80">
                      <div>
                        <span className="text-sky-300">const</span>{" "}
                        <span className="text-emerald-300">hero</span> ={" "}
                        <span className="text-amber-200">{"{"}</span>
                      </div>
                      <div className="pl-4 text-white/65">
                        headline: &quot;Ship with clarity&quot;,
                      </div>
                      <div className="pl-4 text-white/65">
                        stack: [&quot;Next.js&quot;, &quot;React&quot;],
                      </div>
                      <div>
                        <span className="text-amber-200">{"}"}</span>
                      </div>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/8">
                      <p className="text-sm text-white/55">Lighthouse</p>
                      <p className="mt-2 text-3xl font-semibold">98</p>
                    </div>
                    <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/8">
                      <p className="text-sm text-white/55">Core stack</p>
                      <p className="mt-2 text-lg font-semibold">
                        Next.js + React
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="rounded-[1.75rem] border border-black/8 bg-[linear-gradient(135deg,rgba(99,102,241,0.10),rgba(255,255,255,0.9))] p-5 dark:border-white/10 dark:bg-[linear-gradient(135deg,rgba(99,102,241,0.18),rgba(39,39,42,0.75))]">
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    Product surfaces
                  </p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    Minimal interfaces, strong performance, better conversions.
                  </p>
                </div>
                <div className="rounded-[1.75rem] border border-black/8 bg-[linear-gradient(135deg,rgba(56,189,248,0.12),rgba(255,255,255,0.95))] p-5 dark:border-white/10 dark:bg-[linear-gradient(135deg,rgba(56,189,248,0.16),rgba(39,39,42,0.8))]">
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    Frontend systems
                  </p>
                  <p className="mt-2 text-lg font-medium leading-7 text-zinc-900 dark:text-zinc-100">
                    Design-to-code execution, polished interactions, and scalable
                    component thinking.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="mx-auto grid max-w-6xl gap-10 py-10 lg:grid-cols-[0.8fr_1.2fr]"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--highlight)]">
              About
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Developer-first execution with a product mindset.
            </h2>
          </div>
          <div>
            <p className="max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              With 5+ years of experience, I build production-grade frontend systems
              for startups, SaaS teams, and service brands. My focus is always the
              same: clarity in the interface, speed in the experience, and architecture
              that scales beyond the first release.
            </p>
            <div className="ticker-mask mt-8">
              <div className="ticker-track">
                {[...stack, ...stack].map((item, index) => (
                  <div
                    key={`${item}-${index}`}
                    className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 py-2 text-sm text-zinc-700 shadow-sm dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--highlight)]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-6xl py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--highlight)]">
              Services
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Focused on frontend quality where it matters most.
            </h2>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="rounded-[2rem] border border-black/8 bg-white/88 p-7 shadow-[0_18px_60px_rgba(15,23,42,0.05)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[var(--highlight)]/30 dark:border-white/10 dark:bg-zinc-950/75"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--soft-highlight)] text-[var(--highlight)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {service.title}
                  </h3>
                  <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-400">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="work" className="mx-auto max-w-6xl py-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--highlight)]">
              Portfolio Preview
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Selected work with a bias toward performance and product clarity.
            </h2>
          </div>
          <div className="mt-10 space-y-6">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="group overflow-hidden rounded-[2rem] border border-black/8 bg-white/88 shadow-[0_20px_70px_rgba(15,23,42,0.06)] backdrop-blur dark:border-white/10 dark:bg-zinc-950/75"
              >
                <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
                  <div className="overflow-hidden">
                    <ProjectMockup project={project} />
                  </div>
                  <div className="flex flex-col justify-between p-7 sm:p-8">
                    <div>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        Project 0{index + 1}
                      </p>
                      <h3 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                        {project.title}
                      </h3>
                      <p className="mt-4 max-w-xl leading-7 text-zinc-600 dark:text-zinc-400">
                        {project.description}
                      </p>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-3">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-black/10 px-3 py-1 text-sm text-zinc-600 dark:border-white/10 dark:text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                      <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3 py-1 text-sm text-zinc-700 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200">
                        View Case Study <ExternalLink className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl py-16">
          <div className="overflow-hidden rounded-[2rem] bg-zinc-950 px-6 py-12 text-white shadow-[0_30px_90px_rgba(15,23,42,0.14)] sm:px-8 lg:px-12 dark:bg-[linear-gradient(135deg,#09090b_0%,#18181b_55%,#111827_100%)]">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.24em] text-white/55">
                  Contact
                </p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                  Ready to start your next project?
                </h2>
                <p className="mt-4 text-lg leading-8 text-white/65">
                  If you need a clean frontend execution layer with strong product
                  thinking, I&apos;d be glad to discuss the scope.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                <Link
                  href="mailto:farhad@example.com"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-zinc-950 transition hover:bg-zinc-200"
                >
                  <Mail className="h-4 w-4" />
                  Email Me
                </Link>
                <div className="flex items-center gap-3">
                  {[
                    { href: "https://github.com", icon: Globe, label: "GitHub" },
                    { href: "https://linkedin.com", icon: ExternalLink, label: "LinkedIn" },
                    { href: "https://twitter.com", icon: Mail, label: "Twitter" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/6 text-white/80 transition hover:border-white/30 hover:text-white"
                        aria-label={item.label}
                      >
                        <Icon className="h-4 w-4" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-4 pb-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 border-t border-black/8 pt-6 text-sm text-zinc-500 dark:border-white/10 dark:text-zinc-400 sm:flex-row">
          <p>Farhad. Frontend Developer focused on performant product experiences.</p>
          <p>Built with Next.js and Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}
