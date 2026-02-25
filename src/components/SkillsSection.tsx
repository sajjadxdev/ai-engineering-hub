import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  { title: "Programming", skills: ["Python", "C++"] },
  { title: "Machine Learning", skills: ["Scikit-learn", "TensorFlow", "PyTorch", "Supervised Learning", "Unsupervised Learning"] },
  { title: "Data", skills: ["Pandas", "NumPy", "Feature Engineering", "EDA", "Data Cleaning"] },
  { title: "Deployment", skills: ["FastAPI", "Docker", "REST APIs"] },
  { title: "Model Evaluation", skills: ["Cross-Validation", "Hyperparameter Tuning", "Precision/Recall/F1"] },
  { title: "Tools", skills: ["Git", "Jupyter Notebook", "Google Colab"] },
];

const ease = [0.16, 1, 0.3, 1] as const;

const SkillsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 px-6">
      <div ref={ref} className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] mb-10">
            Technical <span className="text-gradient">Skills</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease }}
              className="glass-card p-6 glow-hover transition-all duration-300 hover:-translate-y-1.5"
            >
              <h3 className="font-semibold text-primary text-sm font-mono mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs rounded-full bg-background/80 text-muted-foreground border border-border/50 hover:border-primary/40 hover:text-primary transition-colors duration-200 font-mono"
                  >
                    {skill}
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

export default SkillsSection;
