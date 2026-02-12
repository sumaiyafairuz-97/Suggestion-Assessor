import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Zap, MessageSquareText, BrainCircuit, ShieldAlert, Activity, GraduationCap, Shield, Sparkles, BookOpen, AlertTriangle, Clock, Target, Eye } from "lucide-react";
import Layout from "@/components/Layout";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const CATEGORIES = [
  {
    name: "Next Best Action",
    icon: Zap,
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-950/30",
    border: "border-blue-200/60 dark:border-blue-800/40",
    oneLiner: "Recommends the single most relevant next step at a decision point.",
    need: "Reduce decision fatigue when multiple paths exist",
    trigger: "A clear decision point where the specialist must choose what to do next",
    value: "Faster resolution and fewer missteps by surfacing the highest-value action",
    example: "Customer mentions 'login issue' during a billing call. Suggestion: 'Offer guided password reset via mobile app — resolves 73% of similar cases.'",
    tier: "core",
  },
  {
    name: "Conversational Guidance",
    icon: MessageSquareText,
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50 dark:bg-violet-950/30",
    border: "border-violet-200/60 dark:border-violet-800/40",
    oneLiner: "Suggests phrasing, tone, or empathy cues during sensitive moments.",
    need: "Navigate emotionally charged or confusing conversations",
    trigger: "Frustration, confusion, or sensitive language detected in the conversation",
    value: "Helps specialists respond with clarity and empathy, improving customer reassurance",
    example: "Frustrated sentiment detected after a fee dispute. Suggestion: 'I understand this is frustrating. Let me walk you through exactly what happened and how we can fix it.'",
    tier: "core",
  },
  {
    name: "Intelligent Contextual Insight",
    icon: BrainCircuit,
    color: "text-teal-600 dark:text-teal-400",
    bg: "bg-teal-50 dark:bg-teal-950/30",
    border: "border-teal-200/60 dark:border-teal-800/40",
    oneLiner: "Synthesizes multiple data points into a meaningful interpretation.",
    need: "Understand what a situation means, not just what it is",
    trigger: "Multiple data points combine into a pattern that requires interpretation",
    value: "Turns raw data into understanding so specialists approach with the right strategy",
    example: "Recurring fee questions + low digital usage. Insight: 'Customer likely needs a visual breakdown of charges, not just a policy explanation.'",
    tier: "core",
  },
  {
    name: "Risk & Compliance Guardrail",
    icon: ShieldAlert,
    color: "text-red-600 dark:text-red-400",
    bg: "bg-red-50 dark:bg-red-950/30",
    border: "border-red-200/60 dark:border-red-800/40",
    oneLiner: "Alerts when required steps are missing or a risk threshold is crossed.",
    need: "Prevent compliance violations and costly errors",
    trigger: "A required step is about to be skipped or a compliance threshold is crossed",
    value: "Protects both the customer and the organization from regulatory or operational risk",
    example: "Specialist prepares to close call without identity verification. Alert: 'Pause — Verification step missing. Confirm DOB before proceeding.'",
    tier: "core",
  },
  {
    name: "Real-Time Call Health Indicator",
    icon: Activity,
    color: "text-orange-600 dark:text-orange-400",
    bg: "bg-orange-50 dark:bg-orange-950/30",
    border: "border-orange-200/60 dark:border-orange-800/40",
    oneLiner: "Monitors interaction quality and flags negative trends as they develop.",
    need: "Course-correct before an interaction deteriorates",
    trigger: "Sentiment or quality trends negatively during a live conversation",
    value: "Gives specialists a window to recover before the customer disengages",
    example: "Prolonged silence and negative sentiment trend. Indicator: 'Engagement is dropping — consider checking in with the customer.'",
    tier: "core",
  },
  {
    name: "Post-Call Coaching Insight",
    icon: GraduationCap,
    color: "text-indigo-600 dark:text-indigo-400",
    bg: "bg-indigo-50 dark:bg-indigo-950/30",
    border: "border-indigo-200/60 dark:border-indigo-800/40",
    oneLiner: "Offers reflective, actionable feedback after an interaction is complete.",
    need: "Support continuous improvement through personalized coaching",
    trigger: "After the interaction is complete, during reflection or review",
    value: "Builds specialist capability over time with specific, actionable feedback",
    example: "Call complete. Insight: 'Great job de-escalating. Next time, try acknowledging the concern before explaining the policy — it tends to reduce follow-up calls.'",
    tier: "core",
  },
  {
    name: "Preventive Intervention",
    icon: Shield,
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    border: "border-amber-200/60 dark:border-amber-800/40",
    oneLiner: "Anticipates and helps prevent negative outcomes before they occur.",
    need: "Stop escalations, repeat contacts, or trust breakdowns before they happen",
    trigger: "Early signals suggest a negative outcome is likely — rising frustration, repeated contact, or pattern mismatch",
    value: "Reduces escalations and repeat contacts by intervening at the right moment",
    example: "Customer has called 3 times about the same issue + rising frustration. Intervention: 'Escalation risk detected. Summarize prior interactions and offer a concrete next step.'",
    tier: "extended",
  },
  {
    name: "Opportunity Amplification",
    icon: Sparkles,
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    border: "border-emerald-200/60 dark:border-emerald-800/40",
    oneLiner: "Improves the customer's experience beyond baseline resolution.",
    need: "Elevate outcomes when there's a clear opportunity to help further",
    trigger: "Core issue resolved and an opportunity to meaningfully improve the experience is detected",
    value: "Leaves the customer better off — framed as their benefit, not a revenue play",
    example: "Issue resolved. Customer has unused auto-alert feature. Suggestion: 'Customer may benefit from enabling automatic balance alerts to avoid this issue in the future.'",
    tier: "extended",
  },
  {
    name: "Knowledge Bridging",
    icon: BookOpen,
    color: "text-cyan-600 dark:text-cyan-400",
    bg: "bg-cyan-50 dark:bg-cyan-950/30",
    border: "border-cyan-200/60 dark:border-cyan-800/40",
    oneLiner: "Surfaces the right policy or process at the moment it's needed.",
    need: "Fill gaps in recall or training for complex or evolving procedures",
    trigger: "Specialist encounters a complex, updated, or infrequently used policy during a live interaction",
    value: "Ensures accurate guidance without manual searching, especially for newer specialists",
    example: "Specialist navigates to refund flow. Micro-guidance: 'Updated policy (Jan 2026): Refunds over $200 now require supervisor approval. See KB-4421.'",
    tier: "extended",
  },
];

