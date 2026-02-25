import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Github } from "lucide-react";

const projects = [
  {
    title: "AI Voice Call Agent",
    desc: "Real-time AI voice system integrating STT, TTS, and LLM orchestration with FastAPI backend and Docker deployment.",
    tags: ["LLM", "FastAPI", "Docker", "STT/TTS"],
  },
  {
    title: "Traffic Light Detection",
    desc: "YOLO-based real-time object detection system achieving 84% accuracy with optimized inference for video streams.",
    tags: ["YOLO", "CNN", "Computer Vision", "Python"],
  },
  {
    title: "License Plate Recognition",
    desc: "End-to-end detection and OCR pipeline using YOLOv8 and Tesseract OCR with modular architecture.",
    tags: ["YOLOv8", "OCR", "OpenCV", "Python"],
  },
  {
    title: "AI PDF Q&A System",
    desc: "RAG-based system using embeddings and LangChain for contextual document question answering.",
    tags: ["RAG", "LangChain", "Embeddings", "Streamlit"],
  },
  {
    title: "Titanic Survival Prediction",
    desc: "ML pipeline including feature engineering, model tuning, and 82% accuracy using Random Forest & XGBoost.",
    tags: ["Scikit-learn", "XGBoost", "EDA", "Python"],
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 px-6">
      <div ref={ref} className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] mb-10">
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease }}
              className="glass-card p-6 group glow-hover transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-display font-bold text-lg group-hover:text-primary transition-colors duration-200">
                  {p.title}
                </h3>
                <a
                  href="https://github.com/sajjadxdev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>
              </div>
              <p className="text-sm text-muted-foreground mb-4 flex-1 leading-relaxed">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-2.5 py-1 rounded-full bg-primary/10 text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
