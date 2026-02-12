import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Brain, ShieldCheck, Zap, Target, Activity } from "lucide-react";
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
    const params = new URLSearchParams({ 
      title: encodeURIComponent(title),
      desc: encodeURIComponent(description) 
    });
    setLocation(`/quiz?${params.toString()}`);
  };

  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-12 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 max-w-3xl relative z-10"
        >
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 mr-2" />
            AI Suggestion Evaluation Tool
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground tracking-tight">
            Should this be <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-400 to-accent">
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
          className="w-full max-w-md bg-card/80 backdrop-blur-xl p-8 rounded-2xl border border-border/50 relative overflow-hidden glow-border"
        >
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />

          <div className="space-y-6 relative z-10">
            <div className="space-y-2 text-left">
              <label htmlFor="title" className="text-sm font-medium text-foreground ml-1">
                Use Case Name
              </label>
              <input
                id="title"
                type="text"
                data-testid="input-title"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setError("");
                }}
                placeholder="e.g. Cancel Subscription Flow"
                className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border/50 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 outline-none transition-all text-foreground placeholder:text-muted-foreground/50"
              />
              {error && <p className="text-sm text-destructive ml-1">{error}</p>}
            </div>
            
            <button
              onClick={handleStart}
              data-testid="button-start"
              className="w-full py-4 rounded-xl font-semibold bg-gradient-to-r from-primary to-cyan-500 text-primary-foreground hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center group shadow-lg shadow-primary/20"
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
          className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-4xl relative z-10"
        >
          {[
            { icon: Brain, label: "Intelligent Scoring", desc: "Logic based on actionability, context, and outcome impact.", color: "text-primary", bg: "bg-primary/10", borderColor: "border-primary/20" },
            { icon: ShieldCheck, label: "Risk Guardrails", desc: "Identifies high-stakes moments that need specific guidance.", color: "text-accent", bg: "bg-accent/10", borderColor: "border-accent/20" },
            { icon: Zap, label: "Pattern Matching", desc: "Matches your case to one of 9 proven AI patterns.", color: "text-cyan-400", bg: "bg-cyan-400/10", borderColor: "border-cyan-400/20" },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl ${item.bg} border ${item.borderColor} flex items-center justify-center ${item.color}`}>
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-foreground">{item.label}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </Layout>
  );
}
