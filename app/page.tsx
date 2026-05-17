"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  Award,
  BookOpen,
  Code2,
  Database,
  Github,
  ExternalLink,
  Linkedin,
  Mail,
  Rocket,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Waves,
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
  ["Portal", "portal"]
];

const rotatingLines = [
  "Building AI-powered systems",
  "Creating futuristic web experiences",
  "Engineering scalable backend systems",
  "Exploring GenAI & automation"
];

const stats = [
  ["CGPA", "9.09"],
  ["GenAI", "Projects"],
  ["Internship", "Unlocked"],
  ["Stack", "30+"],
  ["Mode", "DSA+"]
];

const powers = [
  ["Intelligence", 94],
  ["Problem Solving", 92],
  ["Backend Engineering", 88],
  ["AI Integration", 91],
  ["Creativity", 90],
  ["System Design", 84]
];

const projects = [
  {
    name: "ResumeIQ",
    subtitle: "GenAI Resume Analyzer",
    icon: Sparkles,
    repoUrl: "https://github.com/Prachibhushan13/ResumeAnalyzer",
    tech: ["LLMs", "Prompting", "PDF Parsing", "Backend APIs", "ATS Scoring"],
    details: [
      "GenAI-powered resume evaluation platform using LLM prompting techniques.",
      "ATS-style scoring pipeline for resume-job description compatibility.",
      "Keyword analysis, categorized feedback, and AI-generated next steps."
    ]
  },
  {
    name: "Distributed API Rate Limiter",
    subtitle: "Traffic Boss Fight",
    icon: Zap,
    repoUrl: "https://github.com/Prachibhushan13/RateLimiter",
    tech: ["Node.js", "Redis", "Lua", "SSE", "10K+ req/min"],
    details: [
      "Built with Node.js, Redis, and Lua scripts for atomic request control.",
      "Implemented Token Bucket, Sliding Window, and Fixed Window algorithms.",
      "Real-time monitoring dashboard with SSE live traffic visualization."
    ]
  },
  {
    name: "Collaborative JSON Editor",
    subtitle: "CRDT Co-op Mode",
    icon: Code2,
    repoUrl: "https://github.com/Prachibhushan13/Real-Time-Collaborative-JSON-Editor-CRDT-",
    tech: ["CRDT", "Socket.IO", "Nested JSON", "<100ms Sync", "99% Consistency"],
    details: [
      "Real-time collaborative editing with CRDT-based architecture.",
      "Deterministic merging for nested JSON state.",
      "Designed around fast Socket.IO sync and high consistency targets."
    ]
  },
  {
    name: "AquaMind",
    subtitle: "AI Water Intelligence Quest",
    icon: Waves,
    repoUrl: "https://github.com/Prachibhushan13/AquaMind",
    tech: ["AI", "Water Tech", "Analytics", "Automation", "Smart UI"],
    details: [
      "AI-inspired water intelligence project built around smart analysis and user-friendly workflows.",
      "Designed as a practical system for turning water-related data into clearer insights.",
      "Combines clean frontend experience with automation-focused engineering."
    ]
  },
  {
    name: "DeepFake Detection System",
    subtitle: "AI Truth Scanner",
    icon: ShieldCheck,
    repoUrl: "https://github.com/Prachibhushan13/AI-based-Deepfake-Detection-system",
    tech: ["AI", "Deep Learning", "Detection", "Computer Vision", "Security"],
    details: [
      "AI-based system focused on detecting manipulated or synthetic media.",
      "Built as a security-oriented project for identifying deepfake patterns.",
      "Showcases applied machine learning thinking for real-world trust and safety."
    ]
  }
];

