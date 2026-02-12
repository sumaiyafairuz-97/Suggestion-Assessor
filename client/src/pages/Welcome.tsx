import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Brain, ShieldCheck } from "lucide-react";
import Layout from "@/components/Layout";
import { useCreateAssessment } from "@/hooks/use-assessments";

export default function Welcome() {
  const [_, setLocation] = useLocation();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleStart = () => {
    if (!title.trim()) {
      setError("Please give your use case a name to continue.");
      return;
    }
    // Store in session storage or pass via URL state if we had a state manager, 
    // but for now we'll pass it as query params to the quiz page
    const params = new URLSearchParams({ 
      title: encodeURIComponent(title),
      desc: encodeURIComponent(description) 
    });
    setLocation(`/quiz?${params.toString()}`);
  };

  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-12">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 max-w-3xl"
        >
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 mr-2" />
            AI Suggestion Evaluation Tool
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground tracking-tight">
            Should this be <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
              an AI Suggestion?
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Evaluate your use case in under 2 minutes. We'll determine if it's a good fit for an AI intervention and recommend the right pattern.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="w-full max-w-md bg-card p-8 rounded-2xl shadow-xl shadow-black/5 border border-border/50 relative overflow-hidden"
        >
          {/* Decorative background blur */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl" />

          <div className="space-y-6 relative z-10">
            <div className="space-y-2 text-left">
              <label htmlFor="title" className="text-sm font-medium text-foreground ml-1">
                Use Case Name
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setError("");
                }}
                placeholder="e.g. Cancel Subscription Flow"
                className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
              />
              {error && <p className="text-sm text-destructive ml-1">{error}</p>}
            </div>
            
            <div className="space-y-2 text-left">
              <label htmlFor="desc" className="text-sm font-medium text-muted-foreground ml-1">
                Short Description (Optional)
              </label>
              <textarea
                id="desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Briefly describe the context..."
                className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none h-24"
              />
            </div>

            <button
              onClick={handleStart}
              className="w-full py-4 rounded-xl font-semibold bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98] transition-all flex items-center justify-center group shadow-lg shadow-primary/25"
            >
              Start Evaluation
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-4xl"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-foreground">Intelligent Scoring</h3>
            <p className="text-sm text-muted-foreground">Logic based on actionability, context, and outcome impact.</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-foreground">Risk Guardrails</h3>
            <p className="text-sm text-muted-foreground">Identifies high-stakes moments that need specific guidance.</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-foreground">Pattern Matching</h3>
            <p className="text-sm text-muted-foreground">Matches your case to one of 6 proven AI patterns.</p>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
