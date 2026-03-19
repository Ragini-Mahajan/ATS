import { motion } from "framer-motion";
import { FileText, BarChart3, Shield, Clock, Users, Target } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Smart Resume Parsing",
    description:
      "Automatically extract skills, experience, education, and certifications from any resume format.",
  },
  {
    icon: Target,
    title: "Job Matching",
    description:
      "Define your ideal candidate criteria and let AI match resumes against your requirements.",
  },
  {
    icon: BarChart3,
    title: "Candidate Scoring",
    description:
      "Get instant scores and rankings based on relevance, skills match, and experience level.",
  },
  {
    icon: Clock,
    title: "Save Hours",
    description:
      "Reduce screening time by up to 80%. Process hundreds of resumes in minutes, not days.",
  },
  {
    icon: Shield,
    title: "Bias-Free Analysis",
    description:
      "AI focuses on skills and qualifications, helping reduce unconscious bias in hiring.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Share screening results with your team and make collaborative hiring decisions faster.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const FeaturesSection = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Everything You Need to{" "}
            <span className="text-gradient">Hire Better</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            HireSense AI combines powerful resume parsing with intelligent
            matching to streamline your entire screening workflow.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              variants={item}
              className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:shadow-elevated hover:-translate-y-1"
            >
              <div className="mb-4 inline-flex rounded-xl gradient-accent p-3">
                <feature.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-card-foreground">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
