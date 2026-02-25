import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Server, BarChart3, Cpu } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const highlights = [
  { icon: Brain, label: "ML Systems", desc: "End-to-end pipelines" },
  { icon: Cpu, label: "Deep Learning", desc: "CNN, YOLO, LLMs" },
  { icon: BarChart3, label: "Model Eval", desc: "Precision & optimization" },
  { icon: Server, label: "Deployment", desc: "FastAPI & Docker" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-6">
      <div ref={ref} className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] mb-8">
            About <span className="text-gradient">Me</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="space-y-4 text-muted-foreground leading-relaxed"
          >
            <p>
              Associate Machine Learning Engineer with hands-on experience designing, training, and deploying production-grade ML systems. Strong expertise in data preprocessing, feature engineering, model evaluation, and performance optimization.
            </p>
            <p>
              Experienced in building real-time computer vision and NLP systems using Python, TensorFlow, PyTorch, and Scikit-learn. Skilled in developing scalable ML pipelines and deploying models using FastAPI and Docker.
            </p>
            <p className="font-serif-italic text-foreground/70 text-lg">
              Passionate about bridging the gap between research and production.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="glass-card p-5 glow-hover transition-all duration-300 hover:-translate-y-1.5"
              >
                <Icon size={24} className="text-primary mb-3" />
                <h3 className="font-semibold text-sm mb-1">{label}</h3>
                <p className="text-xs text-muted-foreground font-mono">{desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
