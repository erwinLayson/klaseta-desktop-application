import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiBookOpen,
  FiCheck,
  FiFolder,
  FiLayers,
  FiMenu,
  FiShield,
  FiUsers,
  FiX,
} from "react-icons/fi";
import "../styles/LandingPages.css";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Preview", href: "#preview" },
] as const;

const FEATURES = [
  {
    title: "Classroom Organization",
    description:
      "Structure sections, grade levels, academic years, and class codes without visual clutter.",
    icon: FiFolder,
  },
  {
    title: "Subject & Curriculum",
    description:
      "Define course codes, credit units, and descriptions in one clean academic directory.",
    icon: FiBookOpen,
  },
  {
    title: "Teacher & Student Records",
    description:
      "Keep faculty departments and student LRN profiles linked cleanly to user accounts.",
    icon: FiUsers,
  },
  {
    title: "Role-Scoped Access",
    description:
      "Dedicated teacher and student workflows protected by HTTP-only cookie authentication.",
    icon: FiShield,
  },
] as const;

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Create Your Account",
    description:
      "Register your teacher profile with your department and credentials in one step.",
  },
  {
    step: "02",
    title: "Set Up Classrooms",
    description:
      "Organize grade levels, sections, and academic terms in a borderless workspace.",
  },
  {
    step: "03",
    title: "Manage Subjects & People",
    description:
      "Keep subjects, teachers, and student records synchronized across every term.",
  },
] as const;

type PreviewTab = "classrooms" | "subjects" | "students";

const PREVIEW_DATA: Record<
  PreviewTab,
  { label: string; rows: { primary: string; secondary: string; tag: string }[] }
> = {
  classrooms: {
    label: "Classrooms",
    rows: [
      { primary: "Grade 10 — Diamond", secondary: "CLS-10D · SY 2026–2027", tag: "Active" },
      { primary: "Grade 11 — STEM A", secondary: "CLS-11A · 1st Semester", tag: "Active" },
      { primary: "Grade 12 — ABM B", secondary: "CLS-12B · 1st Semester", tag: "Active" },
    ],
  },
  subjects: {
    label: "Subjects",
    rows: [
      { primary: "General Mathematics", secondary: "MATH101 · 3.0 Units", tag: "Core" },
      { primary: "Earth & Life Science", secondary: "SCI202 · 3.0 Units", tag: "Core" },
      { primary: "Computer Programming 1", secondary: "CS104 · 4.0 Units", tag: "ICT" },
    ],
  },
  students: {
    label: "Students",
    rows: [
      { primary: "Santos, Elena M.", secondary: "LRN 136542090112 · Grade 10", tag: "Diamond" },
      { primary: "Reyes, Mateo L.", secondary: "LRN 136542090248 · Grade 11", tag: "STEM A" },
      { primary: "Cruz, Sofia R.", secondary: "LRN 136542090395 · Grade 12", tag: "ABM B" },
    ],
  },
};

