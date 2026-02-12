import { Link } from "wouter";
import { format } from "date-fns";
import { Loader2, ArrowRight, CheckCircle2, XCircle, Plus } from "lucide-react";
import Layout from "@/components/Layout";
import { useAssessments } from "@/hooks/use-assessments";
import { cn } from "@/lib/utils";

export default function History() {
  const { data: assessments, isLoading } = useAssessments();

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold tracking-tight" data-testid="text-history-title">Assessment History</h1>
              <p className="text-sm text-muted-foreground mt-1">Review past evaluations and their results</p>
            </div>
            <Link href="/" className="bg-gradient-to-r from-primary to-cyan-500 text-primary-foreground px-5 py-2.5 rounded-xl font-medium hover:opacity-90 transition-all shadow-lg shadow-primary/20 flex items-center gap-2" data-testid="link-new-assessment-history">
                <Plus className="w-4 h-4" />
                New Assessment
            </Link>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : !assessments?.length ? (
          <div className="text-center py-20 bg-card/50 backdrop-blur rounded-2xl border border-border/30 border-dashed">
            <h3 className="text-lg font-semibold mb-2 text-foreground">No assessments yet</h3>
            <p className="text-muted-foreground mb-6">Start your first evaluation to see results here.</p>
            <Link href="/" className="text-primary font-semibold hover:underline" data-testid="link-start-first">
              Start Evaluation &rarr;
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {assessments.map((assessment) => (
              <Link key={assessment.id} href={`/result/${assessment.id}`} className="block group">
                <div className="bg-card/60 backdrop-blur hover:bg-card/80 border border-border/30 rounded-xl p-6 transition-all duration-200 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5" data-testid={`card-assessment-${assessment.id}`}>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                          {assessment.title}
                        </h3>
                        {assessment.isRecommended ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            Recommended
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                            <XCircle className="w-3 h-3 mr-1" />
                            Not Fit
                          </span>
                        )}
                      </div>
                      <p className="text-muted-foreground text-sm line-clamp-1 max-w-xl">
                        {assessment.description || "No description provided"}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2 text-right">
                      <span className="text-2xl font-display font-bold text-foreground/80">
                        {assessment.score}
                        <span className="text-sm text-muted-foreground font-normal ml-1">/100</span>
                      </span>
                      <span className="text-xs text-muted-foreground/60">
                        {format(new Date(assessment.createdAt!), "MMM d, yyyy")}
                      </span>
                    </div>
                  </div>
                  
                  {assessment.isRecommended && (
                    <div className="mt-4 pt-4 border-t border-border/20 flex items-center text-sm text-muted-foreground">
                        <span className="font-medium text-primary/80 mr-2">Category:</span>
                        {assessment.category}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
