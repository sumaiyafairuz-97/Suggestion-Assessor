import { useRoute, useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { Loader2, CheckCircle, XCircle, RefreshCcw, Share2, Sparkles, AlertTriangle, MessageSquareText, BrainCircuit, Activity, BookOpen, Send, Info, Compass } from "lucide-react";
import Layout from "@/components/Layout";
import { useAssessment } from "@/hooks/use-assessments";
import { cn } from "@/lib/utils";

import nbaImage1 from "@assets/NBA_Example_1_Login_Reset.png";
import nbaImage2 from "@assets/NBA_Example_2_Billing_Credit.png";
import cgImage1 from "@assets/CG_Example_1_Frustration.png";
import cgImage2 from "@assets/CG_Example_2_Confusion.png";
import iciImage1 from "@assets/ICI_Preview_1.png";
import iciImage2 from "@assets/ICI_Preview_2.png";
import riskImage from "@assets/Risk_&_Compliance_Guardrail_1770888912322.png";
import healthImage from "@assets/Real-Time_Call_Health_Indicator_1770888912322.png";
import coachingImage from "@assets/Post‑Call_Coaching_Insight_1770888912322.png";
import preventiveImage from "@assets/Preventive_Intervention_Card.png";
import opportunityImage from "@assets/Opportunity_Amplification_Card.png";
import knowledgeImage from "@assets/Knowledge_Bridging_Card.png";

interface VisualExample {
  src: string;
  caption: string;
}

const IMAGE_MAP: Record<string, VisualExample[]> = {
  action_card: [
    { src: nbaImage1, caption: "Login issue — guided self-service password reset" },
    { src: nbaImage2, caption: "Billing dispute — courtesy credit with context" },
  ],
  phrasing_bubble: [
    { src: cgImage1, caption: "Frustration detected — empathetic phrasing for billing issue" },
    { src: cgImage2, caption: "Confusion detected — simplified explanation for policy question" },
  ],
  insight_panel: [
    { src: iciImage1, caption: "Fee confusion pattern — visual guide recommendation for repeat caller" },
    { src: iciImage2, caption: "Declining sentiment — goodwill credit suggestion for loyal customer" },
  ],
  alert: [{ src: riskImage, caption: "Compliance gap detected before call close" }],
  health_gauge: [{ src: healthImage, caption: "Live sentiment trend during an active call" }],
  coaching_card: [{ src: coachingImage, caption: "Post-call feedback on objection handling" }],
  preventive_shield: [{ src: preventiveImage, caption: "Escalation risk from repeated contact and rising frustration" }],
  opportunity_spark: [{ src: opportunityImage, caption: "Unused feature detected after successful resolution" }],
  knowledge_book: [{ src: knowledgeImage, caption: "Updated refund policy surfaced during live interaction" }],
};

function VisualPreview({ visualType, category }: { visualType: string; category: string }) {
  const examples = IMAGE_MAP[visualType];

  if (!examples || examples.length === 0) return null;

  return (
    <div className="flex flex-col gap-6">
      {examples.map((example, i) => (
        <div key={i} className="flex flex-col items-center gap-3">
          {examples.length > 1 && (
            <p className="text-xs font-semibold text-primary/70 uppercase tracking-wider self-start">
              Example {i + 1}
            </p>
          )}
          <img
            src={example.src}
            alt={`${category} UI example — ${example.caption}`}
            className="w-full max-w-sm rounded-xl border border-border/30 shadow-lg shadow-black/20"
            data-testid={`img-preview-${visualType}-${i}`}
          />
          <p className="text-xs text-muted-foreground text-center">
            {example.caption}
          </p>
        </div>
      ))}
    </div>
  );
}

function ResultDetails({ category, isRecommended }: { category: string; isRecommended: boolean }) {
  if (!isRecommended) {
    return (
      <div className="space-y-4 text-muted-foreground">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 mt-0.5 text-amber-500 shrink-0" />
          <div>
            <p className="font-medium text-foreground mb-1">Consider these alternatives instead</p>
            <ul className="space-y-2 text-sm">
              <li>Static knowledge base articles or documentation</li>
              <li>Standard UI elements (tooltips, info banners)</li>
              <li>Pre-built workflow templates</li>
              <li>Training materials or onboarding guides</li>
            </ul>
          </div>
        </div>
        <p className="text-sm leading-relaxed">
          Not every use case needs AI. Sometimes the best solution is good design, clear documentation, or well-structured tooling.
        </p>
      </div>
    );
  }

  const details: Record<string, { when: string; value: string }> = {
    "Next Best Action": {
      when: "At a clear decision point where the specialist needs to choose a next step.",
      value: "Reduces decision fatigue and improves resolution speed by surfacing the most relevant action."
    },
    "Conversational Guidance": {
      when: "When emotion, confusion, or sensitive language is detected in the conversation.",
      value: "Helps specialists navigate difficult moments with empathy and clarity, improving customer reassurance."
    },
    "Intelligent Contextual Insight": {
      when: "When multiple data points combine into a meaningful pattern that requires interpretation.",
      value: "Turns raw data into understanding so specialists can approach the customer with the right strategy."
    },
    "Risk & Compliance Guardrail": {
      when: "When required steps are missing or a compliance/risk threshold is crossed.",
      value: "Prevents costly errors and protects both the customer and the organization from risk."
    },
    "Real-Time Call Health Indicator": {
      when: "When sentiment or interaction quality trends negatively during a live conversation.",
      value: "Gives specialists a chance to course-correct before the interaction deteriorates further."
    },
    "Post-Call Coaching Insight": {
      when: "After the interaction is complete, during reflection or review.",
      value: "Supports continuous improvement and learning through actionable, personalized feedback."
    },
    "Preventive Intervention": {
      when: "When early signals suggest a negative outcome is likely — such as escalation, repeat contact, or erosion of trust.",
      value: "Intervenes before harm occurs, reducing escalations and repeat contacts while preserving trust."
    },
    "Opportunity Amplification": {
      when: "After the core issue is resolved and an opportunity to meaningfully improve the customer's experience is detected.",
      value: "Elevates the interaction beyond baseline resolution, leaving the customer with a better outcome — framed as their benefit, not a sales motion."
    },
    "Knowledge Bridging": {
      when: "When a specialist encounters a complex, updated, or infrequently used policy or process during a live interaction.",
      value: "Fills gaps in recall or training in real time, ensuring accurate guidance without requiring the specialist to search manually."
    }
  };

  const detail = details[category] || { when: "Based on contextual triggers.", value: "Improves specialist effectiveness and customer outcomes." };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="bg-secondary/30 rounded-xl p-5 border border-border/30">
        <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">When it should appear</p>
        <p className="text-sm text-foreground leading-relaxed">{detail.when}</p>
      </div>
      <div className="bg-secondary/30 rounded-xl p-5 border border-border/30">
        <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-2">What value it delivers</p>
        <p className="text-sm text-foreground leading-relaxed">{detail.value}</p>
      </div>
    </div>
  );
}

