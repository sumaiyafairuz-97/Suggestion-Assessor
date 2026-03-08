import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { Question } from "@shared/schema";

// =============================================================================
// QUESTIONS & SCORING LOGIC
// =============================================================================

const QUESTIONS: Question[] = [
  {
    id: "trigger_clarity",
    text: "When would this guidance appear?",
    subtext: "A clear trigger is essential for contextual relevance.",
    type: "multi_select",
    options: [
      { id: "call_start", label: "At the start of a call, based on customer history or account data", value: 10, tags: ["preventive_intervention", "contextual_insight", "knowledge_bridging", "opportunity_amplification"] },
      { id: "decision_point", label: "At a clear decision point during the interaction", value: 10, tags: ["next_best_action"] },
      { id: "utterance_context", label: "When customer utterance connects to relevant context", value: 10, tags: ["contextual_insight"] },
      { id: "emotion_confusion", label: "When the customer sounds confused or frustrated", value: 10, tags: ["conversational_guidance", "real_time_health", "preventive_intervention"] },
      { id: "risk_threshold", label: "When a specific risk or compliance threshold is crossed", value: 10, tags: ["risk_guardrail", "preventive_intervention"] },
      { id: "completion", label: "Only after the task is complete", value: 5, tags: ["post_call_coaching"] },
      { id: "continuous", label: "Continuously, without a specific trigger", value: 0 },
    ]
  },
  {
    id: "missing_guidance_impact",
    text: "What happens if the user does NOT get this guidance?",
    subtext: "Strong suggestions prevent meaningful negative outcomes.",
    type: "multi_select",
    options: [
      { id: "wrong_decision", label: "A wrong or risky decision is likely", value: 10, tags: ["risk_guardrail", "next_best_action", "preventive_intervention"] },
      { id: "compliance_breach", label: "Compliance violation or missing required step", value: 10, tags: ["risk_guardrail"] },
      { id: "escalation_repeat", label: "Customer escalation or repeat contact is likely", value: 9, tags: ["preventive_intervention", "real_time_health"] },
      { id: "longer_resolution", label: "The issue takes longer to resolve", value: 8, tags: ["next_best_action", "contextual_insight", "knowledge_bridging"] },
      { id: "missed_opportunity", label: "A revenue or retention opportunity is missed", value: 8, tags: ["opportunity_amplification"] },
      { id: "worse_experience", label: "The experience is slightly worse, but manageable", value: 5, tags: ["conversational_guidance"] },
      { id: "nothing", label: "Nothing meaningful changes", value: 0 },
    ]
  },
  {
    id: "system_help_nature",
    text: "What is the system actually helping with?",
    subtext: "This helps determine the category of the suggestion.",
    type: "multi_select",
    options: [
      { id: "next_action", label: "Choosing the next best action or step", value: 10, tags: ["next_best_action"] },
      { id: "phrasing", label: "Figuring out how to phrase or say something", value: 8, tags: ["conversational_guidance"] },
      { id: "interpretation", label: "Understanding what a situation means (interpreting data)", value: 8, tags: ["contextual_insight"] },
      { id: "risk_flagging", label: "Flagging a risk, violation, or compliance gap", value: 9, tags: ["risk_guardrail"] },
      { id: "sentiment_tracking", label: "Monitoring the health or sentiment of the interaction", value: 8, tags: ["real_time_health"] },
      { id: "coaching_feedback", label: "Providing coaching or feedback after an interaction", value: 7, tags: ["post_call_coaching"] },
      { id: "preventing_issue", label: "Proactively preventing a problem before it escalates", value: 9, tags: ["preventive_intervention"] },
      { id: "upsell_opportunity", label: "Spotting an upsell, cross-sell, or retention opportunity", value: 8, tags: ["opportunity_amplification"] },
      { id: "display_data", label: "Surfacing knowledge or reference information", value: 6, tags: ["knowledge_bridging"] },
    ]
  },
  {
    id: "actionability",
    text: "Is there a clear, single action the user should take?",
    type: "single_choice",
    options: [
      { id: "yes_clear", label: "Yes, a specific step or button press", value: 10, tags: ["next_best_action"] },
      { id: "yes_prevent", label: "Yes, stop or change course to avoid a problem", value: 9, tags: ["risk_guardrail", "preventive_intervention"] },
      { id: "yes_soft", label: "Yes, a general strategy or approach", value: 7, tags: ["contextual_insight", "conversational_guidance", "opportunity_amplification"] },
      { id: "no", label: "No, it's just helpful context", value: 3, tags: ["knowledge_bridging", "post_call_coaching"] },
    ]
  },
  {
    id: "specialist_variability",
    text: "Does the value of this guidance change based on specialist experience?",
    subtext: "Personalization strengthens the candidacy of a suggestion.",
    type: "single_choice",
    options: [
      { id: "highly_variable", label: "Critical for new hires, optional for experts", value: 10, tags: ["personalization", "knowledge_bridging", "post_call_coaching"] },
      { id: "universal_value", label: "Universally valuable (e.g., safety/compliance)", value: 8, tags: ["risk_guardrail"] },
      { id: "interference_risk", label: "Might interfere with an expert's flow", value: 2 },
    ]
  },
  {
    id: "customer_outcome_clarity",
    text: "What are the customer benefits?",
    subtext: "AI suggestions should explicitly advance customer outcomes.",
    type: "multi_select",
    options: [
      { id: "faster_resolution", label: "Clearer and faster resolution", value: 10, tags: ["next_best_action"] },
      { id: "risk_avoidance", label: "Avoiding a compliance failure or safety risk", value: 10, tags: ["risk_guardrail", "preventive_intervention"] },
      { id: "reduced_frustration", label: "Reduced frustration or anxiety", value: 9, tags: ["conversational_guidance", "real_time_health"] },
      { id: "increased_confidence", label: "Increased confidence in the process", value: 8, tags: ["contextual_insight", "opportunity_amplification"] },
      { id: "skill_improvement", label: "Better specialist performance over time", value: 7, tags: ["post_call_coaching"] },
      { id: "operational_only", label: "Operational efficiency only", value: 5 },
    ]
  },
  {
    id: "data_complexity",
    text: "Does this require combining multiple data points?",
    subtext: "E.g., history + current sentiment + account status.",
    type: "single_choice",
    options: [
      { id: "complex_synthesis", label: "Yes, it synthesizes multiple signals", value: 9, tags: ["contextual_insight", "real_time_health", "preventive_intervention"] },
      { id: "pattern_detection", label: "Yes, it detects patterns or trends over time", value: 9, tags: ["opportunity_amplification", "post_call_coaching"] },
      { id: "simple_lookup", label: "No, it's a direct 1:1 mapping (If A, then B)", value: 7, tags: ["knowledge_bridging", "risk_guardrail"] },
      { id: "no_data", label: "No data required", value: 5 },
    ]
  },
  {
    id: "timeliness",
    text: "How time-sensitive is this guidance?",
    type: "single_choice",
    options: [
      { id: "critical_moment", label: "Crucial to have at the exact decision moment", value: 10, tags: ["risk_guardrail", "preventive_intervention"] },
      { id: "real_time", label: "Needs to update continuously during the interaction", value: 9, tags: ["real_time_health"] },
      { id: "within_workflow", label: "Useful anytime during the specific workflow", value: 7, tags: ["next_best_action", "contextual_insight", "opportunity_amplification"] },
      { id: "anytime", label: "Can be reviewed at the end of the day", value: 4, tags: ["post_call_coaching", "knowledge_bridging"] },
    ]
  }
];

