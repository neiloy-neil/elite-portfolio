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
  },
  {
    title: "Northline Studio",
    description:
      "A high-end marketing site with editorial storytelling, CMS-driven sections, and refined animations.",
    tags: ["React", "SEO", "Contentful"],
    tone: "from-emerald-500/30 via-cyan-400/20 to-transparent",
  },
  {
    title: "LaunchFlow MVP",
    description:
      "A startup product surface built to onboard users quickly, simplify setup, and reduce friction in the core flow.",
    tags: ["Next.js", "SaaS", "TypeScript"],
    tone: "from-fuchsia-500/30 via-orange-400/20 to-transparent",
  },
];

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
    <div className="min-h-screen">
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/70 text-zinc-700 transition hover:border-[var(--highlight)] hover:text-[var(--highlight)] dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200"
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
              className="inline-flex items-center justify-center rounded-full border border-black/10 px-4 py-2 text-sm font-medium transition hover:border-[var(--highlight)] hover:text-[var(--highlight)] dark:border-white/10"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>
      </header>

      <main id="top" className="px-4 pb-16 sm:px-6 lg:px-8">
        <section className="mx-auto grid max-w-6xl gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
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
                className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-6 py-3 text-base font-medium transition hover:border-[var(--highlight)] hover:text-[var(--highlight)] dark:border-white/10 dark:bg-zinc-900"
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
                  <p className="mt-2 text-2xl font-semibold tracking-tight">
                    Minimal interfaces, strong performance, better conversions.
                  </p>
                </div>
                <div className="rounded-[1.75rem] border border-black/8 bg-[linear-gradient(135deg,rgba(56,189,248,0.12),rgba(255,255,255,0.95))] p-5 dark:border-white/10 dark:bg-[linear-gradient(135deg,rgba(56,189,248,0.16),rgba(39,39,42,0.8))]">
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    Frontend systems
                  </p>
                  <p className="mt-2 text-lg font-medium leading-7">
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
                  className="rounded-[2rem] border border-black/8 bg-white/85 p-7 shadow-[0_18px_60px_rgba(15,23,42,0.05)] backdrop-blur dark:border-white/10 dark:bg-zinc-950/75"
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
                    <div className="aspect-[16/9] w-full bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.07),transparent_24%),linear-gradient(135deg,#09090b_0%,#111827_55%,#09090b_100%)] p-6 transition duration-500 group-hover:scale-[1.02]">
                      <div
                        className={`h-full rounded-[1.6rem] border border-white/10 bg-gradient-to-br ${project.tone}`}
                      >
                        <div className="grid h-full grid-cols-2 gap-4 p-6">
                          <div className="rounded-[1.4rem] bg-white/6 ring-1 ring-white/10" />
                          <div className="grid gap-4">
                            <div className="rounded-[1.4rem] bg-white/6 ring-1 ring-white/10" />
                            <div className="rounded-[1.4rem] bg-white/6 ring-1 ring-white/10" />
                          </div>
                        </div>
                      </div>
                    </div>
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
                      <span className="inline-flex items-center gap-2 rounded-full border border-black/10 px-3 py-1 text-sm text-zinc-700 dark:border-white/10 dark:text-zinc-200">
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
