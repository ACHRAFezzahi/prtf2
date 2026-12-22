import { motion } from "framer-motion";
import {
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiOpenjdk,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";

const skills = [
  { name: "HTML", Icon: SiHtml5, color: "#E34F26", category: "Frontend" },
  { name: "CSS", Icon: SiCss, color: "#1572B6", category: "Frontend" },
  {
    name: "JavaScript",
    Icon: SiJavascript,
    color: "#F7DF1E",
    category: "Language",
  },
  { name: "React", Icon: SiReact, color: "#61DAFB", category: "Frontend" },
  {
    name: "Node.js",
    Icon: SiNodedotjs,
    color: "#339933",
    category: "Backend",
  },
  {
    name: "MongoDB",
    Icon: SiMongodb,
    color: "#47A248",
    category: "Database",
  },
  { name: "Java", Icon: SiOpenjdk, color: "#ED1D25", category: "Language" },
  { name: "Git", Icon: SiGit, color: "#F05032", category: "Tools" },
  { name: "GitHub", Icon: SiGithub, color: "#FFFFFF", category: "Tools" },
  {
    name: "Tailwind",
    Icon: SiTailwindcss,
    color: "#06B6D4",
    category: "Frontend",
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

const Reveal = ({ children, delay = 0 }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.15 }}
    transition={{ delay }}
  >
    {children}
  </motion.div>
);

const Skills = () => (
  <section id="skills" className="section-space bg-white/[0.015]">
    <div className="section-container">
      <Reveal>
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm tracking-[0.2em] font-semibold mb-4">
            02 / MY SKILLS
          </p>
          <h2 className="text-4xl md:text-6xl font-bold">
            My tech <span className="gradient-text">stack.</span>
          </h2>
          <p className="text-gray-500 mt-5 max-w-xl mx-auto">
            The technologies and tools I use to bring digital ideas to life.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
        {skills.map(({ name, Icon, color, category }, i) => (
          <Reveal key={name} delay={i * 0.06}>
            <motion.div
              whileHover={{
                y: -12,
                rotateX: 8,
                rotateY: -8,
                scale: 1.04,
              }}
              transition={{ type: "spring", stiffness: 250 }}
              className="glass rounded-2xl p-6 text-center card-3d h-full"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                className="flex justify-center mb-5"
                style={{ transform: "translateZ(36px)" }}
              >
                <Icon
                  size={64}
                  color={color}
                  aria-hidden="true"
                  className="drop-shadow-[0_8px_16px_rgba(0,0,0,0.35)]"
                />
              </div>
              <h3
                className="font-bold text-base"
                style={{ transform: "translateZ(24px)" }}
              >
                {name}
              </h3>
              <p className="text-xs text-gray-500 mt-2">{category}</p>
              <div className="w-full h-1 bg-white/10 rounded-full mt-5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.08 }}
                  className="h-full gradient-bg rounded-full"
                />
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
