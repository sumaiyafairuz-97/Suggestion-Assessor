import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Zap, MessageSquareText, BrainCircuit, ShieldAlert, Activity, GraduationCap, Shield, Sparkles, BookOpen, Clock, Target, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import Layout from "@/components/Layout";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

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


const CATEGORIES = [
  {
    name: "Next Best Action",
    icon: Zap,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    images: [
      { src: nbaImage1, caption: "Fraud claim — file dispute and issue temp credit" },
      { src: nbaImage2, caption: "Mobile deposit — walk through feature setup" },
      { src: nbaImage3, caption: "Overdraft fee — waive as courtesy for good history" },
    ],
    oneLiner: "Recommends the single most relevant next step at a decision point.",
    need: "Reduce decision fatigue when multiple paths exist",
    trigger: "A clear decision point where the specialist must choose what to do next",
    value: "Faster resolution and fewer missteps by surfacing the highest-value action",
    tier: "core",
  },
  {
    name: "Conversational Guidance",
    icon: MessageSquareText,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
    images: [
      { src: cgImage1, caption: "Frustrated customer — empathetic de-escalation phrasing" },
      { src: cgImage2, caption: "Fee confusion — clear and simple explanation" },
      { src: cgImage3, caption: "Collections conversation — respectful, solution-focused tone" },
    ],
    oneLiner: "Suggests phrasing, tone, or empathy cues during sensitive moments.",
    need: "Navigate emotionally charged or confusing conversations",
    trigger: "Frustration, confusion, or sensitive language detected in the conversation",
    value: "Helps specialists respond with clarity and empathy, improving customer reassurance",
    tier: "core",
  },
  {
    name: "Intelligent Contextual Insight",
    icon: BrainCircuit,
    color: "text-teal-400",
    bg: "bg-teal-500/10",
    border: "border-teal-500/20",
    images: [
      { src: insightImage1, caption: "Payment pattern change — possible hardship detected" },
      { src: insightImage2, caption: "Digital banking opportunity — high call volume, no app usage" },
      { src: insightImage3, caption: "Unusual spending alert — verify with customer" },
    ],
    oneLiner: "Synthesizes multiple data points into a meaningful interpretation.",
    need: "Understand what a situation means, not just what it is",
    trigger: "Multiple data points combine into a pattern that requires interpretation",
    value: "Turns raw data into understanding so specialists approach with the right strategy",
    tier: "core",
  },
  {
    name: "Risk & Compliance Guardrail",
    icon: ShieldAlert,
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    images: [
      { src: riskImage1, caption: "Reg E dispute timeframe — outside 60-day window" },
      { src: riskImage2, caption: "Collections disclosure — Mini Miranda required" },
      { src: riskImage3, caption: "Authentication failed — additional verification needed" },
    ],
    oneLiner: "Alerts when required steps are missing or a risk threshold is crossed.",
    need: "Prevent compliance violations and costly errors",
    trigger: "A required step is about to be skipped or a compliance threshold is crossed",
    value: "Protects both the customer and the organization from regulatory or operational risk",
    tier: "core",
  },
  {
    name: "Real-Time Call Health Indicator",
    icon: Activity,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
    images: [
      { src: healthImage1, caption: "Call going well — positive sentiment, good time for feedback" },
      { src: healthImage2, caption: "Customer losing patience — impatient sentiment, needs attention" },
      { src: healthImage3, caption: "Escalation likely — angry sentiment, immediate action needed" },
    ],
    oneLiner: "Monitors interaction quality and flags negative trends as they develop.",
    need: "Course-correct before an interaction deteriorates",
    trigger: "Sentiment or quality trends negatively during a live conversation",
    value: "Gives specialists a window to recover before the customer disengages",
    tier: "core",
  },
  {
    name: "Post-Call Coaching Insight",
    icon: GraduationCap,
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
    images: [
      { src: coachingImage1, caption: "Excellent fraud handling — strong empathy, score 94" },
      { src: coachingImage2, caption: "Fee dispute needs improvement — missed de-escalation, score 68" },
      { src: coachingImage3, caption: "Strong collections call — compliance met, score 91" },
    ],
    oneLiner: "Offers reflective, actionable feedback after an interaction is complete.",
    need: "Support continuous improvement through personalized coaching",
    trigger: "After the interaction is complete, during reflection or review",
    value: "Builds specialist capability over time with specific, actionable feedback",
    tier: "core",
  },
  {
    name: "Preventive Intervention",
    icon: Shield,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    images: [
      { src: preventiveImage1, caption: "Supervisor request — acknowledge concern and offer resolution" },
      { src: preventiveImage2, caption: "Charge-off risk — present settlement before it's too late" },
      { src: preventiveImage3, caption: "Account closure warning — retention needed" },
    ],
    oneLiner: "Anticipates and helps prevent negative outcomes before they occur.",
    need: "Stop escalations, repeat contacts, or trust breakdowns before they happen",
    trigger: "Early signals suggest a negative outcome is likely — rising frustration, repeated contact, or pattern mismatch",
    value: "Reduces escalations and repeat contacts by intervening at the right moment",
    tier: "extended",
  },
  {
    name: "Opportunity Amplification",
    icon: Sparkles,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    images: [
      { src: opportunityImage1, caption: "Cross-sell — pre-approved credit card for checking customer" },
      { src: opportunityImage2, caption: "Expansion — savings account for high-balance customer" },
      { src: opportunityImage3, caption: "Retention — overdraft protection to save on fees" },
    ],
    oneLiner: "Improves the customer's experience beyond baseline resolution.",
    need: "Elevate outcomes when there's a clear opportunity to help further",
    trigger: "Core issue resolved and an opportunity to meaningfully improve the experience is detected",
    value: "Leaves the customer better off — framed as their benefit, not a revenue play",
    tier: "extended",
  },
  {
    name: "Knowledge Bridging",
    icon: BookOpen,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    images: [
      { src: knowledgeImage1, caption: "Chargeback process — dispute procedure and timeframes" },
      { src: knowledgeImage2, caption: "Password reset — step-by-step mobile app procedure" },
      { src: knowledgeImage3, caption: "Collections payment options — plan policies and authority" },
    ],
    oneLiner: "Surfaces the right policy or process at the moment it's needed.",
    need: "Fill gaps in recall or training for complex or evolving procedures",
    trigger: "Specialist encounters a complex, updated, or infrequently used policy during a live interaction",
    value: "Ensures accurate guidance without manual searching, especially for newer specialists",
    tier: "extended",
  },
];

