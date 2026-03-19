import { motion } from "framer-motion";
import { Upload, Settings, Sparkles, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Upload Resumes",
    description: "Drag and drop resumes in PDF, DOCX, or plain text format.",
  },
  {
    icon: Settings,
    step: "02",
    title: "Set Criteria",
    description: "Define the job description, required skills, and preferences.",
  },
  {
    icon: Sparkles,
    step: "03",
    title: "AI Analysis",
    description: "Our AI parses, scores, and ranks every candidate instantly.",
  },
  {
    icon: CheckCircle,
    step: "04",
    title: "Review Results",
    description: "Get a ranked list with detailed insights for each candidate.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Screen resumes in four simple steps. No setup, no learning curve.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative text-center"
            >
              {i < steps.length - 1 && (
                <div className="absolute right-0 top-12 hidden h-px w-full translate-x-1/2 bg-border lg:block" />
              )}
              <div className="relative mx-auto mb-4 inline-flex">
                <div className="rounded-2xl gradient-accent p-4 shadow-elevated">
                  <s.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-navy text-xs font-bold text-navy-foreground">
                  {s.step}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {s.title}
              </h3>
              <p className="text-sm text-muted-foreground">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