const NEW_CATEGORIES = new Set(["preventive_intervention", "opportunity_amplification", "knowledge_bridging"]);
const NEW_CATEGORY_MIN_TAGS = 3;

function evaluateAssessment(responses: Record<string, string | string[]>) {
  let score = 0;
  const tagCounts: Record<string, number> = {};

  Object.entries(responses).forEach(([questionId, optionIds]) => {
    const question = QUESTIONS.find(q => q.id === questionId);
    if (!question) return;

    const ids = Array.isArray(optionIds) ? optionIds : [optionIds];
    const selectedOptions = ids
      .map(id => question.options.find(o => o.id === id))
      .filter(Boolean) as typeof question.options;

    if (selectedOptions.length === 0) return;

    const maxValue = Math.max(...selectedOptions.map(o => o.value));
    score += maxValue;

    const tagsForQuestion = new Set<string>();
    selectedOptions.forEach(option => {
      if (option.tags) {
        option.tags.forEach(tag => tagsForQuestion.add(tag));
      }
    });
    tagsForQuestion.forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });

  const maxPossibleScore = 79;
  const normalizedScore = (score / maxPossibleScore) * 100;

  let isRecommended = normalizedScore > 50;
  let category = "Information / Tooling";
  let reasoning = "This use case appears to be more informational than directional.";
  let example: string | null = "Show a static card with the relevant account details.";
  let visualType = "insight_panel";

  if (isRecommended) {
    const sortedTags = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]);

    let topTag: string | null = null;
    for (const [tag, count] of sortedTags) {
      if (NEW_CATEGORIES.has(tag)) {
        if (count >= NEW_CATEGORY_MIN_TAGS) {
          topTag = tag;
          break;
        }
      } else if (tag !== "personalization") {
        topTag = tag;
        break;
      }
    }

    if (!topTag && sortedTags.length > 0) {
      const fallback = sortedTags.find(([tag]) => !NEW_CATEGORIES.has(tag) && tag !== "personalization");
      topTag = fallback ? fallback[0] : sortedTags[0][0];
    }

    switch (topTag) {
      case "next_best_action":
        category = "Next Best Action";
        reasoning = "This fits 'Next Best Action' because it involves a clear trigger and a specific recommended step that improves resolution or efficiency.";
        example = "Trigger: Customer mentions 'login issue'. Suggestion: 'Offer guided password reset via mobile app'.";
        visualType = "action_card";
        break;
      case "risk_guardrail":
        category = "Risk & Compliance Guardrail";
        reasoning = "This fits 'Risk Guardrail' because preventing this omission is critical for compliance or avoiding negative outcomes.";
        example = "Trigger: Specialist prepares to close call without verification. Suggestion: 'Pause – Verification missing. Verify DOB before proceeding.'";
        visualType = "alert";
        break;
      case "conversational_guidance":
        category = "Conversational Guidance";
        reasoning = "This fits 'Conversational Guidance' because it helps with phrasing, empathy, or managing difficult emotional moments.";
        example = "Trigger: Frustrated sentiment detected. Suggestion: 'I know this is frustrating. Let's work through this step-by-step together.'";
        visualType = "phrasing_bubble";
        break;
      case "contextual_insight":
        category = "Intelligent Contextual Insight";
        reasoning = "This fits 'Contextual Insight' because it synthesizes multiple data points to help the specialist understand 'what this means' rather than just 'what it is'.";
        example = "Trigger: Recurring fee questions + low digital usage. Insight: 'Customer likely needs a visual breakdown, not just a policy explanation.'";
        visualType = "insight_panel";
        break;
      case "real_time_health":
        category = "Real-Time Call Health Indicator";
        reasoning = "This fits 'Real-Time Health' because it monitors the interaction's quality or sentiment trends.";
        example = "Trigger: Prolonged silence or negative sentiment trend. Indicator: 'Sentiment is dropping. Consider checking in on the customer.'";
        visualType = "health_gauge";
        break;
      case "post_call_coaching":
        category = "Post-Call Coaching Insight";
        reasoning = "This fits 'Post-Call Coaching' because it offers reflective value after the interaction is complete.";
        example = "Trigger: Call complete. Insight: 'Great job handling the objection! Next time, try acknowledging the concern before explaining the policy.'";
        visualType = "coaching_card";
        break;
      case "preventive_intervention":
        category = "Preventive Intervention";
        reasoning = "This fits 'Preventive Intervention' because the guidance anticipates a negative outcome — such as escalation, repeat contact, or breakdown in trust — and intervenes before it occurs.";
        example = "Trigger: Customer has called 3 times about the same issue + rising frustration. Intervention: 'Escalation risk detected. Summarize prior interactions and offer a concrete next step to prevent repeat contact.'";
        visualType = "preventive_shield";
        break;
      case "opportunity_amplification":
        category = "Opportunity Amplification";
        reasoning = "This fits 'Opportunity Amplification' because the guidance goes beyond baseline resolution to improve the customer's experience — framed as a customer benefit, not a revenue play.";
        example = "Trigger: Issue resolved successfully + customer has unused account features. Suggestion: 'Customer may benefit from enabling automatic alerts to avoid this issue in the future.'";
        visualType = "opportunity_spark";
        break;
      case "knowledge_bridging":
        category = "Knowledge Bridging";
        reasoning = "This fits 'Knowledge Bridging' because it fills a gap in specialist recall or training — surfacing the right policy, process, or best practice at the moment it's needed.";
        example = "Trigger: Specialist navigates to refund flow. Micro-guidance: 'Updated policy (Jan 2026): Refunds over $200 now require supervisor approval. See KB-4421.'";
        visualType = "knowledge_book";
        break;
      default:
        category = "General AI Assistance";
        reasoning = "This use case is strong, but spans multiple categories.";
        example = "A context-aware prompt helping the user navigate the workflow.";
        visualType = "insight_panel";
    }
  } else {
    reasoning = "This use case lacks a clear trigger, actionable outcome, or sufficient value to warrant an AI suggestion. It might be better served by static information, documentation, or standard UI elements.";
    category = "Not Recommended for AI Suggestion";
    example = null;
    visualType = "insight_panel";
  }

  return {
    score: Math.round(normalizedScore),
    isRecommended,
    category,
    reasoning,
    example,
    visualType
  };
}