const SPECTRUM_LEVELS = [
  {
    label: "Information",
    description: "Showing data as-is",
    color: "bg-slate-500",
    textColor: "text-slate-300",
    example: "Account balance: $142.50",
  },
  {
    label: "Interpretation",
    description: "Explaining what data means",
    color: "bg-blue-500",
    textColor: "text-blue-400",
    example: "This customer's usage dropped 40% — likely considering alternatives",
  },
  {
    label: "Guidance",
    description: "Recommending what to do",
    color: "bg-violet-500",
    textColor: "text-violet-400",
    example: "Offer the loyalty discount — it resolves 68% of similar cases",
  },
  {
    label: "Prevention",
    description: "Stopping harm before it happens",
    color: "bg-amber-500",
    textColor: "text-amber-400",
    example: "Escalation risk detected — summarize and offer a concrete next step",
  },
];

const GUARDRAILS = [
  {
    icon: Clock,
    title: "Timing is everything",
    description: "A suggestion that arrives too early is noise. Too late is useless. The best interventions match the moment of need precisely.",
  },
  {
    icon: Target,
    title: "Actionability over information",
    description: "The strongest suggestions tell someone what to do, not just what's happening. Prefer direction over description.",
  },
  {
    icon: Eye,
    title: "Explainability builds trust",
    description: "If users can't understand why a suggestion appeared, they'll ignore it. Show the reasoning, not just the recommendation.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.4, ease: "easeOut" },
  }),
};

