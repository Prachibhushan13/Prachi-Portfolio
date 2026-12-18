"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Phone,
  Rocket,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  Zap
} from "lucide-react";
import { useEffect, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  ["Start", "hero"],
  ["Player", "profile"],
  ["Missions", "missions"],
  ["Quests", "quests"],
  ["Powers", "power"],
  ["Badges", "achievements"],
  ["Portal", "portal"]
];

const rotatingLines = [
  "Building distributed backend & GenAI systems",
  "Engineering real-time CRDT editors & rate limiters",
  "Crafting LLM prompting & ATS scoring pipelines",
  "Working on AUTOSAR & SDV automotive solutions at LTTS"
];

const stats = [
  ["CGPA", "9.18"],
  ["Missions", "3 Roles"],
  ["Quests", "GenAI+Backend"],
  ["LeetCode", "300+ Solved"],
  ["Stack", "40+ Tech"]
];

const powers = [
  ["GenAI & LLMs", 95],
  ["Problem Solving (DSA)", 93],
  ["Backend Architecture", 91],
  ["Real-Time Systems", 89],
  ["Cloud & DevOps", 86],
  ["System Design", 85]
];

const experiences = [
  {
    company: "L&T Technology Services (LTTS)",
    role: "Software Development Intern",
    period: "Aug 2026 - Present",
    tag: "Automotive Mobility • SDV",
    details: [
      "Working on Automotive Mobility solutions within the Software Defined Vehicles (SDV) domain.",
      "Working with AUTOSAR concepts and software architecture for automotive embedded systems.",
      "Studying and contributing to AUTOSAR-based software development workflows, including layered architecture and ECU software configuration.",
      "Collaborating with the team on automotive software development activities and engineering tools."
    ],
    tech: ["SDV", "AUTOSAR", "Embedded Systems", "Layered Architecture", "ECU Configuration"]
  },
  {
    company: "Marichi Energy",
    role: "Software Engineer Intern",
    period: "Jun 2026 - Jul 2026",
    tag: "Backend & Blockchain • P2P Platform",
    details: [
      "Developed backend services and REST APIs for the P2P platform, enabling efficient data exchange and supporting 100+ user transactions.",
      "Implemented a Hyperledger Fabric-based permissioned ledger, enhancing secure transaction and audit logging for users.",
      "Developed backend modules with PostgreSQL integrations and implemented role-based access control, resulting in improved system efficiency and security for users."
    ],
    tech: ["REST APIs", "Hyperledger Fabric", "PostgreSQL", "RBAC", "P2P Platform"]
  },
  {
    company: "VaultOfCodes",
    role: "Web Development Intern",
    period: "Aug 2025 - Sep 2025",
    tag: "Web Engineering",
    details: [
      "Developed responsive web applications using HTML, CSS, JavaScript improving cross-device compatibility.",
      "Optimized UI performance, reducing page load time.",
      "Collaborated with team members to enhance UI/UX features, delivering scalable solutions that improved user engagement."
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "UI/UX Optimization", "Responsive Design"]
  }
];

const projects = [
  {
    name: "Distributed API Rate Limiter Service",
    subtitle: "High-Throughput Traffic Boss Fight",
    icon: Zap,
    repoUrl: "https://github.com/Prachibhushan13/RateLimiter",
    tech: ["Node.js", "Redis", "Lua", "Next.js", "SSE", "10K+ req/min"],
    details: [
      "Built a distributed rate limiting service in Node.js using Redis and Lua scripts supporting Token Bucket, Sliding Window and Fixed Window algorithms.",
      "Benchmarked multiple algorithms under concurrent load (10K+ requests/min) and analysed latency, throughput and burst handling.",
      "Developed a real-time monitoring dashboard using Next.js and SSE for traffic visualization."
    ]
  },
  {
    name: "ResumeIQ",
    subtitle: "AI Resume Analysis Platform",
    icon: Sparkles,
    repoUrl: "https://github.com/Prachibhushan13/ResumeAnalyzer",
    tech: ["LLMs", "Prompt Engineering", "ATS Scoring", "Backend APIs", "Few-Shot", "85% Accuracy"],
    details: [
      "Developed a GenAI-powered resume evaluation platform using LLM prompting techniques and backend APIs to analyze resume-job description compatibility.",
      "Designed an ATS-style scoring pipeline with categorized, keyword-level feedback, reaching 85% evaluation accuracy against manual benchmarks.",
      "Applied prompt-engineering techniques (few-shot examples, structured output constraints) to generate targeted, actionable resume improvement suggestions."
    ]
  },
  {
    name: "Real-Time Collaborative JSON Editor",
    subtitle: "CRDT-Based System",
    icon: Code2,
    repoUrl: "https://github.com/Prachibhushan13/Real-Time-Collaborative-JSON-Editor-CRDT-",
    tech: ["CRDT", "Socket.IO", "Nested JSON", "<100ms Sync", "99% Consistency"],
    details: [
      "Designed a CRDT-based collaborative editor supporting real-time edits across multiple clients (<100ms sync latency in local testing).",
      "Built a tree-structured CRDT model supporting nested JSON updates with deterministic, conflict-free merging.",
      "Integrated Socket.IO for real-time communication, achieving 99% state consistency across clients during concurrent edits."
    ]
  }
];

