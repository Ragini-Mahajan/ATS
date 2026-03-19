import { useState, useCallback } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Upload, FileText, X, Sparkles, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface ResumeFile {
  name: string;
  content: string;
}

interface ScreeningResult {
  name: string;
  score: number;
  strengths: string[];
  weaknesses: string[];
  summary: string;
}

const Screen = () => {
  const { toast } = useToast();
  const [jobDescription, setJobDescription] = useState("");
  const [resumes, setResumes] = useState<ResumeFile[]>([]);
  const [results, setResults] = useState<ScreeningResult[] | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const files = Array.from(e.dataTransfer.files);
    processFiles(files);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(Array.from(e.target.files));
    }
  };

  const processFiles = async (files: File[]) => {
    for (const file of files) {
      const text = await file.text();
      setResumes((prev) => [...prev, { name: file.name, content: text }]);
    }
  };

  const removeResume = (index: number) => {
    setResumes((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAnalyze = async () => {
    if (!jobDescription.trim() || resumes.length === 0) return;
    setIsAnalyzing(true);
    setResults(null);

    try {
      const { data, error } = await supabase.functions.invoke("screen-resume", {
        body: { jobDescription, resumes },
      });

      if (error) {
        throw new Error(error.message || "Analysis failed");
      }

      if (data?.error) {
        throw new Error(data.error);
      }

      if (data?.results) {
        setResults(data.results);
      } else {
        throw new Error("No results returned from AI");
      }
    } catch (e: any) {
      console.error("Screening error:", e);
      toast({
        title: "Screening Failed",
        description: e.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-accent";
    if (score >= 60) return "text-primary";
    return "text-destructive";
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-6 pb-24 pt-28">
        <div className="mb-10 text-center">
          <h1 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">
            Screen <span className="text-gradient">Resumes</span>
          </h1>
          <p className="text-muted-foreground">
            Upload resumes and enter your job description to start AI screening.
          </p>
        </div>

        <div className="mx-auto max-w-4xl space-y-8">
          {/* Job Description */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Job Description / Requirements
            </label>
            <Textarea
              placeholder="Paste the job description here... Include required skills, experience level, certifications, etc."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="min-h-[150px] resize-y border-border bg-card text-card-foreground"
            />
          </div>

          {/* Resume Upload */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Upload Resumes
            </label>
            <div
              onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
              className={`relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-10 transition-colors ${
                dragActive
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
              onClick={() => document.getElementById("file-input")?.click()}
            >
              <Upload className="mb-3 h-10 w-10 text-muted-foreground" />
              <p className="text-sm font-medium text-foreground">
                Drag & drop resumes here
              </p>
              <p className="text-xs text-muted-foreground">
                or click to browse — TXT, PDF, DOCX
              </p>
              <input
                id="file-input"
                type="file"
                multiple
                accept=".txt,.pdf,.docx,.doc"
                onChange={handleFileInput}
                className="hidden"
              />
            </div>

            {/* Uploaded files */}
            <AnimatePresence>
              {resumes.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 space-y-2"
                >
                  {resumes.map((r, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-4 w-4 text-primary" />
                        <span className="text-sm text-card-foreground">{r.name}</span>
                      </div>
                      <button
                        onClick={() => removeResume(i)}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Analyze Button */}
          <Button
            onClick={handleAnalyze}
            disabled={!jobDescription.trim() || resumes.length === 0 || isAnalyzing}
            className="w-full gradient-accent border-0 text-primary-foreground py-6 text-lg shadow-elevated hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {isAnalyzing ? (
              <span className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                >
                  <Sparkles className="h-5 w-5" />
                </motion.div>
                Analyzing Resumes...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                Analyze with AI
              </span>
            )}
          </Button>

          <div className="flex items-start gap-2 rounded-lg border border-border bg-secondary/50 p-4 text-sm text-muted-foreground">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              Powered by OpenRouter AI. Upload text-based resumes (.txt) for best results. PDF parsing support coming soon.
            </p>
          </div>

          {/* Results */}
          <AnimatePresence>
            {results && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-foreground">
                  Screening Results
                </h2>
                {results.map((r, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="rounded-2xl border border-border bg-card p-6 shadow-card"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-bold text-foreground">
                          #{i + 1}
                        </div>
                        <h3 className="text-lg font-semibold text-card-foreground">
                          {r.name}
                        </h3>
                      </div>
                      <span className={`text-2xl font-bold ${getScoreColor(r.score)}`}>
                        {r.score}%
                      </span>
                    </div>

                    <p className="mb-4 text-sm text-muted-foreground">
                      {r.summary}
                    </p>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">
                          Strengths
                        </p>
                        <ul className="space-y-1">
                          {r.strengths.map((s, j) => (
                            <li key={j} className="text-sm text-card-foreground">
                              ✓ {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-destructive">
                          Areas to Explore
                        </p>
                        <ul className="space-y-1">
                          {r.weaknesses.map((w, j) => (
                            <li key={j} className="text-sm text-card-foreground">
                              △ {w}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Score bar */}
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-secondary">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${r.score}%` }}
                        transition={{ duration: 0.8, delay: i * 0.1 + 0.3 }}
                        className="h-full rounded-full gradient-accent"
                      />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Screen;
