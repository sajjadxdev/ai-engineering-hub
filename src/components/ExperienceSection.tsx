import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    role: "Machine Learning Engineer",
    company: "Apptex Software Solution",
    period: "Dec 2025 — Present",
    points: [
      "Designed and fine-tuned YOLO/CNN models for real-time traffic light detection (84% accuracy)",
      "Built end-to-end ML pipelines: data ingestion → preprocessing → training → production inference",
      "Reduced inference latency by 30% through model quantization and architecture optimization",
      "Deployed models as scalable REST APIs using FastAPI and Docker",
    ],
  },
  {
    role: "AI Researcher",
    company: "ByteBoom.ai",
    period: "Sept 2025 — Nov 2025",
    points: [
      "Developed supervised ML models for financial and blockchain sentiment analysis",
      "Applied NLP preprocessing: tokenization, normalization, and vectorization",
      "Improved predictive accuracy through iterative experimentation",
    ],
  },
  {
    role: "Machine Learning Trainee",
    company: "ML1 (Machine Learning 1 Pvt Ltd)",
    period: "April 2025 — June 2025",
    points: [
      "Completed intensive training in supervised and unsupervised ML techniques",
      "Developed computer vision models for license plate detection using CNN and YOLO",
      "Applied cross-validation and hyperparameter tuning",
    ],
  },
  {
    role: "Chatbot Developer (LLM & NLP)",
    company: "INNOVATION.TECH",
    period: "Jan 2025 — April 2025",
    points: [
      "Designed LLM-based conversational systems with prompt engineering",
      "Improved intent recognition accuracy by refining NLP pipelines",
      "Integrated chatbot systems with backend APIs for deployment",
    ],
  },
  {
    role: "AI/ML Intern",
    company: "Bave Technologies (Remote)",
    period: "Aug 2024 — Sept 2024",
    points: [
      "Assisted in developing supervised ML models using real-world datasets",
      "Conducted EDA, handled missing values, and engineered features",
    ],
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 px-6">
      <div ref={ref} className="max-w-[1000px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] mb-10">
            Work <span className="text-gradient">Experience</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-secondary/30 to-transparent" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.role + exp.company}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1, ease }}
                className="relative pl-12"
              >
                {/* Dot */}
                <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-primary border-2 border-background" />

                <div className="glass-card p-6 glow-hover transition-all duration-300 hover:-translate-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h3 className="font-display font-bold">{exp.role}</h3>
                    <span className="text-xs font-mono text-primary">{exp.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 font-mono">{exp.company}</p>
                  <ul className="space-y-1.5">
                    {exp.points.map((point, j) => (
                      <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="mt-2 w-1 h-1 rounded-full bg-primary shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