function ScoreRing({ score, isRecommended }: { score: number; isRecommended: boolean }) {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const color = isRecommended ? "stroke-emerald-400" : "stroke-amber-400";
  const glowColor = isRecommended ? "drop-shadow(0 0 8px rgb(52 211 153 / 0.5))" : "drop-shadow(0 0 8px rgb(251 191 36 / 0.5))";

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <svg width="160" height="160" viewBox="0 0 160 160" style={{ filter: glowColor }}>
          <circle cx="80" cy="80" r={radius} fill="none" className="stroke-secondary" strokeWidth="8" />
          <motion.circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            className={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
            transform="rotate(-90 80 80)"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-4xl font-display font-bold text-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            data-testid="text-score"
          >
            {score}
          </motion.span>
          <span className="text-xs text-muted-foreground">/ 100</span>
        </div>
      </div>
    </div>
  );
}

export default function Result() {
  const [_, params] = useRoute("/result/:id");
  const [__, setLocation] = useLocation();
  const id = params ? parseInt(params.id) : 0;

  const { data: assessment, isLoading, error } = useAssessment(id);

  if (isLoading) {
    return (
      <Layout>
        <div className="flex h-[60vh] items-center justify-center flex-col gap-4">
          <div className="relative">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
            <div className="absolute inset-0 w-10 h-10 bg-primary/20 blur-xl rounded-full" />
          </div>
          <p className="text-muted-foreground animate-pulse">Generating recommendation...</p>
        </div>
      </Layout>
    );
  }

  if (error || !assessment) {
    return (
      <Layout>
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold mb-4" data-testid="text-not-found">Assessment not found</h2>
          <button
            onClick={() => setLocation("/")}
            className="text-primary hover:underline"
            data-testid="link-start-new"
          >
            Start new assessment
          </button>
        </div>
      </Layout>
    );
  }

  const { isRecommended, category, score, reasoning } = assessment;

  const categoryToVisualType: Record<string, string> = {
    "Next Best Action": "action_card",
    "Conversational Guidance": "phrasing_bubble",
    "Intelligent Contextual Insight": "insight_panel",
    "Risk & Compliance Guardrail": "alert",
    "Real-Time Call Health Indicator": "health_gauge",
    "Post-Call Coaching Insight": "coaching_card",
    "Preventive Intervention": "preventive_shield",
    "Opportunity Amplification": "opportunity_spark",
    "Knowledge Bridging": "knowledge_book",
  };
  const visualType = categoryToVisualType[category || ""] || "insight_panel";

  const theme = isRecommended
    ? {
        icon: CheckCircle,
        color: "text-emerald-400",
        bg: "bg-emerald-500/5",
        border: "border-emerald-500/20",
        gradient: "from-emerald-500/10 to-cyan-500/10",
        title: "Recommended Candidate",
        sub: `This use case is a strong fit for ${category}`
      }
    : {
        icon: XCircle,
        color: "text-amber-400",
        bg: "bg-amber-500/5",
        border: "border-amber-500/20",
        gradient: "from-amber-500/10 to-orange-500/10",
        title: "Not a Strong Fit",
        sub: "Consider alternative approaches"
      };

  const Icon = theme.icon;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto pb-12">
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-3xl font-display font-bold text-foreground" data-testid="text-assessment-title">{assessment.title}</h1>
          <p className="text-muted-foreground text-lg" data-testid="text-assessment-desc">{assessment.description || "No description provided"}</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid gap-8 md:grid-cols-5"
        >
          <div className="md:col-span-3 space-y-6">
            <div className={cn(
              "rounded-2xl p-8 border relative overflow-hidden",
              theme.bg, theme.border
            )}>
              <div className={cn("absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl bg-gradient-to-br opacity-30 pointer-events-none", theme.gradient)} />

              <div className="relative z-10 flex flex-col h-full justify-between gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className={cn("w-7 h-7", theme.color)} />
                    <span className={cn("font-bold tracking-tight text-sm uppercase", theme.color)} data-testid="text-recommendation-status">
                      {theme.title}
                    </span>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3" data-testid="text-category">
                    {isRecommended ? category : "Consider Alternatives"}
                  </h2>

                  <p className="text-base text-muted-foreground leading-relaxed">
                    {theme.sub}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground uppercase tracking-wider text-xs">Why this result</h3>
                  <div className="p-4 bg-secondary/30 backdrop-blur rounded-xl border border-border/30 text-sm text-foreground leading-relaxed" data-testid="text-reasoning">
                    {reasoning || "Based on your responses, this use case matches our criteria for this category."}
                  </div>
                </div>

                <ResultDetails category={category || ""} isRecommended={isRecommended} />
              </div>
            </div>

            {isRecommended && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-card/80 backdrop-blur rounded-2xl p-8 border border-border/50"
              >
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2" data-testid="text-visual-heading">
                  <Sparkles className="w-5 h-5 text-primary" />
                  What this looks like in-product
                </h3>
                <VisualPreview visualType={visualType} category={category || ""} />
              </motion.div>
            )}
          </div>

          <div className="md:col-span-2 space-y-6">
            <div className="bg-card/80 backdrop-blur rounded-2xl p-6 border border-border/50 glow-border">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-6 text-center">Fit Score</h3>
              <ScoreRing score={score} isRecommended={isRecommended} />
            </div>

            <div className="bg-card/80 backdrop-blur rounded-2xl p-6 border border-border/50 space-y-4">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Next Steps</h3>

              <button
                onClick={() => setLocation("/")}
                className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-primary to-cyan-500 text-primary-foreground hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                data-testid="button-new-evaluation"
              >
                <RefreshCcw className="w-4 h-4" />
                Start New Evaluation
              </button>

              <button
                className="w-full py-3 rounded-xl font-medium bg-secondary text-foreground hover:bg-secondary/80 transition-all flex items-center justify-center gap-2"
                data-testid="button-share"
              >
                <Share2 className="w-4 h-4" />
                Share Result
              </button>

              <Link
                href="/explore"
                className="w-full py-3 rounded-xl font-medium text-muted-foreground hover:text-foreground transition-all flex items-center justify-center gap-2 text-sm"
                data-testid="link-explore-types"
              >
                <Compass className="w-4 h-4" />
                Explore all AI suggestion types
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