export default function Explore() {
  return (
    <Layout>
      <div className="max-w-5xl mx-auto pb-16">
        <div className="mb-4">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-back-home">
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight mb-4" data-testid="text-explore-title">
            AI Suggestion{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Types</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
            AI suggestions aren't one-size-fits-all. They vary by the user's need, the timing of the intervention, and the outcome they drive. This guide covers all nine suggestion types in the EVEE framework.
          </p>
        </motion.div>

        <section className="mb-16">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-xl font-display font-bold text-foreground" data-testid="text-core-heading">Core Categories</h2>
            <Badge variant="secondary" className="no-default-active-elevate">6 types</Badge>
          </div>
          <p className="text-sm text-muted-foreground mb-8">The foundation of the EVEE framework. These cover the most common AI suggestion patterns.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CATEGORIES.filter(c => c.tier === "core").map((cat, i) => (
              <motion.div key={cat.name} custom={i} initial="hidden" animate="visible" variants={fadeUp}>
                <CategoryCard category={cat} />
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-xl font-display font-bold text-foreground" data-testid="text-extended-heading">Extended Categories</h2>
            <Badge variant="outline" className="no-default-active-elevate border-accent/30 text-accent">Gated</Badge>
          </div>
          <p className="text-sm text-muted-foreground mb-8">These appear only when user answers strongly support them. If not, the system falls back to the core six.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CATEGORIES.filter(c => c.tier === "extended").map((cat, i) => (
              <motion.div key={cat.name} custom={i + 6} initial="hidden" animate="visible" variants={fadeUp}>
                <CategoryCard category={cat} />
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-xl font-display font-bold text-foreground mb-2" data-testid="text-spectrum-heading">The Suggestion Spectrum</h2>
          <p className="text-sm text-muted-foreground mb-8">AI suggestions fall along a spectrum from passive to proactive.</p>

          <Card className="p-6 md:p-8 bg-card/60 backdrop-blur border-border/30">
            <div className="flex flex-col gap-0">
              {SPECTRUM_LEVELS.map((level, i) => (
                <div key={level.label} className="flex items-stretch gap-4 md:gap-6">
                  <div className="flex flex-col items-center">
                    <div className={cn("w-4 h-4 rounded-full shrink-0 shadow-lg", level.color)} style={{ boxShadow: `0 0 12px hsl(var(--ring) / 0.3)` }} />
                    {i < SPECTRUM_LEVELS.length - 1 && (
                      <div className="w-0.5 flex-1 bg-border/30" />
                    )}
                  </div>
                  <div className={cn("pb-8", i === SPECTRUM_LEVELS.length - 1 && "pb-0")}>
                    <div className="flex items-center gap-3 mb-1 flex-wrap">
                      <span className={cn("text-sm font-bold uppercase tracking-wider", level.textColor)} data-testid={`text-spectrum-${level.label.toLowerCase()}`}>
                        {level.label}
                      </span>
                      <span className="text-xs text-muted-foreground/60">{level.description}</span>
                    </div>
                    <p className="text-sm text-muted-foreground italic">"{level.example}"</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-border/20">
              <div className="flex items-center justify-between text-xs text-muted-foreground/60">
                <span>Passive</span>
                <div
                  className="flex-1 mx-4 h-1.5 rounded-full"
                  style={{
                    background: "linear-gradient(90deg, rgb(100 116 139) 0%, rgb(59 130 246) 33%, rgb(139 92 246) 66%, rgb(245 158 11) 100%)"
                  }}
                />
                <span>Proactive</span>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-2" data-testid="text-guardrails-heading">Design Guardrails</h2>
          <p className="text-sm text-muted-foreground mb-8">Principles to keep AI suggestions helpful, not harmful.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {GUARDRAILS.map((guardrail, i) => (
              <motion.div key={guardrail.title} custom={i} initial="hidden" animate="visible" variants={fadeUp}>
                <Card className="p-6 h-full bg-card/60 backdrop-blur border-border/30">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                      <guardrail.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1.5" data-testid={`text-guardrail-${i}`}>{guardrail.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{guardrail.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}

function ImageCarousel({ images, categoryName }: { images: VisualExample[]; categoryName: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slug = categoryName.toLowerCase().replace(/\s+/g, "-");

  const goTo = (index: number) => {
    setCurrentIndex(index);
  };

  const prev = () => {
    setCurrentIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const next = () => {
    setCurrentIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  return (
    <div className="mt-5 pt-4 border-t border-border/20">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          UI Pattern Examples
        </p>
        <span className="text-xs text-muted-foreground/60">
          {currentIndex + 1} / {images.length}
        </span>
      </div>

      <div className="relative" data-testid={`carousel-${slug}`}>
        <div className="overflow-hidden rounded-lg border border-border/30 shadow-lg shadow-black/20">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentIndex}
              src={images[currentIndex].src}
              alt={`${categoryName} UI pattern — ${images[currentIndex].caption}`}
              className="w-full block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              data-testid={`img-category-${slug}-${currentIndex}`}
            />
          </AnimatePresence>
        </div>

        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 border border-white/10 flex items-center justify-center text-white transition-colors"
              data-testid={`carousel-prev-${slug}`}
              aria-label="Previous example"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 border border-white/10 flex items-center justify-center text-white transition-colors"
              data-testid={`carousel-next-${slug}`}
              aria-label="Next example"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      <p className="text-xs text-muted-foreground mt-2" data-testid={`carousel-caption-${slug}`}>
        {images[currentIndex].caption}
      </p>

      {images.length > 1 && (
        <div className="flex items-center justify-center gap-1.5 mt-3">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={cn(
                "w-2 h-2 rounded-full transition-all",
                i === currentIndex
                  ? "bg-primary w-4"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
              )}
              data-testid={`carousel-dot-${slug}-${i}`}
              aria-label={`Go to example ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function CategoryCard({ category }: { category: typeof CATEGORIES[number] }) {
  const Icon = category.icon;
  return (
    <Card className="p-6 h-full bg-card/60 backdrop-blur border-border/30 hover:border-primary/20 transition-colors" data-testid={`card-category-${category.name.toLowerCase().replace(/\s+/g, "-")}`}>
      <div className="flex items-start gap-4 mb-5">
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border", category.bg, category.border)}>
          <Icon className={cn("w-5 h-5", category.color)} />
        </div>
        <div className="min-w-0">
          <h3 className="font-bold text-foreground text-base">{category.name}</h3>
          <p className="text-sm text-muted-foreground mt-0.5">{category.oneLiner}</p>
        </div>
      </div>

      <div className="space-y-3 text-sm">
        <div>
          <span className="font-medium text-foreground">Need: </span>
          <span className="text-muted-foreground">{category.need}</span>
        </div>
        <div>
          <span className="font-medium text-foreground">Trigger: </span>
          <span className="text-muted-foreground">{category.trigger}</span>
        </div>
        <div>
          <span className="font-medium text-foreground">Value: </span>
          <span className="text-muted-foreground">{category.value}</span>
        </div>
      </div>

      {category.images && category.images.length > 0 && (
        <ImageCarousel images={category.images} categoryName={category.name} />
      )}

    </Card>
  );
}
