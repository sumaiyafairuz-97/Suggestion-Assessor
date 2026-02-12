import { useRoute, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Loader2, ArrowRight, CheckCircle, XCircle, RefreshCcw, FileText, Share2 } from "lucide-react";
import Layout from "@/components/Layout";
import { useAssessment } from "@/hooks/use-assessments";
import { cn } from "@/lib/utils";

export default function Result() {
  const [_, params] = useRoute("/result/:id");
  const [__, setLocation] = useLocation();
  const id = params ? parseInt(params.id) : 0;
  
  const { data: assessment, isLoading, error } = useAssessment(id);

  if (isLoading) {
    return (
      <Layout>
        <div className="flex h-[60vh] items-center justify-center flex-col gap-4">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
          <p className="text-muted-foreground animate-pulse">Generating recommendation...</p>
        </div>
      </Layout>
    );
  }

  if (error || !assessment) {
    return (
      <Layout>
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold mb-4">Assessment not found</h2>
          <button 
            onClick={() => setLocation("/")}
            className="text-primary hover:underline"
          >
            Start new assessment
          </button>
        </div>
      </Layout>
    );
  }

  const { isRecommended, category, score, reasoning } = assessment;

  // Determine styles based on recommendation status
  const theme = isRecommended 
    ? {
        icon: CheckCircle,
        color: "text-emerald-600",
        bg: "bg-emerald-50",
        border: "border-emerald-100",
        gradient: "from-emerald-500/20 to-teal-500/20",
        title: "Recommended Candidate",
        sub: `This use case is a strong fit for ${category}`
      }
    : {
        icon: XCircle,
        color: "text-amber-600",
        bg: "bg-amber-50",
        border: "border-amber-100",
        gradient: "from-amber-500/20 to-orange-500/20",
        title: "Not a Strong Fit",
        sub: "Consider alternative approaches"
      };

  const Icon = theme.icon;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto pb-12">
        {/* Header Section */}
        <div className="text-center mb-12 space-y-4">
            <h1 className="text-3xl font-display font-bold text-foreground">{assessment.title}</h1>
            <p className="text-muted-foreground text-lg">{assessment.description || "No description provided"}</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid gap-8 md:grid-cols-5"
        >
          {/* Main Result Card */}
          <div className="md:col-span-3 space-y-6">
            <div className={cn(
              "rounded-3xl p-8 border-2 shadow-xl shadow-black/5 overflow-hidden relative",
              theme.bg, theme.border
            )}>
              {/* Decorative gradient blob */}
              <div className={cn("absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl bg-gradient-to-br opacity-50 pointer-events-none", theme.gradient)} />

              <div className="relative z-10 flex flex-col h-full justify-between gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className={cn("w-8 h-8", theme.color)} />
                    <span className={cn("font-bold tracking-tight text-lg uppercase", theme.color)}>
                      {theme.title}
                    </span>
                  </div>
                  
                  <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
                    {isRecommended ? category : "Consider Alternatives"}
                  </h2>
                  
                  <p className="text-lg text-foreground/80 leading-relaxed">
                    {theme.sub}
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground uppercase tracking-wider text-sm">Why this result?</h3>
                  <div className="p-4 bg-white/60 backdrop-blur rounded-xl border border-black/5 text-foreground">
                    {reasoning || "Based on your responses, this use case matches our criteria for this category."}
                  </div>
                </div>
              </div>
            </div>

            {/* Example Card (only if recommended) */}
            {isRecommended && (
              <div className="bg-card rounded-2xl p-8 border shadow-sm">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  What this looks like
                </h3>
                <div className="bg-muted/50 rounded-xl p-6 font-mono text-sm text-muted-foreground leading-relaxed border border-border/50">
                  {/* Placeholder example text */}
                  "This suggestion would appear in the sidebar when the user navigates to the cancellation page. It would interpret the user's account tenure and suggest a specific retention offer based on their history."
                </div>
              </div>
            )}
          </div>

          {/* Sidebar / Stats */}
          <div className="md:col-span-2 space-y-6">
            {/* Score Card */}
            <div className="bg-card rounded-2xl p-6 border shadow-sm">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Fit Score</h3>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-6xl font-display font-bold text-foreground">{score}</span>
                <span className="text-xl text-muted-foreground font-medium mb-2">/ 100</span>
              </div>
              <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${score}%` }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className={cn("h-full rounded-full", isRecommended ? "bg-emerald-500" : "bg-amber-500")}
                />
              </div>
            </div>

            {/* Action Card */}
            <div className="bg-card rounded-2xl p-6 border shadow-sm space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Next Steps</h3>
              
              <button 
                onClick={() => setLocation("/")}
                className="w-full py-3 rounded-xl font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/25"
              >
                <RefreshCcw className="w-4 h-4" />
                Start New Evaluation
              </button>

              <button className="w-full py-3 rounded-xl font-medium bg-secondary text-foreground hover:bg-secondary/80 transition-all flex items-center justify-center gap-2">
                <Share2 className="w-4 h-4" />
                Share Result
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
