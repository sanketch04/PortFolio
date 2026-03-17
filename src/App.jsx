import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownToLine,
  BriefcaseBusiness,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  Menu,
  MoonStar,
  Phone,
  SunMedium,
  X,
} from "lucide-react";
import AdminLoginPage from "./components/AdminLoginPage";
import AdminPanel from "./components/AdminPanel";
import ResumePreview from "./components/ResumePreview";
import SectionHeading from "./components/SectionHeading";
import { usePortfolioData } from "./hooks/usePortfolioData";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

function fadeInUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.55, delay },
  };
}

function formatMonth(dateString) {
  if (!dateString) return "Recently updated";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
  }).format(new Date(dateString));
}

function navigateTo(path) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export default function App() {
  const {
    portfolio,
    theme,
    setTheme,
    isAdmin,
    login,
    logout,
    allProjects,
    githubStatus,
    updatePersonal,
    updateSocial,
    updateGithubUsername,
    updateSummary,
    updateResume,
    updateImage,
    updateCurrentStatus,
    addSkill,
    updateSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
    resetPortfolio,
  } = usePortfolioData();

  const [mobileMenu, setMobileMenu] = useState(false);
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [techFilter, setTechFilter] = useState("All");
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    function syncPathname() {
      setPathname(window.location.pathname);
    }

    window.addEventListener("popstate", syncPathname);
    return () => window.removeEventListener("popstate", syncPathname);
  }, []);

  const filterOptions = useMemo(() => {
    const stack = new Set(["All"]);
    allProjects.forEach((project) => {
      project.techStack?.forEach((item) => stack.add(item));
    });
    return Array.from(stack);
  }, [allProjects]);

  const filteredProjects = useMemo(() => {
    if (techFilter === "All") return allProjects;
    return allProjects.filter((project) =>
      project.techStack?.includes(techFilter),
    );
  }, [allProjects, techFilter]);

  function submitContact(event) {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio contact from ${contactForm.name}`,
    );
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\nMessage:\n${contactForm.message}`,
    );
    window.location.href = `mailto:${portfolio.personal.email}?subject=${subject}&body=${body}`;
  }

  const resumeIsPdf =
    portfolio.resume.fileType?.includes("pdf") ||
    portfolio.resume.fileName?.toLowerCase().endsWith(".pdf");

  const isAdminRoute = pathname === "/admin";

  if (isAdminRoute) {
    return (
      <div className="min-h-screen pb-16">
        <div className="fixed inset-0 -z-10 grid-pattern opacity-30" />
        <header
          className="sticky top-0 z-40 border-b backdrop-blur-xl"
          style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}
        >
          <div className="section-shell flex items-center justify-between py-4">
            <button
              type="button"
              onClick={() => navigateTo("/")}
              className="font-display text-lg font-bold tracking-wide"
            >
              Sanket Chounde
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded-full border p-3 transition"
                style={{ borderColor: "var(--line)" }}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <SunMedium size={18} />
                ) : (
                  <MoonStar size={18} />
                )}
              </button>
              {isAdmin ? (
                <button
                  type="button"
                  onClick={logout}
                  className="rounded-full px-5 py-3 text-sm font-semibold text-slate-950"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--brand), #7dd3fc)",
                  }}
                >
                  Logout
                </button>
              ) : null}
            </div>
          </div>
        </header>

        {isAdmin ? (
          <AdminPanel
            portfolio={portfolio}
            onLogout={logout}
            onUpdatePersonal={updatePersonal}
            onUpdateCurrentStatus={updateCurrentStatus}
            onUpdateSummary={updateSummary}
            onUpdateSocial={updateSocial}
            onUpdateGithub={updateGithubUsername}
            onImageUpload={updateImage}
            onResumeUpload={updateResume}
            onAddSkill={addSkill}
            onUpdateSkill={updateSkill}
            onRemoveSkill={removeSkill}
            onAddProject={addProject}
            onUpdateProject={updateProject}
            onRemoveProject={removeProject}
            onReset={resetPortfolio}
          />
        ) : (
          <AdminLoginPage onLogin={login} onBackHome={() => navigateTo("/")} />
        )}
      </div>
    );
  }

  return (
    <div className="pb-20">
      <div className="fixed inset-0 -z-10 grid-pattern opacity-30" />

      <header
        className="sticky top-0 z-40 border-b backdrop-blur-xl"
        style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}
      >
        <div className="section-shell flex items-center justify-between py-4">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-wide"
          >
            Sanket Chounde
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted transition hover:text-[var(--text)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full border p-3 transition"
              style={{ borderColor: "var(--line)" }}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <SunMedium size={18} />
              ) : (
                <MoonStar size={18} />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenu((open) => !open)}
            className="rounded-full border p-3 lg:hidden"
            style={{ borderColor: "var(--line)" }}
          >
            {mobileMenu ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {mobileMenu ? (
          <div className="section-shell flex flex-col gap-4 pb-5 lg:hidden">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenu(false)}
                className="text-sm text-muted"
              >
                {item.label}
              </a>
            ))}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded-full border p-3"
                style={{ borderColor: "var(--line)" }}
              >
                {theme === "dark" ? (
                  <SunMedium size={18} />
                ) : (
                  <MoonStar size={18} />
                )}
              </button>
            </div>
          </div>
        ) : null}
      </header>

      <main id="top">
        <section className="overflow-hidden pt-10 sm:pt-16">
          <div className="section-shell grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div {...fadeInUp()} className="relative">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm text-muted surface-soft">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                Open to internship and developer opportunities
              </div>
              <h1 className="font-display text-4xl font-bold leading-tight text-balance sm:text-6xl">
                Building practical digital products with clean code and
                real-world focus.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
                {portfolio.personal.shortIntro}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={portfolio.resume.fileUrl}
                  download={portfolio.resume.fileName}
                  className="rounded-full px-6 py-3 font-semibold text-slate-950 transition hover:-translate-y-0.5"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--brand), #7dd3fc)",
                  }}
                >
                  <span className="inline-flex items-center gap-2">
                    <ArrowDownToLine size={18} /> Download Resume
                  </span>
                </a>
                <a
                  href="#projects"
                  className="rounded-full border px-6 py-3 font-semibold transition hover:-translate-y-0.5"
                  style={{ borderColor: "var(--line)" }}
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="rounded-full border px-6 py-3 font-semibold transition hover:-translate-y-0.5"
                  style={{ borderColor: "var(--line)" }}
                >
                  Contact Me
                </a>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    value: `${allProjects.length}+`,
                    label: "Projects Highlighted",
                  },
                  { value: "4", label: "Skill Categories" },
                  { value: "2026", label: "Graduation Target" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="surface rounded-[1.5rem] p-5"
                  >
                    <p className="font-display text-2xl font-bold">
                      {item.value}
                    </p>
                    <p className="mt-2 text-sm text-muted">{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeInUp(0.15)} className="relative">
              <div className="surface relative overflow-hidden rounded-[2rem] p-6">
                <div
                  className="absolute inset-x-0 top-0 h-28"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(56, 189, 248, 0.22), transparent)",
                  }}
                />
                <div className="relative mx-auto max-w-md">
                  <div
                    className="mx-auto h-[340px] overflow-hidden rounded-[2rem] border"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <img
                      src={portfolio.personal.image}
                      alt={portfolio.personal.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div
                    className="-mt-14 mx-4 rounded-[1.75rem] border p-5 surface-soft"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <p className="text-sm uppercase tracking-[0.28em] text-muted">
                      Hello, I'm
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-bold">
                      {portfolio.personal.name}
                    </h2>
                    <p className="mt-2 text-muted">
                      {portfolio.personal.title}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3 text-sm text-muted">
                      <span
                        className="rounded-full border px-3 py-2"
                        style={{ borderColor: "var(--line)" }}
                      >
                        {portfolio.personal.location}
                      </span>
                      <span
                        className="rounded-full border px-3 py-2"
                        style={{ borderColor: "var(--line)" }}
                      >
                        Java Backend
                      </span>
                      <span
                        className="rounded-full border px-3 py-2"
                        style={{ borderColor: "var(--line)" }}
                      >
                        Responsive UI
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="py-24">
          <div className="section-shell">
            <SectionHeading
              eyebrow="About Me"
              title="A learner-focused developer aiming to deliver reliable, scalable software."
            />
            <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <motion.div
                {...fadeInUp()}
                className="surface rounded-[2rem] p-7"
              >
                <p className="text-lg leading-8 text-muted">
                  {portfolio.personal.summary}
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {portfolio.achievements.map((item) => (
                    <div
                      key={item}
                      className="rounded-[1.5rem] border p-4"
                      style={{ borderColor: "var(--line)" }}
                    >
                      <p className="text-sm leading-7 text-muted">{item}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div
                {...fadeInUp(0.1)}
                className="surface rounded-[2rem] p-7"
              >
                <h3 className="font-display text-2xl font-bold">
                  Education & Objective
                </h3>
                <div className="mt-6 space-y-4">
                  {portfolio.education.map((item) => (
                    <div
                      key={`${item.degree}-${item.school}`}
                      className="rounded-[1.5rem] border p-4"
                      style={{ borderColor: "var(--line)" }}
                    >
                      <p className="font-semibold">{item.degree}</p>
                      <p className="mt-1 text-sm text-muted">{item.school}</p>
                      <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted">
                        <span
                          className="rounded-full px-3 py-1.5"
                          style={{ background: "var(--brand-soft)" }}
                        >
                          {item.meta}
                        </span>
                        <span
                          className="rounded-full px-3 py-1.5"
                          style={{ background: "rgba(249, 115, 22, 0.12)" }}
                        >
                          {item.score}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  className="mt-6 rounded-[1.5rem] border p-5"
                  style={{ borderColor: "var(--line)" }}
                >
                  <p className="text-sm uppercase tracking-[0.28em] text-muted">
                    Career Objective
                  </p>
                  <p className="mt-3 leading-8 text-muted">
                    {portfolio.personal.careerObjective}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="status" className="pb-24">
          <div className="section-shell">
            <div className="surface rounded-[2rem] p-7">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
                  style={{ background: "var(--brand-soft)", color: "var(--brand)" }}
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  Current Status
                </span>
              </div>
              <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
                <div>
                  <h3 className="font-display text-2xl font-bold">
                    {portfolio.currentStatus.title}
                  </h3>
                  <p className="mt-4 max-w-3xl leading-8 text-muted">
                    {portfolio.currentStatus.description}
                  </p>
                </div>
                <div className="flex flex-wrap content-start gap-3">
                  {portfolio.currentStatus.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full px-4 py-2 text-sm font-semibold"
                      style={{ background: "rgba(249, 115, 22, 0.12)", color: "var(--text)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="py-24">
          <div className="section-shell">
            <SectionHeading
              eyebrow="Skills"
              title="Structured strengths across backend, frontend, databases, and tools."
              description="Core technologies I use to build clean user interfaces, dependable backend services, and practical software solutions."
            />
            <div className="grid gap-6 md:grid-cols-2">
              {Object.entries(portfolio.skills).map(
                ([category, skills], categoryIndex) => (
                  <motion.div
                    key={category}
                    {...fadeInUp(categoryIndex * 0.08)}
                    className="surface rounded-[2rem] p-6"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <h3 className="font-display text-2xl font-bold">
                        {category}
                      </h3>
                      <span
                        className="rounded-full px-3 py-1.5 text-xs font-semibold"
                        style={{
                          background: "var(--brand-soft)",
                          color: "var(--brand)",
                        }}
                      >
                        {skills.length} items
                      </span>
                    </div>
                    <div className="space-y-4">
                      {skills.map((skill, skillIndex) => (
                        <div key={`${skill.name}-${skillIndex}`}>
                          <div className="mb-2 flex items-center justify-between text-sm">
                            <span>{skill.name}</span>
                            <span className="text-muted">{skill.level}%</span>
                          </div>
                          <div className="h-3 overflow-hidden rounded-full bg-slate-500/10">
                            <motion.div
                              className="h-full rounded-full"
                              style={{
                                background:
                                  "linear-gradient(90deg, var(--brand), var(--accent))",
                              }}
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 0.8,
                                delay: skillIndex * 0.06,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ),
              )}
            </div>
          </div>
        </section>

        <section id="projects" className="py-24">
          <div className="section-shell">
            <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Projects"
                title="A mix of GitHub repositories and featured custom work."
                description="Selected work from my GitHub profile along with featured projects that reflect my development approach and technical strengths."
              />
              <div className="flex flex-wrap gap-3">
                {filterOptions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTechFilter(item)}
                    className="rounded-full border px-4 py-2 text-sm transition"
                    style={{
                      borderColor:
                        techFilter === item ? "transparent" : "var(--line)",
                      background:
                        techFilter === item
                          ? "linear-gradient(135deg, var(--brand), #7dd3fc)"
                          : "transparent",
                      color: techFilter === item ? "#020617" : "var(--text)",
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {githubStatus.loading ? (
              <p className="mb-6 text-muted">Loading GitHub repositories...</p>
            ) : null}
            {githubStatus.error ? (
              <p className="mb-6 text-orange-400">{githubStatus.error}</p>
            ) : null}

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={project.id}
                  {...fadeInUp(index * 0.05)}
                  className="group surface rounded-[2rem] p-6 transition duration-300 hover:-translate-y-2"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p
                        className="text-xs uppercase tracking-[0.28em]"
                        style={{
                          color:
                            project.source === "Featured"
                              ? "var(--accent)"
                              : "var(--brand)",
                        }}
                      >
                        {project.source === "Featured" ? "Featured Project" : project.source}
                      </p>
                      <h3 className="mt-3 font-display text-2xl font-bold">
                        {project.name}
                      </h3>
                    </div>
                    <BriefcaseBusiness
                      className="transition group-hover:rotate-6"
                      size={22}
                    />
                  </div>

                  <p className="mt-4 min-h-28 text-sm leading-7 text-muted">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {(project.techStack || []).slice(0, 5).map((tech) => (
                      <span
                        key={`${project.id}-${tech}`}
                        className="rounded-full px-3 py-1.5 text-xs font-semibold"
                        style={{
                          background: "var(--brand-soft)",
                          color: "var(--brand)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between text-sm text-muted">
                    <span>{formatMonth(project.updatedAt)}</span>
                    {project.stargazers ? (
                      <span>{project.stargazers} stars</span>
                    ) : (
                      <span>Featured work</span>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5"
                        style={{ borderColor: "var(--line)" }}
                      >
                        <Github size={16} />
                        GitHub
                      </a>
                    ) : null}
                    {project.liveDemo ? (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
                        style={{
                          background:
                            "linear-gradient(135deg, var(--brand), #7dd3fc)",
                        }}
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    ) : null}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="resume" className="py-24">
          <div className="section-shell">
            <SectionHeading
              eyebrow="Resume"
              title="Professional resume and career snapshot."
              description="Download my resume to review my technical profile, education, and project experience."
            />

            <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
              <motion.div
                {...fadeInUp()}
                className="surface rounded-[2rem] p-6"
              >
                <div
                  className="rounded-[1.75rem] border p-5"
                  style={{ borderColor: "var(--line)" }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="rounded-2xl p-3"
                      style={{ background: "var(--brand-soft)" }}
                    >
                      <FileText />
                    </div>
                    <div>
                      <p className="font-semibold">
                        {portfolio.resume.fileName}
                      </p>
                      <p className="text-sm text-muted">
                        {resumeIsPdf
                          ? "Preview available"
                          : "Preview and download available"}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={portfolio.resume.fileUrl}
                      download={portfolio.resume.fileName}
                      className="rounded-full px-5 py-3 font-semibold text-slate-950"
                      style={{
                        background:
                          "linear-gradient(135deg, var(--brand), #7dd3fc)",
                      }}
                    >
                      Download Resume
                    </a>
                  </div>
                </div>
              </motion.div>

              <motion.div
                {...fadeInUp(0.1)}
                className="surface rounded-[2rem] p-4"
              >
                <ResumePreview resume={portfolio.resume} />
              </motion.div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-24">
          <div className="section-shell">
            <SectionHeading
              eyebrow="Contact"
              title="Open to internships, freelance roles, and professional opportunities."
              description="If you would like to discuss a role, project, or collaboration, I would be glad to connect."
            />

            <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
              <motion.div
                {...fadeInUp()}
                className="surface rounded-[2rem] p-6"
              >
                <div className="space-y-4">
                  {[
                    {
                      icon: Mail,
                      label: "Email",
                      value: portfolio.personal.email,
                      href: `mailto:${portfolio.personal.email}`,
                    },
                    {
                      icon: Phone,
                      label: "Phone",
                      value: portfolio.personal.phone,
                      href: `tel:${portfolio.personal.phone.replace(/\s+/g, "")}`,
                    },
                    {
                      icon: Github,
                      label: "GitHub",
                      value: portfolio.social.github,
                      href: portfolio.social.github,
                    },
                    {
                      icon: Linkedin,
                      label: "LinkedIn",
                      value: portfolio.social.linkedin,
                      href: portfolio.social.linkedin,
                    },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={
                        item.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel="noreferrer"
                      className="flex items-center gap-4 rounded-[1.5rem] border p-4 transition hover:-translate-y-1"
                      style={{ borderColor: "var(--line)" }}
                    >
                      <div
                        className="rounded-2xl p-3"
                        style={{ background: "var(--brand-soft)" }}
                      >
                        <item.icon size={20} />
                      </div>
                      <div>
                        <p className="text-sm text-muted">{item.label}</p>
                        <p className="font-medium break-all">{item.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </motion.div>

              <motion.form
                {...fadeInUp(0.1)}
                onSubmit={submitContact}
                className="surface rounded-[2rem] p-6"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    className="input"
                    placeholder="Your name"
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm((current) => ({
                        ...current,
                        name: e.target.value,
                      }))
                    }
                    required
                  />
                  <input
                    className="input"
                    type="email"
                    placeholder="Your email"
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm((current) => ({
                        ...current,
                        email: e.target.value,
                      }))
                    }
                    required
                  />
                  <textarea
                    className="input min-h-48 sm:col-span-2"
                    placeholder="Tell me about your opportunity or project"
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm((current) => ({
                        ...current,
                        message: e.target.value,
                      }))
                    }
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="mt-5 rounded-full px-6 py-3 font-semibold text-slate-950"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--brand), #7dd3fc)",
                  }}
                >
                  Send Message
                </button>
              </motion.form>
            </div>
          </div>
        </section>
      </main>

      <footer className="section-shell mt-8">
        <div className="surface rounded-[2rem] px-6 py-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-xl font-bold">
                {portfolio.personal.name}
              </p>
              <p className="mt-1 text-sm text-muted">
                {portfolio.personal.title}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={portfolio.social.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border px-4 py-2"
                style={{ borderColor: "var(--line)" }}
              >
                GitHub
              </a>
              <a
                href={portfolio.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border px-4 py-2"
                style={{ borderColor: "var(--line)" }}
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
