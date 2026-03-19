import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, FileSearch, Zap } from "lucide-react";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 gradient-hero opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

      <div className="relative container mx-auto flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary-foreground/80">
            <Sparkles className="h-4 w-4 text-cyan" />
            AI-Powered Resume Screening
          </div>

          <h1 className="mb-6 text-5xl font-extrabold leading-tight tracking-tight text-navy-foreground md:text-7xl">
            Hire Smarter with{" "}
            <span className="text-gradient">HireSense AI</span>
          </h1>

          <p className="mb-10 text-lg text-navy-foreground/70 md:text-xl">
            Upload resumes, define your ideal candidate, and let AI instantly
            rank and analyze applicants — saving hours of manual screening.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link to="/screen">
              <Button size="lg" className="gradient-accent border-0 text-primary-foreground px-8 py-6 text-lg shadow-elevated hover:opacity-90 transition-opacity">
                Start Screening
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <a href="#how-it-works">
              <Button
                variant="outline"
                size="lg"
                className="border-navy-foreground/20 text-navy-foreground hover:bg-navy-foreground/10 px-8 py-6 text-lg"
              >
                See How It Works
              </Button>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {[
            { icon: FileSearch, label: "Smart Parsing", desc: "Extracts key skills & experience" },
            { icon: Sparkles, label: "AI Scoring", desc: "Ranks candidates instantly" },
            { icon: Zap, label: "Save 80% Time", desc: "From hours to seconds" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-xl border border-navy-foreground/10 bg-navy-foreground/5 px-4 py-3 backdrop-blur-sm"
            >
              <item.icon className="h-5 w-5 text-cyan" />
              <div className="text-left">
                <p className="text-sm font-semibold text-navy-foreground">{item.label}</p>
                <p className="text-xs text-navy-foreground/60">{item.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
