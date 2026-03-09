import { useRoute, useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { Loader2, CheckCircle, XCircle, RefreshCcw, Share2, Sparkles, AlertTriangle, MessageSquareText, BrainCircuit, Activity, BookOpen, Send, Info, Compass, ChevronDown, HelpCircle, CheckSquare } from "lucide-react";
import Layout from "@/components/Layout";
import { useAssessment, useQuestions } from "@/hooks/use-assessments";
import { cn } from "@/lib/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

import nbaImage1 from "@assets/Next_Best_Action_1_1773043345528.png";
import nbaImage2 from "@assets/Next_Best_Action-2_1773043345529.png";
import nbaImage3 from "@assets/Next_Best_Action_3_1773043345529.png";
import cgImage1 from "@assets/Conversational_Guidance_1_1773043776246.png";
import cgImage2 from "@assets/Conversational_Guidance_2_1773043776246.png";
import cgImage3 from "@assets/Conversational_Guidance_3_1773043776247.png";
import insightImage1 from "@assets/Intelligent_Contextual_Insight_1_1773043776247.png";
import insightImage2 from "@assets/Intelligent_Contextual_Insight_2_1773043776247.png";
import insightImage3 from "@assets/Intelligent_Contextual_Insight_3_1773043776244.png";
import riskImage1 from "@assets/Risk_&_Compliance_Guardrail_1_1773043345528.png";
import riskImage2 from "@assets/Risk_&_Compliance_Guardrail_2_1773043345528.png";
import riskImage3 from "@assets/Risk_&_Compliance_Guardrail_3_1773043345528.png";
import healthImage1 from "@assets/Real-Time_Call_Health_Indicator_1_1773043345527.png";
import healthImage2 from "@assets/Real-Time_Call_Health_Indicator_2_1773043345527.png";
import healthImage3 from "@assets/Real-Time_Call_Health_Indicator_3_1773043345527.png";
import coachingImage1 from "@assets/Post-Call_Coaching_1_1773043776244.png";
import coachingImage2 from "@assets/Post-Call_Coaching_2_1773043776245.png";
import coachingImage3 from "@assets/Post-Call_Coaching_3_1773043776246.png";
import preventiveImage1 from "@assets/Preventive_Intervention_1_1773043345526.png";
import preventiveImage2 from "@assets/Preventive_Intervention_2_1773043345526.png";
import preventiveImage3 from "@assets/Preventive_Intervention_3_1773043345527.png";
import opportunityImage1 from "@assets/Opportunity_Amplification_1_1773043345524.png";
import opportunityImage2 from "@assets/Opportunity_Amplification_2_1773043345525.png";
import opportunityImage3 from "@assets/Opportunity_Amplification_3_1773043345526.png";
import knowledgeImage1 from "@assets/Knowledge_Bridging_1_1773043345522.png";
import knowledgeImage2 from "@assets/Knowledge_Bridging_2_1773043345523.png";
import knowledgeImage3 from "@assets/Knowledge_Bridging_3_1773043345523.png";

interface VisualExample {
  src: string;
  caption: string;
}

const IMAGE_MAP: Record<string, VisualExample[]> = {
  action_card: [
    { src: nbaImage1, caption: "Fraud claim — file dispute and issue temp credit" },
    { src: nbaImage2, caption: "Mobile deposit — walk through feature setup" },
    { src: nbaImage3, caption: "Overdraft fee — waive as courtesy for good history" },
  ],
  phrasing_bubble: [
    { src: cgImage1, caption: "Frustrated customer — empathetic de-escalation phrasing" },
    { src: cgImage2, caption: "Fee confusion — clear and simple explanation" },
    { src: cgImage3, caption: "Collections conversation — respectful, solution-focused tone" },
  ],
  insight_panel: [
    { src: insightImage1, caption: "Payment pattern change — possible hardship detected" },
    { src: insightImage2, caption: "Digital banking opportunity — high call volume, no app usage" },
    { src: insightImage3, caption: "Unusual spending alert — verify with customer" },
  ],
  alert: [
    { src: riskImage1, caption: "Reg E dispute timeframe — outside 60-day window" },
    { src: riskImage2, caption: "Collections disclosure — Mini Miranda required" },
    { src: riskImage3, caption: "Authentication failed — additional verification needed" },
  ],
  health_gauge: [
    { src: healthImage1, caption: "Call going well — positive sentiment, good time for feedback" },
    { src: healthImage2, caption: "Customer losing patience — impatient sentiment, needs attention" },
    { src: healthImage3, caption: "Escalation likely — angry sentiment, immediate action needed" },
  ],
  coaching_card: [
    { src: coachingImage1, caption: "Excellent fraud handling — strong empathy, score 94" },
    { src: coachingImage2, caption: "Fee dispute needs improvement — missed de-escalation, score 68" },
    { src: coachingImage3, caption: "Strong collections call — compliance met, score 91" },
  ],
  preventive_shield: [
    { src: preventiveImage1, caption: "Supervisor request — acknowledge concern and offer resolution" },
    { src: preventiveImage2, caption: "Charge-off risk — present settlement before it's too late" },
    { src: preventiveImage3, caption: "Account closure warning — retention needed" },
  ],
  opportunity_spark: [
    { src: opportunityImage1, caption: "Cross-sell — pre-approved credit card for checking customer" },
    { src: opportunityImage2, caption: "Expansion — savings account for high-balance customer" },
    { src: opportunityImage3, caption: "Retention — overdraft protection to save on fees" },
  ],
  knowledge_book: [
    { src: knowledgeImage1, caption: "Chargeback process — dispute procedure and timeframes" },
    { src: knowledgeImage2, caption: "Password reset — step-by-step mobile app procedure" },
    { src: knowledgeImage3, caption: "Collections payment options — plan policies and authority" },
  ],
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

function AnswerBreakdown({ answers }: { answers: Record<string, string | string[]> }) {
  const { data: questions, isLoading } = useQuestions();

  if (isLoading || !questions) return null;

  const answeredQuestions = questions.filter(q => answers[q.id] !== undefined);
  if (answeredQuestions.length === 0) return null;

  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="answers" className="border-border/30">
        <AccordionTrigger className="text-sm font-semibold text-muted-foreground uppercase tracking-wider hover:no-underline py-3" data-testid="button-toggle-answers">
          <span className="flex items-center gap-2">
            <CheckSquare className="w-4 h-4" />
            Your Answers ({answeredQuestions.length} questions)
          </span>
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-4 pt-2">
            {answeredQuestions.map((question, idx) => {
              const rawAnswer = answers[question.id];
              const selectedIds = Array.isArray(rawAnswer) ? rawAnswer : [rawAnswer];
              const selectedLabels = selectedIds
                .map(id => question.options.find(o => o.id === id)?.label || id)
                .filter(Boolean);

              return (
                <div key={question.id} className="p-4 bg-secondary/20 rounded-xl border border-border/20" data-testid={`card-answer-${idx}`}>
                  <p className="text-xs text-muted-foreground mb-1.5">Q{idx + 1}</p>
                  <p className="text-sm font-medium text-foreground mb-2">{question.text}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedLabels.map((label, i) => (
                      <span key={i} className="inline-flex items-center gap-1 text-xs bg-primary/10 text-primary border border-primary/20 rounded-lg px-2.5 py-1">
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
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

                {assessment.answers && (
                  <AnswerBreakdown answers={assessment.answers as Record<string, string | string[]>} />
                )}
              </div>
            </div>

            {isRecommended && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-card/80 backdrop-blur rounded-2xl p-8 border border-border/50"
              >
                <h3 className="text-lg font-bold mb-1 flex items-center gap-2" data-testid="text-visual-heading">
                  <Sparkles className="w-5 h-5 text-primary" />
                  UI Pattern Example
                </h3>
                <p className="text-xs text-muted-foreground mb-6">
                  This is a general example of how this suggestion type could appear — not a design for your specific use case.
                </p>
                <VisualPreview visualType={visualType} category={category || ""} />
              </motion.div>
            )}
          </div>

          <div className="md:col-span-2 space-y-6">
            <div className="bg-card/80 backdrop-blur rounded-2xl p-6 border border-border/50 glow-border">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-6 text-center">Fit Score</h3>
              <ScoreRing score={score} isRecommended={isRecommended} />
              <div className="mt-5 flex items-start gap-2 p-3 rounded-lg bg-secondary/20 border border-border/20">
                <HelpCircle className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <p className="text-xs text-muted-foreground leading-relaxed" data-testid="text-score-explanation">
                  This measures how well your use case aligns with an AI suggestion pattern — not how valuable your idea is. A lower score just means it may be better served by other approaches.
                </p>
              </div>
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