const SPECTRUM_LEVELS = [
  {
    label: "Information",
    description: "Showing data as-is",
    color: "bg-slate-200 dark:bg-slate-700",
    textColor: "text-slate-700 dark:text-slate-300",
    example: "Account balance: $142.50",
  },
  {
    label: "Interpretation",
    description: "Explaining what data means",
    color: "bg-blue-200 dark:bg-blue-800",
    textColor: "text-blue-700 dark:text-blue-300",
    example: "This customer's usage dropped 40% — likely considering alternatives",
  },
  {
    label: "Guidance",
    description: "Recommending what to do",
    color: "bg-violet-200 dark:bg-violet-800",
    textColor: "text-violet-700 dark:text-violet-300",
    example: "Offer the loyalty discount — it resolves 68% of similar cases",
  },
  {
    label: "Prevention",
    description: "Stopping harm before it happens",
    color: "bg-amber-200 dark:bg-amber-800",
    textColor: "text-amber-700 dark:text-amber-300",
    example: "Escalation risk detected — summarize and offer a concrete next step",
  },
];

const GUARDRAILS = [
  {
    icon: AlertTriangle,
    title: "Not everything needs AI",
    description: "Static documentation, clear UI labels, or well-structured workflows often solve the problem better than a dynamic suggestion.",
  },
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
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-back-home">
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
            AI Suggestion Types
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
            AI suggestions aren't one-size-fits-all. They vary by the user's need, the timing of the intervention, and the outcome they drive. This guide covers all nine suggestion types in the EVEE framework — six core categories and three extended categories that surface only when strongly supported.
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
            <Badge variant="outline" className="no-default-active-elevate">Gated</Badge>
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
          <p className="text-sm text-muted-foreground mb-8">AI suggestions fall along a spectrum from passive to proactive. Understanding where a use case sits helps choose the right pattern.</p>

          <Card className="p-6 md:p-8">
            <div className="flex flex-col gap-0">
              {SPECTRUM_LEVELS.map((level, i) => (
                <div key={level.label} className="flex items-stretch gap-4 md:gap-6">
                  <div className="flex flex-col items-center">
                    <div className={cn("w-4 h-4 rounded-full shrink-0 border-2 border-background ring-2", level.color.replace("bg-", "ring-"))} />
                    {i < SPECTRUM_LEVELS.length - 1 && (
                      <div className="w-0.5 flex-1 bg-border" />
                    )}
                  </div>
                  <div className={cn("pb-8", i === SPECTRUM_LEVELS.length - 1 && "pb-0")}>
                    <div className="flex items-center gap-3 mb-1 flex-wrap">
                      <span className={cn("text-sm font-bold uppercase tracking-wider", level.textColor)} data-testid={`text-spectrum-${level.label.toLowerCase()}`}>
                        {level.label}
                      </span>
                      <span className="text-xs text-muted-foreground">{level.description}</span>
                    </div>
                    <p className="text-sm text-foreground/70 italic">"{level.example}"</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-border/50">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Passive</span>
                <div className="flex-1 mx-4 h-1.5 rounded-full bg-gradient-to-r from-slate-200 via-blue-300 via-violet-300 to-amber-300 dark:from-slate-700 dark:via-blue-700 dark:via-violet-700 dark:to-amber-700" />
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
                <Card className="p-6 h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center shrink-0">
                      <guardrail.icon className="w-5 h-5 text-muted-foreground" />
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

function CategoryCard({ category }: { category: typeof CATEGORIES[number] }) {
  const Icon = category.icon;
  return (
    <Card className="p-6 h-full" data-testid={`card-category-${category.name.toLowerCase().replace(/\s+/g, "-")}`}>
      <div className="flex items-start gap-4 mb-5">
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", category.bg)}>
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

      <div className="mt-4 pt-4 border-t border-border/50">
        <p className="text-xs text-muted-foreground italic leading-relaxed">"{category.example}"</p>
      </div>
    </Card>
  );
}