const skillGroups = [
  ["Languages", ["C++", "Python", "JavaScript", "TypeScript", "SQL"]],
  ["Backend", ["Node.js", "Express.js", "REST APIs", "JWT Authentication"]],
  ["Frontend", ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"]],
  ["Databases", ["PostgreSQL", "MongoDB", "Redis"]],
  ["Blockchain", ["Hyperledger Fabric", "Chaincode", "Hyperledger Fabric CA"]],
  ["Cloud & DevOps", ["Docker", "AWS", "Git", "GitHub", "CI/CD", "Jenkins"]],
  ["AI & GenAI", ["LLMs", "Prompt Engineering", "RAG", "MCP", "AI Agents", "LangChain", "LangGraph"]],
  ["Messaging & Real-Time Systems", ["Kafka", "Socket.IO", "Server-Sent Events (SSE)"]],
  ["Core Concepts", ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks", "Agile/Scrum"]]
];

const achievements = [
  {
    title: "AWS Solutions Architecture Job Simulation",
    subtitle: "Forage",
    desc: "Completed AWS Solutions Architecture Job Simulation (Forage)."
  },
  {
    title: "Google Streaming Analytics into BigQuery",
    subtitle: "Skill Badge",
    desc: "Google Streaming Analytics into BigQuery Skill Badge."
  },
  {
    title: "300+ LeetCode DSA Problems",
    subtitle: "Algorithmic Mastery",
    desc: "Successfully solved over 300 data structures and algorithms problems on LeetCode."
  },
  {
    title: "Database Management System",
    subtitle: "Udemy (Feb 2025)",
    desc: "Completed Database Management System certification on Udemy (Feb 2025)."
  },
  {
    title: "2nd Place — Prompt Engineering Competition",
    subtitle: "College-Level Award",
    desc: "Secured 2nd place in a college-level Prompt Engineering competition."
  },
  {
    title: "Hackathon Builder",
    subtitle: "Web Development & AI",
    desc: "Participated in multiple hackathons, developing projects across web development and AI domains."
  }
];

function useTypewriter(lines: string[]) {
  const [line, setLine] = useState(0);
  const [text, setText] = useState("");

  useEffect(() => {
    let index = 0;
    const typing = window.setInterval(() => {
      setText(lines[line].slice(0, index));
      index += 1;
      if (index > lines[line].length + 8) {
        window.clearInterval(typing);
        setLine((current) => (current + 1) % lines.length);
      }
    }, 70);
    return () => window.clearInterval(typing);
  }, [line, lines]);

  return text;
}

function LoadingGate() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setProgress((value) => {
        const next = Math.min(100, value + 10);
        if (next >= 100) {
          window.clearInterval(timer);
          window.setTimeout(() => setDone(true), 350);
        }
        return next;
      });
    }, 90);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div className="fixed inset-0 z-[100] grid place-items-center bg-[#05020b]" exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
          <div className="pixel-panel w-[min(620px,88vw)] p-7 text-center">
            <div className="cloud mx-auto mb-7" />
            <p className="pixel-small text-mint">XP: DEV LEVEL 09 • INITIALIZING</p>
            <h1 className="pixel-title mt-5 text-[clamp(2.4rem,8vw,5.3rem)] text-pink">PORTFOLIO</h1>
            <div className="mx-auto mt-6 h-5 max-w-md border-4 border-mint bg-black">
              <motion.div className="h-full bg-gradient-to-r from-mint via-pink to-yellow" style={{ width: `${progress}%` }} />
            </div>
            <p className="pixel-small mt-4 text-yellow">{progress}% loading character stats...</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CursorSpark() {
  useEffect(() => {
    const move = (event: MouseEvent) => {
      document.documentElement.style.setProperty("--mx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--my", `${event.clientY}px`);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="cursor-spark pointer-events-none fixed left-[var(--mx)] top-[var(--my)] z-50 hidden md:block" />
  );
}

function Section({ id, kicker, title, children }: { id: string; kicker: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <p className="pixel-small text-mint">{kicker}</p>
      <h2 className="pixel-heading mt-3 text-[clamp(2rem,6vw,4.7rem)] text-pink">{title}</h2>
      {children}
    </section>
  );
}

function WindowCard({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={`game-window gsap-reveal ${className}`} whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
      <div className="window-bar">
        <span>{title}</span>
        <span className="flex gap-1">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </motion.div>
  );
}

function FloatingDecor() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="cloud absolute left-[8%] top-20 animate-float" />
      <div className="cloud absolute right-[6%] top-[28rem] animate-float delay-200" />
      <div className="cloud absolute bottom-32 left-[3%] animate-float" />
      {Array.from({ length: 22 }, (_, i) => (
        <span key={i} className="pixel-star absolute text-yellow" style={{ left: `${(i * 17) % 96}%`, top: `${10 + ((i * 31) % 82)}%` }}>★</span>
      ))}
    </div>
  );
}