export default function LandingPages() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<PreviewTab>("classrooms");

  return (
    <div className="landing-root">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--color-primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[var(--color-text-inverse)]"
      >
        Skip to main content
      </a>

      {/* Borderless Sticky Navigation */}
      <header className="landing-header">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-lg text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-primary)] text-sm font-medium text-[var(--color-text-inverse)]"
            >
              <FiLayers className="h-4 w-4 text-[var(--color-accent)]" />
            </span>
            <span className="text-lg font-medium tracking-tight text-[var(--color-text-primary)]">
              Klaseta
            </span>
          </Link>

          <nav aria-label="Primary" className="flex items-center gap-6">
            <ul className="hidden items-center gap-7 md:flex">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-normal text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="hidden items-center gap-2.5 md:flex">
              <Link
                to="/login"
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
              >
                Sign In
              </Link>
              <Link to="/register" className="btn btn-primary">
                Get Started
              </Link>
            </div>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="landing-mobile-nav"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-surface)] text-[var(--color-text-primary)] shadow-xs transition-colors hover:bg-[var(--color-surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] md:hidden"
            >
              {mobileMenuOpen ? (
                <FiX aria-hidden="true" className="h-5 w-5" />
              ) : (
                <FiMenu aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </nav>
        </div>

        {mobileMenuOpen && (
          <div
            id="landing-mobile-nav"
            className="mx-6 mb-4 rounded-2xl bg-[var(--color-surface)] p-4 shadow-lg md:hidden"
          >
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-muted)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-col gap-2 pt-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-[var(--color-surface-muted)] px-4 py-2 text-center text-sm font-medium text-[var(--color-text-primary)]"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-primary w-full"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </header>

      <main id="main-content">
        {/* Hero Section */}
        <section className="px-6 pb-20 pt-14 md:pb-28 md:pt-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="landing-fade-up space-y-6 lg:col-span-6">
              <span className="landing-pill">
                <span className="landing-accent-dot" aria-hidden="true" />
                Academic Operations
              </span>

              <h1 className="text-4xl font-medium leading-tight tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
                Calm, borderless clarity for{" "}
                <span className="text-[var(--color-primary)]">
                  classrooms and records.
                </span>
              </h1>

              <p className="max-w-lg text-base leading-relaxed text-[var(--color-text-secondary)]">
                Klaseta brings teachers, students, classrooms, and subjects into
                one quiet workspace—designed so everyday academic organization
                feels effortless.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link to="/register" className="btn btn-primary px-6 py-3 text-sm">
                  Get Started
                </Link>
                <a
                  href="#workflow"
                  className="rounded-lg bg-[var(--color-surface)] px-5 py-3 text-sm font-medium text-[var(--color-text-primary)] shadow-2xs transition-colors hover:bg-[var(--color-surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
                >
                  See Workflow
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-medium text-[var(--color-text-secondary)]">
                <span className="inline-flex items-center gap-2">
                  <FiCheck
                    aria-hidden="true"
                    className="h-4 w-4 text-[var(--color-success)]"
                  />
                  Role-based teacher &amp; student access
                </span>
                <span className="inline-flex items-center gap-2">
                  <FiCheck
                    aria-hidden="true"
                    className="h-4 w-4 text-[var(--color-success)]"
                  />
                  Unified classrooms &amp; subjects
                </span>
              </div>
            </div>

            {/* Borderless Workspace Preview Card */}
            <div className="landing-fade-up landing-delay-1 lg:col-span-6">
              <div className="landing-card p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 pb-6">
                  <div>
                    <p className="text-sm font-medium text-[var(--color-text-primary)]">
                      Term Overview
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      SY 2026–2027 · 1st Semester
                    </p>
                  </div>
                  <span className="rounded-full bg-[var(--color-surface-muted)] px-3 py-1 text-xs font-medium text-[var(--color-primary)]">
                    Active Term
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="landing-surface-muted p-4">
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      Classrooms
                    </p>
                    <p className="mt-1 text-2xl font-medium text-[var(--color-primary)]">
                      12
                    </p>
                  </div>
                  <div className="landing-surface-muted p-4">
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      Subjects
                    </p>
                    <p className="mt-1 text-2xl font-medium text-[var(--color-primary)]">
                      28
                    </p>
                  </div>
                  <div className="landing-surface-muted p-4">
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      Roles
                    </p>
                    <p className="mt-1 text-2xl font-medium text-[var(--color-primary)]">
                      2
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <div className="flex items-center justify-between rounded-xl bg-[var(--color-background)] px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-[var(--color-text-primary)]">
                        Grade 10 — Diamond
                      </p>
                      <p className="text-xs text-[var(--color-text-secondary)]">
                        CLS-10D · Adviser Assigned
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--color-surface)] px-2.5 py-1 text-xs font-medium text-[var(--color-primary)]">
                      Science
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-[var(--color-background)] px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-[var(--color-text-primary)]">
                        Grade 11 — STEM A
                      </p>
                      <p className="text-xs text-[var(--color-text-secondary)]">
                        CLS-11A · 6 Subjects Linked
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--color-surface)] px-2.5 py-1 text-xs font-medium text-[var(--color-primary)]">
                      STEM
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section (20% Light Cream Surface) */}
        <section
          id="features"
          className="bg-[var(--color-surface)] px-6 py-20 md:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-xl text-center">
              <p className="text-xs font-medium uppercase tracking-widest text-[var(--color-secondary)]">
                Capabilities
              </p>
              <h2 className="mt-2 text-3xl font-medium tracking-tight text-[var(--color-text-primary)]">
                Designed Without Noise
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                Every module focuses on the essential relationships between
                teachers, students, classrooms, and subjects.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURES.map(({ title, description, icon: Icon }) => (
                <article
                  key={title}
                  className="rounded-2xl bg-[var(--color-background)] p-6 transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-surface)] text-[var(--color-primary)] shadow-2xs">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-base font-medium text-[var(--color-text-primary)]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow Section */}
        <section id="workflow" className="px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-widest text-[var(--color-secondary)]">
                Workflow
              </p>
              <h2 className="mt-2 text-3xl font-medium tracking-tight text-[var(--color-text-primary)]">
                Three Steps to an Organized Term
              </h2>
            </div>

            <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {WORKFLOW_STEPS.map((item) => (
                <li key={item.step} className="landing-card p-6 sm:p-7">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-primary)] text-xs font-medium text-[var(--color-text-inverse)]">
                    {item.step}
                  </span>
                  <h3 className="mt-5 text-base font-medium text-[var(--color-text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Interactive Preview Section */}
        <section
          id="preview"
          className="bg-[var(--color-surface)] px-6 py-20 md:py-24"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-widest text-[var(--color-secondary)]">
                Workspace Preview
              </p>
              <h2 className="text-3xl font-medium tracking-tight text-[var(--color-text-primary)]">
                Structured Records at a Glance
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                Switch seamlessly between classrooms, subjects, and student
                directories with consistent, distraction-free cards.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-[var(--color-background)] p-5 sm:p-6">
                <div
                  role="tablist"
                  aria-label="Workspace modules"
                  className="inline-flex rounded-xl bg-[var(--color-surface)] p-1 shadow-2xs"
                >
                  {(Object.keys(PREVIEW_DATA) as PreviewTab[]).map((tabKey) => {
                    const selected = activeTab === tabKey;
                    return (
                      <button
                        key={tabKey}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(tabKey)}
                        className={`rounded-lg px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] ${
                          selected
                            ? "bg-[var(--color-primary)] text-[var(--color-text-inverse)]"
                            : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                        }`}
                      >
                        {PREVIEW_DATA[tabKey].label}
                      </button>
                    );
                  })}
                </div>

                <div role="tabpanel" className="mt-5 space-y-2.5">
                  {PREVIEW_DATA[activeTab].rows.map((row) => (
                    <div
                      key={row.primary}
                      className="flex items-center justify-between gap-4 rounded-xl bg-[var(--color-surface)] px-4 py-3.5 shadow-2xs"
                    >
                      <div>
                        <p className="text-sm font-medium text-[var(--color-text-primary)]">
                          {row.primary}
                        </p>
                        <p className="text-xs text-[var(--color-text-secondary)]">
                          {row.secondary}
                        </p>
                      </div>
                      <span className="rounded-full bg-[var(--color-surface-muted)] px-3 py-1 text-xs font-medium text-[var(--color-primary)]">
                        {row.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action Section (10% Deep Forest Green) */}
        <section className="px-6 py-20 md:py-24">
          <div className="landing-cta-banner mx-auto max-w-6xl px-6 py-14 text-center sm:px-12 md:py-16">
            <div className="mx-auto max-w-xl space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-sidebar-hover)] px-3.5 py-1 text-xs font-medium text-[var(--color-text-inverse)]">
                <span className="landing-accent-dot" aria-hidden="true" />
                Ready when you are
              </span>
              <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
                Start organizing your classrooms today.
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-inverse)]/80 sm:text-base">
                Create your teacher account or sign in to access your Klaseta
                dashboard.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  to="/register"
                  className="rounded-lg bg-[var(--color-surface)] px-6 py-3 text-sm font-medium text-[var(--color-primary)] transition-colors hover:bg-[var(--color-surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                >
                  Create Account
                </Link>
                <Link
                  to="/login"
                  className="rounded-lg bg-[var(--color-sidebar-hover)] px-6 py-3 text-sm font-medium text-[var(--color-text-inverse)] transition-colors hover:bg-[var(--color-sidebar-active)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Borderless Footer */}
      <footer className="bg-[var(--color-surface)] px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-[var(--color-text-secondary)] sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="landing-accent-dot" aria-hidden="true" />
            <span className="font-medium text-[var(--color-text-primary)]">
              Klaseta
            </span>
            <span>· Academic Operations Platform</span>
          </div>
          <p>© {new Date().getFullYear()} Klaseta. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
