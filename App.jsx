import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronUp,
  Code2,
  Database,
  ExternalLink,
  GraduationCap,
  Headphones,
  Languages,
  Laptop,
  Mail,
  MapPin,
  Menu,
  Moon,
  Network,
  Palette,
  Phone,
  Send,
  Sun,
  User,
  Wrench,
  X,
} from "lucide-react";

const navItems = [
  "Home",
  "About",
  "Education",
  "Experience",
  "Projects",
  "Skills",
  "Contact",
];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0 },
};

const education = [
  "HND in Computing (Software Engineering) - ESOFT Metro Campus (Pearson Certified)",
  "Diploma in IT Level 3 - ESOFT Metro Campus",
  "NVQ Level 4 ICT Technician - Sri Lanka Youth Centre",
  "NVQ Level 3 Computer Application Assistant - Sri Lanka Youth Centre",
  "GCE O/L - Zahira College",
];

const certifications = [
  "Google for Education - Gemini AI Certification",
  "Professional English",
];

const responsibilities = [
  {
    icon: Headphones,
    text: "Provided day-to-day IT support for users, devices, and office systems.",
  },
  {
    icon: Wrench,
    text: "Installed, configured, and troubleshot hardware, software, and peripherals.",
  },
  {
    icon: Network,
    text: "Assisted with basic network support, connectivity checks, and LAN maintenance.",
  },
  {
    icon: CheckCircle2,
    text: "Documented support tasks and helped maintain reliable technical operations.",
  },
];

const skills = [
  {
    category: "Programming",
    icon: Code2,
    items: ["Java", "Python", "C#", "JavaScript", "HTML", "CSS", "SQL"],
  },
  {
    category: "Databases",
    icon: Database,
    items: ["MySQL", "SQL Server", "SQLite"],
  },
  {
    category: "Web",
    icon: Laptop,
    items: ["Frontend Development", "Responsive Design", "UI/UX basics"],
  },
  {
    category: "IT & Networking",
    icon: Network,
    items: ["Installation", "Troubleshooting", "LAN/WAN"],
  },
  {
    category: "OS",
    icon: MonitorIcon,
    items: ["Windows", "Linux", "macOS"],
  },
  {
    category: "Tools",
    icon: Palette,
    items: ["Microsoft Office", "Google Workspace", "Canva", "Photoshop"],
  },
  {
    category: "Soft Skills",
    icon: User,
    items: ["Communication", "Teamwork", "Time management"],
  },
];

function MonitorIcon(props) {
  return <Laptop {...props} />;
}

function GithubIcon({ className = "h-4 w-4" }) {
  return (
    <span className={`inline-grid place-items-center font-bold ${className}`} aria-hidden="true">
      GH
    </span>
  );
}

function LinkedinIcon({ className = "h-4 w-4" }) {
  return (
    <span className={`inline-grid place-items-center font-bold ${className}`} aria-hidden="true">
      in
    </span>
  );
}