export default function Home() {
  const typed = useTypewriter(rotatingLines);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 130, damping: 24 });
  const [activeProject, setActiveProject] = useState<(typeof projects)[number] | null>(null);
  const [achievement, setAchievement] = useState(false);
  const [egg, setEgg] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusText, setStatusText] = useState("");

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    gsap.utils.toArray<HTMLElement>(".gsap-reveal").forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 44, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "steps(8)", scrollTrigger: { trigger: el, start: "top 84%" } }
      );
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "p") setEgg((value) => value + 1);
      if (event.key.toLowerCase() === "x") setAchievement(true);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (egg >= 5) {
      setAchievement(true);
      setEgg(0);
    }
  }, [egg]);

  return (
    <main className="pixel-world min-h-screen overflow-hidden text-white">
      <LoadingGate />
      <CursorSpark />
      <FloatingDecor />
      <motion.div className="fixed left-0 top-0 z-50 h-2 origin-left bg-gradient-to-r from-mint via-pink to-yellow" style={{ scaleX }} />

      <nav className="fixed bottom-0 left-0 z-40 flex w-full overflow-hidden border-y-4 border-mint bg-blue py-2 text-yellow shadow-pixel">
        <motion.div className="flex min-w-max gap-8 px-4 pixel-small" animate={{ x: ["0%", "-50%"] }} transition={{ repeat: Infinity, duration: 22, ease: "linear" }}>
          {[...navItems, ...navItems, ...navItems].map(([label, id], index) => (
            <a key={`${label}-${index}`} href={`#${id}`} className="whitespace-nowrap hover:text-pink">★ {label}</a>
          ))}
        </motion.div>
      </nav>

      <section id="hero" className="relative z-10 grid min-h-screen place-items-center px-4 pb-24 pt-16">
        <div className="absolute left-6 top-8 hidden items-center gap-2 pixel-small text-mint md:flex">XP: AI & BACKEND DEV • CGPA 9.18</div>
        <div className="absolute right-6 top-8 hidden items-center gap-2 pixel-small text-pink md:flex">♡ <span className="h-3 w-20 border-2 border-white bg-gradient-to-r from-mint to-pink" /> PLAYER 01</div>

        <motion.div className="title-frame relative w-full max-w-5xl px-5 py-14 text-center sm:px-10" initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.55 }}>
          <p className="pixel-heading text-[clamp(1.9rem,6vw,4rem)] text-mint">PORTFOLIO</p>
          <h1 className="pixel-title mt-3 text-[clamp(3rem,12vw,8.8rem)] leading-none text-pink">Prachi<br className="sm:hidden" /> Bhushan</h1>
          <p className="mx-auto mt-5 max-w-3xl text-base text-white sm:text-xl font-medium">Software Development Intern @ LTTS • GenAI & Distributed Systems Engineer</p>
          <p className="pixel-small mx-auto mt-6 min-h-7 max-w-4xl text-mint">{typed}<span className="text-yellow">_</span></p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {stats.map(([label, value]) => (
              <div key={label} className="border-2 border-mint bg-black/60 px-4 py-2 text-center shadow-pixel">
                <p className="text-xs text-mint font-bold">{label}</p>
                <p className="text-lg font-extrabold text-pink">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#profile" className="start-button inline-flex items-center gap-3 px-6 py-3 text-xl text-white">
              <Rocket className="h-5 w-5" /> START QUEST
            </a>
            <a href="mailto:prachibhushan.89@gmail.com" className="start-button inline-flex items-center gap-3 px-6 py-3 text-xl text-white bg-pink border-white">
              <Mail className="h-5 w-5" /> CONTACT ME
            </a>
          </div>
        </motion.div>

        <div className="scene-floor absolute bottom-12 left-0 right-0 z-10 h-12 border-y-4 border-mint bg-blue" />
        <motion.div className="pixel-character absolute bottom-24 left-[7%] z-20" animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} />
        <motion.div className="pixel-cat absolute bottom-24 right-[12%] z-20" animate={{ x: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 2.2 }} />
        <div className="pixel-tree absolute bottom-24 right-[2%] z-10 hidden sm:block" />
      </section>

      <Section id="profile" kicker="Level 01" title="Meet The Player">
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[.78fr_1.22fr]">
          <div className="relative mx-auto w-full max-w-xl">
            <div className="console">
              <div className="console-screen">
                <div className="profile-avatar" aria-label="Pixel avatar of Prachi Bhushan" />
                <span className="absolute left-3 top-3 text-3xl text-yellow">★</span>
                <span className="absolute bottom-4 right-5 text-3xl text-yellow">★</span>
              </div>
              <div className="console-pad" />
              <div className="console-buttons">
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <WindowCard title="Summary Dossier" className="lg:col-span-2">
              <h3 className="pixel-small text-pink">Player: Prachi Bhushan</h3>
              <p className="mt-4 text-sm leading-7 text-[#2a1029]">
                Computer Science undergraduate with internship experience building backend services, REST APIs, distributed systems, and GenAI applications using Node.js, Python, PostgreSQL, Redis, and AWS. Experienced in designing real-time systems, API infrastructure, and LLM-powered applications.
              </p>
            </WindowCard>

            <WindowCard title="Education & Status">
              <div className="flex items-center gap-2 text-pink font-bold text-sm">
                <GraduationCap className="h-5 w-5 text-mint" />
                <span>Bachelor of Engineering in Computer Science</span>
              </div>
              <p className="mt-2 text-xs leading-5 text-[#2a1029] font-medium">JSS Academy Of Technical Education Bangalore</p>
              <p className="text-xs text-[#522950] mt-1">Sep 2023 - Jul 2027</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="mini-chip">CGPA: 9.18 / 10.00</span>
              </div>
            </WindowCard>

            <WindowCard title="Stats Master">
              <div className="space-y-3">
                {powers.map(([label, value]) => (
                  <div key={label}>
                    <div className="mb-1 flex justify-between text-xs text-[#2a1029] font-bold"><span>{label}</span><span>{value}%</span></div>
                    <div className="h-3 border-2 border-[#2a1029] bg-white">
                      <motion.div className="h-full bg-gradient-to-r from-mint to-pink" initial={{ width: 0 }} whileInView={{ width: `${value}%` }} viewport={{ once: true }} transition={{ duration: 0.8 }} />
                    </div>
                  </div>
                ))}
              </div>
            </WindowCard>
          </div>
        </div>
      </Section>

      <Section id="missions" kicker="Level 02" title="Work Experience">
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {experiences.map((exp, idx) => (
            <WindowCard key={exp.company} title={`Mission 0${idx + 1} • ${exp.company}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#4a2448]/20 pb-3">
                <div>
                  <h3 className="pixel-small text-pink flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-mint inline" /> {exp.role}
                  </h3>
                  <p className="text-xs text-[#2a1029] font-bold mt-1">{exp.company}</p>
                </div>
                <span className="badge">{exp.period}</span>
              </div>
              <p className="mt-3 text-xs text-mint bg-[#211333] px-3 py-1 font-mono rounded w-fit">{exp.tag}</p>
              <ul className="mt-4 space-y-2 text-xs leading-5 text-[#2a1029]">
                {exp.details.map((detail, dIdx) => (
                  <li key={dIdx} className="flex items-start gap-2">
                    <Star className="h-3.5 w-3.5 text-yellow shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#4a2448]/20 pt-3">
                {exp.tech.map((t) => (
                  <span key={t} className="mini-chip">{t}</span>
                ))}
              </div>
            </WindowCard>
          ))}
        </div>
      </Section>

      <Section id="quests" kicker="Level 03" title="Featured Projects">
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div key={project.name} className="quest-card gsap-reveal text-left flex flex-col justify-between" whileHover={{ y: -12, rotate: index === 1 ? 0 : index % 2 === 0 ? -1.5 : 1.5 }}>
                <div>
                  <div className="window-bar">
                    <span>Quest 0{index + 1}</span>
                    <span>ACTIVE</span>
                  </div>
                  <button className="block w-full p-5 text-left" onClick={() => setActiveProject(project)}>
                    <Icon className="mb-4 h-8 w-8 text-mint" />
                    <h3 className="pixel-small text-pink">{project.name}</h3>
                    <p className="mt-2 text-xs text-[#2a1029] font-medium">{project.subtitle}</p>
                    <p className="mt-3 text-xs line-clamp-3 text-[#3a1d39] leading-relaxed">
                      {project.details[0]}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => <span key={tech} className="badge">{tech}</span>)}
                    </div>
                  </button>
                </div>
                <div className="px-5 pb-5">
                  <a href={project.repoUrl} target="_blank" rel="noreferrer" className="repo-link inline-flex items-center gap-2 text-xs">
                    <Github className="h-4 w-4" /> GitHub Repository <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Section>

      <Section id="power" kicker="Level 04" title="Skill Arsenal">
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(([group, skills], index) => (
            <SkillWindow key={group as string} group={group as string} skills={skills as string[]} index={index} />
          ))}
        </div>
      </Section>

      <Section id="achievements" kicker="Level 05" title="Certifications & Trophies">
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item) => (
            <WindowCard key={item.title} title="Trophy Unlocked">
              <div className="flex items-start gap-3">
                <Trophy className="h-7 w-7 text-yellow shrink-0 mt-1" />
                <div>
                  <h3 className="pixel-small text-pink">{item.title}</h3>
                  <p className="text-xs text-mint bg-[#211333] px-2 py-0.5 font-mono inline-block mt-1">{item.subtitle}</p>
                  <p className="mt-3 text-xs leading-5 text-[#2a1029]">{item.desc}</p>
                </div>
              </div>
            </WindowCard>
          ))}
        </div>
      </Section>

      <Section id="portal" kicker="Final Level" title="Send A Signal">
        <div className="mt-10 grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
          <WindowCard title="Contact Menu">
            <h3 className="pixel-small text-pink">Ready to build distributed systems & GenAI solutions.</h3>
            <p className="mt-3 text-xs text-[#2a1029] leading-relaxed">
              Feel free to reach out for opportunities, backend engineering roles, AI system design, or tech collaborations!
            </p>
            <div className="contact-links mt-6 grid gap-3 text-[#2a1029] text-xs">
              <a href="mailto:prachibhushan.89@gmail.com" className="flex items-center gap-3 hover:text-pink font-semibold">
                <Mail className="h-4 w-4 text-pink" /> prachibhushan.89@gmail.com
              </a>
              <a href="tel:9504377775" className="flex items-center gap-3 hover:text-pink font-semibold">
                <Phone className="h-4 w-4 text-pink" /> 9504377775
              </a>
              <a href="https://www.linkedin.com/in/prachi-bhushan-46a452313/" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-pink font-semibold">
                <Linkedin className="h-4 w-4 text-pink" /> LinkedIn Profile
              </a>
              <a href="https://github.com/Prachibhushan13" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-pink font-semibold">
                <Github className="h-4 w-4 text-pink" /> GitHub @Prachibhushan13
              </a>
              <a href="https://leetcode.com/u/prachibhushan13/" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-pink font-semibold">
                <Code2 className="h-4 w-4 text-pink" /> LeetCode @prachibhushan13
              </a>
            </div>
          </WindowCard>

          <WindowCard title="Message Terminal">
            <form className="grid gap-4" onSubmit={async (event) => {
              event.preventDefault();
              setFormStatus("submitting");
              setStatusText("Transmitting signal...");
              try {
                const res = await fetch("/api/contact", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(formData)
                });
                const data = await res.json();
                if (res.ok && data.success) {
                  setFormStatus("success");
                  setStatusText("Signal transmitted! Your message has been received.");
                  setFormData({ name: "", email: "", message: "" });
                  setAchievement(true);
                } else {
                  setFormStatus("error");
                  setStatusText(data.error || "Failed to transmit message.");
                }
              } catch {
                setFormStatus("error");
                setStatusText("Connection error. Could not transmit your message.");
              }
            }}>
              <input aria-label="Name" placeholder="PLAYER NAME" className="terminal-input" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
              <input aria-label="Email" placeholder="SIGNAL ADDRESS" type="email" className="terminal-input" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
              <textarea aria-label="Message" placeholder="TRANSMIT YOUR MESSAGE OR BRIEF" rows={5} className="terminal-input resize-none" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required />
              
              {statusText && (
                <div className={`p-3 text-xs font-mono font-bold border-2 rounded ${formStatus === "success" ? "border-mint bg-mint/10 text-mint" : formStatus === "error" ? "border-pink bg-pink/10 text-pink" : "border-yellow bg-yellow/10 text-yellow"}`}>
                  {statusText}
                </div>
              )}

              <button disabled={formStatus === "submitting"} className="start-button inline-flex items-center justify-center gap-3 px-6 py-4 text-white disabled:opacity-50">
                <Send className="h-5 w-5" /> {formStatus === "submitting" ? "TRANSMITTING..." : "TRANSMIT SIGNAL"}
              </button>
            </form>
          </WindowCard>
        </div>
      </Section>

      <motion.button className="assistant-orb fixed bottom-16 left-5 z-50 grid h-16 w-16 place-items-center border-4 border-mint bg-pink text-white shadow-pixel" whileHover={{ y: -8 }} title="Press P five times or click here" onClick={() => setAchievement(true)}>
        <Sparkles className="h-8 w-8" />
      </motion.button>

      <AnimatePresence>
        {achievement && (
          <motion.div className="achievement-pop fixed right-4 top-16 z-[80] w-[min(370px,90vw)]" initial={{ x: 420, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 420, opacity: 0 }} onAnimationComplete={() => window.setTimeout(() => setAchievement(false), 2200)}>
            <div className="window-bar"><span>Achievement</span><span>NEW</span></div>
            <div className="p-4">
              <p className="pixel-small text-pink">Unlocked!</p>
              <p className="mt-2 text-sm text-[#2a1029]">Secret arcade interaction discovered. XP +918.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeProject && (
          <motion.div className="fixed inset-0 z-[90] grid place-items-center bg-black/80 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveProject(null)}>
            <motion.div className="game-window max-w-2xl" initial={{ scale: 0.85, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.85, y: 24 }} onClick={(event) => event.stopPropagation()}>
              <div className="window-bar"><span>Quest Dossier</span><span>LVL UP</span></div>
              <div className="p-5">
                <h3 className="pixel-heading text-3xl text-pink">{activeProject.name}</h3>
                <p className="mt-2 text-sm text-[#2a1029] font-semibold">{activeProject.subtitle}</p>
                <div className="mt-5 space-y-3 text-sm leading-6 text-[#2a1029]">
                  {activeProject.details.map((detail) => (
                    <p key={detail} className="flex items-start gap-2">
                      <Star className="h-4 w-4 text-yellow shrink-0 mt-1" />
                      <span>{detail}</span>
                    </p>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {activeProject.tech.map((tech) => <span key={tech} className="badge">{tech}</span>)}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={activeProject.repoUrl} target="_blank" rel="noreferrer" className="start-button inline-flex items-center gap-2 px-5 py-3 text-white">
                    <Github className="h-4 w-4" /> Open Repository <ExternalLink className="h-4 w-4" />
                  </a>
                  <button className="start-button px-5 py-3 text-white bg-pink" onClick={() => setActiveProject(null)}>Close</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function SkillWindow({ group, skills, index }: { group: string; skills: string[]; index: number }) {
  const Icon = [BookOpen, Database, Zap, Code2, ShieldCheck, Award][index % 6];

  return (
    <WindowCard title={group}>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, skillIndex) => (
          <motion.span key={skill} className="power-node" whileHover={{ scale: 1.08, rotate: skillIndex % 2 ? 1 : -1 }}>
            {skill}
          </motion.span>
        ))}
      </div>
      <div className="mt-5 flex gap-2 text-[#2a1029] items-center">
        <Icon className="h-4 w-4 text-pink" />
        <span className="text-xs font-semibold">Unlocked skill node</span>
      </div>
    </WindowCard>
  );
}