const skillGroups = [
  ["Languages", ["C++", "JavaScript", "Python", "Java"]],
  ["Frontend", ["React", "HTML", "CSS"]],
  ["AI & Automation", ["GPT", "Gemini", "Prompt Engineering", "RAG", "AI-assisted workflows"]],
  ["AI Frameworks", ["LangChain", "Hugging Face", "OpenAI APIs"]],
  ["Backend", ["Node.js", "Express.js", "REST APIs", "Automation scripting"]],
  ["Databases", ["SQL", "MongoDB"]],
  ["Systems", ["Redis", "Kafka"]],
  ["Tools", ["AWS", "Git", "Socket.IO"]],
  ["Core Concepts", ["DSA", "OOP", "OS", "Computer Networks"]]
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
            <p className="pixel-small text-mint">XP: UI/UX LEVEL 03</p>
            <h1 className="pixel-title mt-5 text-[clamp(2.4rem,8vw,5.3rem)] text-pink">PORTFOLIO</h1>
            <div className="mx-auto mt-6 h-5 max-w-md border-4 border-mint bg-black">
              <motion.div className="h-full bg-gradient-to-r from-mint via-pink to-yellow" style={{ width: `${progress}%` }} />
            </div>
            <p className="pixel-small mt-4 text-yellow">{progress}% loading...</p>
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
        <div className="absolute left-6 top-8 hidden items-center gap-2 pixel-small text-mint md:flex">XP: AI DEV LEVEL 09</div>
        <div className="absolute right-6 top-8 hidden items-center gap-2 pixel-small text-pink md:flex">♡ <span className="h-3 w-20 border-2 border-white bg-gradient-to-r from-mint to-pink" /> PLAYER 01</div>

        <motion.div className="title-frame relative w-full max-w-5xl px-5 py-14 text-center sm:px-10" initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.55 }}>
          <p className="pixel-heading text-[clamp(1.9rem,6vw,4rem)] text-mint">2026</p>
          <h1 className="pixel-title mt-3 text-[clamp(3rem,12vw,8.8rem)] leading-none text-pink">Prachi<br className="sm:hidden" /> Bhushan</h1>
          <p className="mx-auto mt-5 max-w-3xl text-base text-white sm:text-xl">AI Engineer • Full Stack Developer • Automation Builder</p>
          <p className="pixel-small mx-auto mt-6 min-h-7 max-w-4xl text-mint">{typed}<span className="text-yellow">_</span></p>
          <a href="#profile" className="start-button mt-8 inline-flex items-center gap-3 px-6 py-3 text-xl text-white">
            <Rocket className="h-5 w-5" /> START
          </a>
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
            <WindowCard title="Hello !!" className="lg:col-span-2">
              <h3 className="pixel-small text-pink">Player: Prachi Bhushan</h3>
              <p className="mt-4 text-sm leading-7 text-[#2a1029]">
                Computer Science undergraduate at JSS Academy Of Technical Education Bangalore, 2023-2027, with CGPA 9.09. Strong in Python, JavaScript, full-stack development, GenAI projects, LLM prompting, backend APIs, scalable systems, and real-world AI automation workflows.
              </p>
            </WindowCard>
            <WindowCard title="Training Log">
              <p className="clean-label">B.Tech CSE</p>
              <p className="mt-4 text-sm leading-6 text-[#2a1029]">JSS Academy Of Technical Education Bangalore</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="mini-chip">2023-27</span>
                <span className="mini-chip">CGPA 9.09</span>
              </div>
            </WindowCard>
            <WindowCard title="Stats Master">
              <div className="space-y-4">
                {powers.map(([label, value]) => (
                  <div key={label}>
                    <div className="mb-1 flex justify-between text-xs text-[#2a1029]"><span>{label}</span><span>{value}%</span></div>
                    <div className="h-4 border-2 border-[#2a1029] bg-white">
                      <motion.div className="h-full bg-gradient-to-r from-mint to-pink" initial={{ width: 0 }} whileInView={{ width: `${value}%` }} viewport={{ once: true }} transition={{ duration: 0.8 }} />
                    </div>
                  </div>
                ))}
              </div>
            </WindowCard>
          </div>
        </div>
      </Section>

      <Section id="missions" kicker="Missions" title="Mission 02">
        <div className="mt-10 grid gap-5 lg:grid-cols-[.75fr_1.25fr]">
          <WindowCard title="Mission Brief">
            <p className="pixel-small text-pink">VaultOfCodes</p>
            <p className="mt-2 text-sm text-[#2a1029]">Web Development Intern • Aug 2025 - Sep 2025</p>
            <div className="coin-row mt-5"><span /> <span /> <span /> <span /></div>
          </WindowCard>
          <WindowCard title="Achievements Earned">
            <div className="grid gap-3 md:grid-cols-2">
              {["Developed responsive web applications using HTML, CSS, JavaScript", "Improved cross-device compatibility", "Optimized UI performance reducing load times by 40%", "Collaborated with teams to improve UI/UX and scalability"].map((item, index) => (
                <motion.div key={item} className="mission-tile" whileHover={{ y: -8 }}>
                  <Star className="h-5 w-5 text-yellow" />
                  <p>{item}</p>
                  <span>XP +{(index + 2) * 120}</span>
                </motion.div>
              ))}
            </div>
          </WindowCard>
        </div>
      </Section>

      <Section id="quests" kicker="Quests" title="Project Levels">
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div key={project.name} className="quest-card gsap-reveal text-left" whileHover={{ y: -12, rotate: index === 1 ? 0 : index === 0 ? -1.5 : 1.5 }}>
                <div className="window-bar">
                  <span>Quest 0{index + 1}</span>
                  <span>OPEN</span>
                </div>
                <button className="block w-full p-5 text-left" onClick={() => setActiveProject(project)}>
                  <Icon className="mb-4 h-8 w-8 text-mint" />
                  <h3 className="pixel-small text-pink">{project.name}</h3>
                  <p className="mt-3 text-sm text-[#2a1029]">{project.subtitle}</p>
                  <div className="mock-game mt-5">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => <span key={tech} className="badge">{tech}</span>)}
                  </div>
                </button>
                <div className="px-5 pb-5">
                  <a href={project.repoUrl} target="_blank" rel="noreferrer" className="repo-link inline-flex items-center gap-2">
                    <Github className="h-4 w-4" /> GitHub Repo
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Section>

      <Section id="power" kicker="Power System" title="Weapons Mastery">
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(([group, skills], index) => (
            <SkillWindow key={group as string} group={group as string} skills={skills as string[]} index={index} />
          ))}
        </div>
      </Section>

      <Section id="portal" kicker="Final Portal" title="Send A Signal">
        <div className="mt-10 grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
          <WindowCard title="Contact Menu">
            <h3 className="pixel-small text-pink">Ready to build the future with AI & scalable systems.</h3>
            <div className="contact-links mt-6 grid gap-3 text-[#2a1029]">
              <a href="mailto:prachibhushan.89@gmail.com" className="flex items-center gap-3 hover:text-pink"><Mail /> prachibhushan.89@gmail.com</a>
              <a href="https://www.linkedin.com/in/prachi-bhushan-46a452313/" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-pink"><Linkedin /> LinkedIn</a>
              <a href="https://github.com/Prachibhushan13" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-pink"><Github /> GitHub</a>
              <a href="https://leetcode.com/u/prachibhushan13/" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-pink"><Code2 /> LeetCode</a>
            </div>
          </WindowCard>
          <WindowCard title="Message Terminal">
            <form className="grid gap-4" onSubmit={(event) => { event.preventDefault(); setAchievement(true); }}>
              <input aria-label="Name" placeholder="PLAYER NAME" className="terminal-input" />
              <input aria-label="Email" placeholder="SIGNAL ADDRESS" type="email" className="terminal-input" />
              <textarea aria-label="Message" placeholder="MISSION BRIEF" rows={5} className="terminal-input resize-none" />
              <button className="start-button inline-flex items-center justify-center gap-3 px-6 py-4 text-white">
                <Send className="h-5 w-5" /> Transmit
              </button>
            </form>
          </WindowCard>
        </div>
      </Section>

      <motion.button className="assistant-orb fixed bottom-16 left-5 z-50 grid h-16 w-16 place-items-center border-4 border-mint bg-pink text-white shadow-pixel" whileHover={{ y: -8 }} title="Press P five times" onClick={() => setAchievement(true)}>
        <Sparkles className="h-8 w-8" />
      </motion.button>

      <AnimatePresence>
        {achievement && (
          <motion.div className="achievement-pop fixed right-4 top-16 z-[80] w-[min(370px,90vw)]" initial={{ x: 420, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 420, opacity: 0 }} onAnimationComplete={() => window.setTimeout(() => setAchievement(false), 2200)}>
            <div className="window-bar"><span>Achievement</span><span>NEW</span></div>
            <div className="p-4">
              <p className="pixel-small text-pink">Unlocked!</p>
              <p className="mt-2 text-sm text-[#2a1029]">Secret arcade interaction discovered. XP +909.</p>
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
                <p className="mt-2 text-sm text-[#2a1029]">{activeProject.subtitle}</p>
                <div className="mt-5 space-y-3 text-sm leading-6 text-[#2a1029]">
                  {activeProject.details.map((detail) => <p key={detail}>★ {detail}</p>)}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {activeProject.tech.map((tech) => <span key={tech} className="badge">{tech}</span>)}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={activeProject.repoUrl} target="_blank" rel="noreferrer" className="start-button inline-flex items-center gap-2 px-5 py-3 text-white">
                    <Github className="h-4 w-4" /> Open Repo <ExternalLink className="h-4 w-4" />
                  </a>
                  <button className="start-button px-5 py-3 text-white" onClick={() => setActiveProject(null)}>Close</button>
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
  const Icon = [BookOpen, Database, Zap][index % 3];

  return (
    <WindowCard title={group}>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, skillIndex) => (
          <motion.span key={skill} className="power-node" whileHover={{ scale: 1.08, rotate: skillIndex % 2 ? 1 : -1 }}>
            {skill}
          </motion.span>
        ))}
      </div>
      <div className="mt-5 flex gap-2 text-[#2a1029]">
        <Icon className="h-5 w-5" />
        <span className="text-xs">Unlocked ability cluster</span>
      </div>
    </WindowCard>
  );
}