function scrollToId(id) {
  const element = document.getElementById(id.toLowerCase());
  element?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function SectionHeader({ eyebrow, title, align = "center", inverted = false }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55 }}
      className={`mb-10 ${align === "center" ? "text-center" : "text-left"}`}
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-500">
        {eyebrow}
      </p>
      <h2
        className={`text-3xl font-bold sm:text-4xl ${
          inverted ? "text-white" : "text-slate-950 dark:text-white"
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-5 flex items-center gap-2 ${
          align === "center" ? "justify-center" : "justify-start"
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-cyan-500" />
        <span
          className={`h-1 w-32 rounded-full ${
            inverted ? "bg-white/15" : "bg-slate-200 dark:bg-slate-700"
          }`}
        />
        <span className="h-2 w-2 rounded-full bg-cyan-500" />
      </div>
    </motion.div>
  );
}

function Navbar({ darkMode, setDarkMode }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-white/75 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/75">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <button
          onClick={() => scrollToId("home")}
          className="font-serif text-2xl font-bold italic text-slate-950 dark:text-white"
          aria-label="Go to home"
        >
          Sakeeb
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollToId(item)}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-cyan-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-cyan-300"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDarkMode((value) => !value)}
            className="rounded-full border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setOpen((value) => !value)}
            className="rounded-full border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            aria-label="Open navigation menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-slate-100 bg-white px-5 py-4 shadow-xl lg:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="grid gap-2">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setOpen(false);
                  scrollToId(item);
                }}
                className="rounded-xl px-4 py-3 text-left text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {item}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
}

function Hero() {
  const contacts = [
    { icon: MapPin, text: "Sri Lanka" },
    { icon: Mail, text: "acmsaheeb@gmail.com", href: "mailto:acmsaheeb@gmail.com" },
    { icon: Phone, text: "+94 785085489", href: "tel:+94785085489" },
    {
      icon: LinkedinIcon,
      text: "linkedin.com/in/sj-saheeb",
      href: "http://www.linkedin.com/in/sj-saheeb",
    },
  ];

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-20">
      <div className="absolute inset-y-0 right-0 hidden w-[64%] bg-slate-100 lg:block dark:bg-slate-900" />
      <div className="absolute left-[35%] top-1/2 hidden h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl lg:block" />

      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center px-5 py-14 lg:grid-cols-[0.72fr_1.28fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative flex justify-center lg:justify-start"
        >
          <div className="relative">
            <div className="absolute -inset-4 rounded-full border border-cyan-300/50" />
            <div className="grid h-56 w-56 place-items-center overflow-hidden rounded-full border-[10px] border-white bg-gradient-to-br from-cyan-100 via-white to-slate-200 shadow-2xl shadow-slate-300/70 sm:h-72 sm:w-72 lg:h-80 lg:w-80 dark:border-slate-900 dark:from-cyan-950 dark:via-slate-900 dark:to-slate-800 dark:shadow-black/40">
              <User className="h-24 w-24 text-cyan-500 sm:h-32 sm:w-32" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 34 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="mt-12 text-center lg:mt-0 lg:max-w-2xl lg:justify-self-end lg:text-left"
        >
          <p className="text-base font-semibold text-cyan-600 dark:text-cyan-300">
            Hello, I am
          </p>
          <h1 className="mt-3 text-4xl font-black leading-tight text-slate-950 sm:text-6xl dark:text-white">
            Muhammed Sakeeb
          </h1>
          <h2 className="mt-4 text-xl font-semibold text-slate-700 sm:text-2xl dark:text-slate-200">
            Software Engineering Student | IT Support Specialist
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-600 lg:mx-0 dark:text-slate-300">
            Building efficient, user-centered software solutions with a passion
            for technology and innovation.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {contacts.map((item) => {
              const Icon = item.icon;
              const content = (
                <span className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm font-medium text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
                  <Icon className="h-4 w-4 text-cyan-500" />
                  {item.text}
                </span>
              );
              return item.href ? (
                <a key={item.text} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  {content}
                </a>
              ) : (
                <div key={item.text}>{content}</div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
            <button
              onClick={() => scrollToId("projects")}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-7 py-3 font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:-translate-y-1 hover:bg-cyan-600"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollToId("contact")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3 font-semibold text-slate-800 shadow-sm transition hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              Contact Me
              <Mail className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-slate-950 px-5 py-24 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="About" title="About Me" inverted />
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl shadow-black/20"
          >
            <p className="text-lg leading-9 text-slate-300">
              I am a software engineering student developing strong foundations
              in programming, databases, and system design. I enjoy turning
              practical problems into clean, reliable digital solutions and
              building applications that feel simple, responsive, and helpful
              for real users.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {["Problem Solving", "Clean Interfaces", "Reliable Support"].map((item) => (
                <div key={item} className="rounded-2xl bg-white/[0.06] p-5">
                  <CheckCircle2 className="mb-3 h-6 w-6 text-cyan-300" />
                  <p className="font-semibold">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mx-auto grid aspect-square w-full max-w-sm place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-slate-700 p-1 shadow-2xl shadow-cyan-950/40"
          >
            <div className="grid h-full w-full place-items-center rounded-[1rem] bg-slate-950">
              <Code2 className="h-24 w-24 text-cyan-300" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="bg-white px-5 py-24 lg:px-8 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Learning" title="Education & Certifications" />
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-5">
            {education.map((item, index) => (
              <motion.div
                key={item}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group relative rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:border-cyan-200 hover:bg-white hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-800"
              >
                <div className="flex gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cyan-100 text-cyan-600 dark:bg-cyan-950 dark:text-cyan-300">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                      {item}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="h-fit rounded-2xl border border-cyan-100 bg-cyan-50 p-7 shadow-xl shadow-cyan-100/70 dark:border-cyan-900/60 dark:bg-cyan-950/30 dark:shadow-none"
          >
            <div className="mb-6 flex items-center gap-3">
              <Award className="h-7 w-7 text-cyan-600 dark:text-cyan-300" />
              <h3 className="text-2xl font-bold text-slate-950 dark:text-white">
                Certifications
              </h3>
            </div>
            <div className="space-y-4">
              {certifications.map((item) => (
                <div key={item} className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-500" />
                  <p className="font-semibold text-slate-700 dark:text-slate-200">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="bg-slate-100 px-5 py-24 lg:px-8 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Work" title="Experience" />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-white bg-white p-8 shadow-2xl shadow-slate-200/70 dark:border-slate-800 dark:bg-slate-950 dark:shadow-black/20"
        >
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-cyan-500 text-white shadow-lg shadow-cyan-500/25">
                <BriefcaseBusiness className="h-8 w-8" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-slate-950 dark:text-white">
                IT Trainee
              </h3>
              <p className="mt-2 font-semibold text-slate-600 dark:text-slate-300">
                Regional Director of Health Services, Sri Lanka
              </p>
              <p className="mt-4 inline-flex rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-cyan-600 dark:bg-slate-900 dark:text-cyan-300">
                2024-2025 | 6 months
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {responsibilities.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="rounded-2xl border border-slate-100 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                    <Icon className="mb-4 h-6 w-6 text-cyan-500" />
                    <p className="leading-7 text-slate-600 dark:text-slate-300">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="bg-white px-5 py-24 lg:px-8 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Portfolio" title="Projects" />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="group relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl transition group-hover:bg-cyan-400/30" />
          <div className="relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="grid min-h-64 place-items-center rounded-2xl bg-white shadow-inner dark:bg-slate-950">
              <Laptop className="h-24 w-24 text-cyan-500" />
            </div>
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-cyan-500">
                HTML | CSS | JavaScript
              </p>
              <h3 className="text-3xl font-bold text-slate-950 dark:text-white">
                Frontend Shoe Store Website
              </h3>
              <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">
                Responsive e-commerce UI with modern design, product-focused
                layouts, and interactive frontend features built for smooth
                browsing across devices.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:-translate-y-1 hover:bg-cyan-600"
                >
                  Live Demo <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 transition hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  GitHub <GithubIcon className="h-4 w-6 text-xs" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="bg-slate-950 px-5 py-24 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Capabilities" title="Skills" inverted />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.category}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/10 transition hover:-translate-y-1 hover:bg-white/[0.07]"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-sm font-medium text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function LanguagesSection() {
  return (
    <section className="bg-white px-5 py-20 lg:px-8 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-lg dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-7 flex items-center gap-3">
            <Languages className="h-7 w-7 text-cyan-500" />
            <h2 className="text-3xl font-bold text-slate-950 dark:text-white">Languages</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {["English", "Tamil", "Sinhala"].map((language) => (
              <div key={language} className="rounded-2xl bg-white p-5 text-center font-bold text-slate-700 shadow-sm dark:bg-slate-950 dark:text-slate-200">
                {language}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-slate-100 px-5 py-24 lg:px-8 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Say Hello" title="Contact Me" />
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="rounded-2xl bg-slate-950 p-8 text-white shadow-2xl shadow-slate-300/70 dark:shadow-black/30"
          >
            <h3 className="text-2xl font-bold">Let us build something useful.</h3>
            <p className="mt-4 leading-8 text-slate-300">
              I am open to student projects, internship opportunities, and IT
              support collaborations.
            </p>
            <div className="mt-8 space-y-4">
              <a href="mailto:acmsaheeb@gmail.com" className="flex items-center gap-4 rounded-2xl bg-white/[0.06] p-4 transition hover:bg-white/[0.1]">
                <Mail className="h-5 w-5 text-cyan-300" />
                acmsaheeb@gmail.com
              </a>
              <a href="tel:+94785085489" className="flex items-center gap-4 rounded-2xl bg-white/[0.06] p-4 transition hover:bg-white/[0.1]">
                <Phone className="h-5 w-5 text-cyan-300" />
                +94 785085489
              </a>
              <a href="http://www.linkedin.com/in/sj-saheeb" target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-2xl bg-white/[0.06] p-4 transition hover:bg-white/[0.1]">
                <LinkedinIcon className="h-5 w-5 text-cyan-300" />
                LinkedIn Profile
              </a>
            </div>
          </motion.div>

          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            onSubmit={(event) => event.preventDefault()}
            className="rounded-2xl border border-white bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <input
                className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-cyan-400 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                placeholder="Name"
                type="text"
              />
              <input
                className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-cyan-400 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                placeholder="Email"
                type="email"
              />
            </div>
            <textarea
              className="mt-5 min-h-40 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-cyan-400 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              placeholder="Message"
            />
            <button
              type="submit"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-7 py-3 font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:-translate-y-1 hover:bg-cyan-600"
            >
              Send Message <Send className="h-4 w-4" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const wrapperClass = useMemo(() => (darkMode ? "dark" : ""), [darkMode]);

  return (
    <div className={wrapperClass}>
      <main className="min-h-screen scroll-smooth bg-white font-sans text-slate-900 antialiased dark:bg-slate-950">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <Hero />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <LanguagesSection />
        <Contact />
        <button
          onClick={() => scrollToId("home")}
          className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-cyan-500 text-white shadow-lg shadow-cyan-500/30 transition hover:-translate-y-1 hover:bg-cyan-600"
          aria-label="Back to top"
        >
          <ChevronUp className="h-5 w-5" />
        </button>
      </main>
    </div>
  );
}
