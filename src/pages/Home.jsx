
import React, { useState } from "react";
import { motion } from "framer-motion";
import Skills from "../components/Skills.jsx";
import ShapeGrid from "../components/ShapeGrid.jsx";

import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  ArrowRight,
  Code2,
  Menu,
  X,
  ExternalLink,
  Sparkles,
  ChevronDown,
  Terminal,
  Layers,
  Database,
  Globe,
  Send,
  Cpu,
  Zap,
} from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A modern online shopping experience with product management, cart functionality and responsive design.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900",
    tech: ["React", "Node.js", "MongoDB"],
    number: "01",
    demo: "https://realecom-nine.vercel.app/",
    github: "https://github.com/",
  },
  {
    title: "Analytics Dashboard",
    description:
      "A professional dashboard featuring data visualization, analytics and interactive management tools.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900",
    tech: ["React", "JavaScript", "CSS"],
    number: "02",
    demo: "https://example.com",
    github: "https://github.com/",
  },
  {
    title: "Weather Application",
    description:
      "A beautiful weather application with live weather information and a clean user interface.",
    image:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=900",
    tech: ["React", "API", "CSS"],
    number: "03",
    demo: "https://example.com",
    github: "https://github.com/",
  },
  {
    title: "Task Manager",
    description:
      "A productivity application to organize tasks, manage projects and track daily progress.",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=900",
    tech: ["React", "Express", "MongoDB"],
    number: "04",
    demo: "https://example.com",
    github: "https://github.com/",
  },
  {
    title: "Creative Blog",
    description:
      "A modern blogging platform with elegant typography and a responsive reading experience.",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=900",
    tech: ["React", "Node.js", "MongoDB"],
    number: "05",
    demo: "https://example.com",
    github: "https://github.com/",
  },
  {
    title: "Portfolio Website",
    description:
      "A premium personal portfolio featuring interactive elements and beautiful animations.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900",
    tech: ["React", "Tailwind", "Framer Motion"],
    number: "06",
    demo: "https://example.com",
    github: "https://github.com/",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const Reveal = ({ children, className = "", delay = 0 }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.15 }}
    transition={{ delay }}
    className={className}
  >
    {children}
  </motion.div>
);

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const email = "aezzahi077@gmail.com";
  const github = "https://github.com/ACHRAFezzahi";
  const linkedin = "https://www.linkedin.com/in/achraf-ezzahi/";

  const navigation = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio message from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    
    <div className="min-h-screen bg-[#080b14] text-white overflow-hidden selection:bg-blue-500/30">

      <style>{`
      
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');

        * {
          font-family: 'Space Grotesk', sans-serif;
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background: #080b14;
        }

        .gradient-text {
          background: linear-gradient(110deg, #60a5fa, #a78bfa, #818cf8);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .gradient-bg {
          background: linear-gradient(135deg, #2563eb, #7c3aed);
        }

        .glass {
          background: rgba(255,255,255,0.035);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.09);
        }

        .glow {
          box-shadow: 0 0 80px rgba(59,130,246,0.12);
        }

        .card-3d {
          transform-style: preserve-3d;
          transition: transform 0.4s ease, border-color 0.4s ease,
                      box-shadow 0.4s ease;
        }

        .card-3d:hover {
          transform: perspective(1000px) rotateX(4deg) rotateY(-4deg) translateY(-8px);
          border-color: rgba(96,165,250,0.5);
          box-shadow: 0 25px 60px rgba(37,99,235,0.12);
        }

        .floating {
          animation: floating 5s ease-in-out infinite;
        }

        .floating-slow {
          animation: floating 7s ease-in-out infinite;
        }

        @keyframes floating {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-16px); }
        }

        .grid-bg {
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 55px 55px;
        }

        .section-container {
          width: min(1180px, 90%);
          margin: auto;
        }

        .section-space {
          padding-top: 110px;
          padding-bottom: 110px;
        }

        .outline-text {
          -webkit-text-stroke: 1px rgba(255,255,255,0.2);
          color: transparent;
        }

        input, textarea {
          color-scheme: dark;
        }

        @media(max-width: 768px) {
          .section-space {
            padding-top: 75px;
            padding-bottom: 75px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* NAVBAR */}

      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-[#080b14]/85 backdrop-blur-xl">
        <div className="section-container h-20 flex items-center justify-between">

          <a href="#home" className="text-xl md:text-2xl font-bold tracking-tight">
            Achraf<span className="gradient-text"> Ezzahi.</span>
          </a>

          <div className="hidden md:flex items-center gap-9">
            {navigation.map(([name, href]) => (
              <a
                key={name}
                href={href}
                className="text-sm text-gray-400 hover:text-white transition"
              >
                {name}
              </a>
            ))}

            <a
              href="#contact"
              className="gradient-bg px-5 py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 transition"
            >
              Let's Talk <ArrowUpRight size={15} className="inline ml-1" />
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 glass rounded-xl"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden glass border-t border-white/10 p-6 space-y-5">
            {navigation.map(([name, href]) => (
              <a
                key={name}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block text-gray-300 hover:text-blue-400"
              >
                {name}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}

      <section
        id="home"
        className="relative min-h-screen flex items-center pt-24 grid-bg"
      >
        <ShapeGrid
          shape="square"
          direction="diagonal"
          lineColor="#2a2734"
          hoverColor="#ffffff"
          hoverFillColor="#ffffff"
          fillOpacity={0.15}
          cellSize={40}
          speed={0.5}
          tiltX={0}
          tiltY={0}
          rainbow={false}
          lineWidth={1}
          radius={1.5}
          trail={0.6}
          glow={0.35}
          twinkle={0}
          fade={1}
          clickCascade
          intro
          className="inset-0 z-0 h-full w-full"
          style={{ position: "absolute" }}
        />
        <div className="absolute top-20 left-[-150px] w-[400px] h-[400px] bg-blue-600/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-[-150px] w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-[120px]" />

        <div className="section-container grid lg:grid-cols-2 gap-14 items-center py-20 relative z-10">

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 glass rounded-full px-4 py-2 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs sm:text-sm text-gray-300">
                Available for new opportunities
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-blue-400 font-semibold tracking-[0.2em] text-sm uppercase mb-5"
            >
              Hello, World! <span className="text-white">👋</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl sm:text-6xl lg:text-[76px] font-bold leading-[1.12] tracking-tight"
            >
              Hi, I'm
              <br />
              <span className="gradient-text">Achraf Ezzahi</span>
              <span className="text-blue-400">.</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl sm:text-3xl font-semibold mt-6 text-gray-200"
            >
              Full Stack Developer
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-gray-400 text-base md:text-lg leading-8 mt-6 max-w-xl"
            >
              I craft modern digital experiences by combining creative
              frontend design with powerful backend engineering.
              Turning ideas into exceptional web applications.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4 mt-9"
            >
              <a
                href="#projects"
                className="gradient-bg px-7 py-4 rounded-xl font-semibold flex items-center gap-3 hover:scale-105 transition"
              >
                View Projects <ArrowUpRight size={19} />
              </a>

              <a
                href="#contact"
                className="glass px-7 py-4 rounded-xl font-semibold flex items-center gap-3 hover:bg-white/10 transition"
              >
                Contact Me <ArrowRight size={18} />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex gap-5 mt-12"
            >
              <a href={github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition">
                <Github size={21} />
              </a>
              <a href={linkedin} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-400 transition">
                <Linkedin size={21} />
              </a>
              <a href={`mailto:${email}`} className="text-gray-400 hover:text-blue-400 transition">
                <Mail size={21} />
              </a>
            </motion.div>
          </div>

          {/* 3D PROFILE CARD */}

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1 }}
            className="relative flex justify-center items-center"
            style={{ perspective: "1200px" }}
          >
            <div className="absolute w-72 h-72 md:w-[450px] md:h-[450px] bg-blue-600/20 blur-[100px] rounded-full" />

            <motion.div
              animate={{ y: [0, -14, 0], rotateZ: [0, 1, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full max-w-[430px] glass rounded-[30px] p-5 md:p-7 glow card-3d"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-400" />
                  <span className="w-3 h-3 rounded-full bg-yellow-400" />
                  <span className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <span className="text-xs text-gray-500">DEVELOPER.exe</span>
              </div>

              <div className="relative rounded-2xl overflow-hidden h-[300px] md:h-[350px] bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900">
                <img
                  src="/achraf.jpg"
                  alt="Portrait of Achraf Ezzahi"
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#080b14] via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6">
                  <p className="text-xs text-blue-300 tracking-widest mb-2">
                    CREATIVE DEVELOPER
                  </p>
                  <h3 className="text-3xl font-bold">Achraf Ezzahi</h3>
                  <p className="text-gray-300 mt-1">Full Stack Developer</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-5">
                <div className="bg-white/[0.04] rounded-xl p-3 text-center">
                  <Code2 className="mx-auto text-blue-400 mb-2" size={20} />
                  <p className="text-xs text-gray-400">Code</p>
                </div>
                <div className="bg-white/[0.04] rounded-xl p-3 text-center">
                  <Layers className="mx-auto text-purple-400 mb-2" size={20} />
                  <p className="text-xs text-gray-400">Design</p>
                </div>
                <div className="bg-white/[0.04] rounded-xl p-3 text-center">
                  <Zap className="mx-auto text-yellow-400 mb-2" size={20} />
                  <p className="text-xs text-gray-400">Build</p>
                </div>
              </div>
            </motion.div>

            <div className="absolute -top-5 -right-1 md:right-0 glass p-4 rounded-2xl floating hidden sm:block">
              <Code2 size={25} className="text-blue-400" />
            </div>

            <div className="absolute -bottom-6 -left-1 md:left-0 glass p-4 rounded-2xl floating-slow hidden sm:block">
              <Terminal size={25} className="text-purple-400" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}

      <section id="about" className="section-space relative">
        <div className="section-container">
          <Reveal>
            <div className="mb-16">
              <p className="text-blue-400 text-sm tracking-[0.2em] font-semibold mb-4">
                01 / ABOUT ME
              </p>
              <h2 className="text-4xl md:text-6xl font-bold">
                More than just <span className="gradient-text">code.</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <div className="glass rounded-3xl p-8 md:p-10 card-3d">
                <div className="w-14 h-14 gradient-bg rounded-2xl flex items-center justify-center mb-7">
                  <Sparkles size={27} />
                </div>

                <h3 className="text-2xl md:text-3xl font-bold leading-relaxed mb-6">
                  Building the future, one
                  <span className="gradient-text"> line of code </span>
                  at a time.
                </h3>

                <p className="text-gray-400 leading-8">
                  I'm Achraf Ezzahi, a passionate Full Stack Developer
                  who loves transforming ideas into beautiful,
                  functional and high-performance web applications.
                </p>

                <p className="text-gray-400 leading-8 mt-5">
                  I enjoy working across the entire development process,
                  from designing elegant interfaces to building
                  reliable backend systems. My goal is to create
                  meaningful digital experiences through technology,
                  creativity and continuous learning.
                </p>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 text-blue-400 font-semibold mt-8 hover:gap-5 transition-all"
                >
                  Let's build something <ArrowRight size={18} />
                </a>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 gap-5">
              {[
                { icon: <Globe />, title: "Frontend", desc: "Beautiful interfaces" },
                { icon: <Database />, title: "Backend", desc: "Powerful systems" },
                { icon: <Cpu />, title: "Problem Solving", desc: "Smart solutions" },
                { icon: <Zap />, title: "Performance", desc: "Optimized results" },
              ].map((item, i) => (
                <Reveal key={item.title} delay={i * 0.1}>
                  <div className="glass rounded-2xl p-6 h-full card-3d">
                    <div className="text-blue-400 mb-5">{item.icon}</div>
                    <h4 className="font-bold text-lg">{item.title}</h4>
                    <p className="text-gray-500 text-sm mt-2">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Skills />

      {/* PROJECTS */}

      <section id="projects" className="section-space">
        <div className="section-container">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <p className="text-blue-400 text-sm tracking-[0.2em] font-semibold mb-4">
                  03 / PORTFOLIO
                </p>
                <h2 className="text-4xl md:text-6xl font-bold">
                  Selected <span className="gradient-text">work.</span>
                </h2>
                <p className="text-gray-500 mt-5">
                  A selection of projects and creative experiments.
                </p>
              </div>
              <span className="text-gray-500 text-sm">
                06 — Projects
              </span>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {projects.map((project, i) => (
              <Reveal key={project.number} delay={i * 0.08}>
                <motion.article
                  whileHover={{ y: -10 }}
                  className="glass rounded-2xl overflow-hidden card-3d h-full"
                >
                  <div className="relative h-56 overflow-hidden group">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080b14] to-transparent opacity-70" />

                    <span className="absolute top-4 left-4 glass px-3 py-1 rounded-lg text-xs font-semibold">
                      {project.number}
                    </span>

                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} demo`}
                      className="absolute top-4 right-4 bg-white text-black p-3 rounded-xl opacity-0 group-hover:opacity-100 transition"
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold">{project.title}</h3>
                    <p className="text-gray-400 text-sm leading-7 mt-3">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs text-blue-300 bg-blue-500/10 border border-blue-500/10 px-3 py-1.5 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-5 mt-7 pt-5 border-t border-white/[0.08]">
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-sm font-semibold hover:text-blue-400 transition"
                      >
                        Live Demo <ArrowUpRight size={16} />
                      </a>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-white transition"
                      >
                        <Github size={16} /> GitHub
                      </a>
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}

      <section id="contact" className="section-space relative">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full" />

        <div className="section-container relative z-10">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-blue-400 text-sm tracking-[0.2em] font-semibold mb-4">
                04 / CONTACT
              </p>
              <h2 className="text-4xl md:text-6xl font-bold">
                Let's create <span className="gradient-text">together.</span>
              </h2>
              <p className="text-gray-400 mt-5 max-w-xl mx-auto">
                Have an idea, a project or an opportunity?
                I'd love to hear from you.
              </p>
            </div>
          </Reveal>

          <div className="grid lg:grid-cols-2 gap-12">
            <Reveal>
              <div className="glass rounded-3xl p-8 md:p-10 h-full">
                <h3 className="text-3xl font-bold mb-5">
                  Get in touch.
                </h3>
                <p className="text-gray-400 leading-8 mb-10">
                  Let's discuss your next project and turn your
                  vision into something extraordinary.
                </p>

                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-4 group mb-8"
                >
                  <div className="w-14 h-14 gradient-bg rounded-2xl flex items-center justify-center">
                    <Mail size={23} />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Email address</p>
                    <p className="font-semibold group-hover:text-blue-400 transition break-all">
                      {email}
                    </p>
                  </div>
                </a>

                <div className="border-t border-white/10 pt-8">
                  <p className="text-sm text-gray-500 mb-5">
                    FIND ME ON
                  </p>

                  <div className="flex gap-4">
                    <a
                      href={github}
                      target="_blank"
                      rel="noreferrer"
                      className="glass rounded-xl p-4 hover:bg-blue-500/20 hover:text-blue-300 transition"
                      aria-label="GitHub"
                    >
                      <Github size={24} />
                    </a>

                    <a
                      href={linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="glass rounded-xl px-4 py-4 flex items-center gap-3 hover:bg-blue-500/20 hover:text-blue-300 transition"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={24} />
                      <span>Achraf Ezzahi | LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <form
                onSubmit={handleSubmit}
                className="glass rounded-3xl p-8 md:p-10 space-y-6"
              >
                <div>
                  <label className="block text-sm font-semibold mb-3">
                    Your Name
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    placeholder="Enter your name"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl p-4 outline-none focus:border-blue-500 transition placeholder:text-gray-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3">
                    Your Email
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="example@email.com"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl p-4 outline-none focus:border-blue-500 transition placeholder:text-gray-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows="5"
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Tell me about your project..."
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl p-4 outline-none focus:border-blue-500 transition resize-none placeholder:text-gray-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full gradient-bg rounded-xl py-4 font-bold flex justify-center items-center gap-3 hover:opacity-90 hover:scale-[1.02] transition"
                >
                  Send Message <Send size={18} />
                </button>

                <p className="text-gray-500 text-xs text-center">
                  This form opens your default email application.
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="border-t border-white/[0.07] bg-[#060810]">
        <div className="section-container py-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <a href="#home" className="text-2xl font-bold">
              Achraf<span className="gradient-text"> Ezzahi.</span>
            </a>

            <p className="text-gray-500 text-sm text-center">
              © 2026 Achraf Ezzahi. All rights reserved.
            </p>

            <div className="flex gap-5">
              <a href={github} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition">
                <Github size={20} />
              </a>
              <a href={linkedin} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition">
                <Linkedin size={20} />
              </a>
              <a href="#home" className="text-gray-500 hover:text-blue-400 transition">
                <ChevronDown size={20} className="rotate-180" />
              </a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Home;