// =============================================================================
// REGISTER ROUTES
// =============================================================================

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.questions.list.path, (_req, res) => {
    const publicQuestions = QUESTIONS.map(q => ({
      id: q.id,
      text: q.text,
      subtext: q.subtext,
      type: q.type,
      options: q.options.map(o => ({
        id: o.id,
        label: o.label,
        value: o.value
      }))
    }));
    res.json(publicQuestions);
  });

  app.post(api.assessments.create.path, async (req, res) => {
    try {
      const input = api.assessments.create.input.parse(req.body);
      
      const result = evaluateAssessment(input.responses);
      
      const assessment = await storage.createAssessment({
        title: input.title,
        description: input.description,
        answers: input.responses,
        score: result.score,
        category: result.category,
        isRecommended: result.isRecommended,
        reasoning: result.reasoning
      });
      
      res.status(201).json({
        ...assessment,
        example: result.example,
        visualType: result.visualType
      });
      
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.assessments.list.path, async (_req, res) => {
    const list = await storage.listAssessments();
    res.json(list);
  });
  
  app.get(api.assessments.get.path, async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(404).json({ message: "Invalid ID" });
    
    const assessment = await storage.getAssessment(id);
    if (!assessment) {
      return res.status(404).json({ message: "Assessment not found" });
    }
    
    const result = evaluateAssessment(assessment.answers as Record<string, string | string[]>);
    
    res.json({
        ...assessment,
        example: result.example,
        visualType: result.visualType
    });
  });

  return httpServer;
}
