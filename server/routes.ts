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
    type: "single_choice",
    options: [
      { id: "decision_point", label: "At a clear decision point", value: 10, tags: ["next_best_action"] },
      { id: "emotion_confusion", label: "When the user sounds confused or frustrated", value: 10, tags: ["conversational_guidance", "real_time_health"] },
      { id: "risk_threshold", label: "When a specific risk or compliance threshold is crossed", value: 10, tags: ["risk_guardrail"] },
      { id: "completion", label: "Only after the task is complete", value: 5, tags: ["post_call_coaching"] },
      { id: "continuous", label: "Continuously, without a specific trigger", value: 0 },
    ]
  },
  {
    id: "missing_guidance_impact",
    text: "What happens if the user does NOT get this guidance?",
    subtext: "Strong suggestions prevent meaningful negative outcomes.",
    type: "single_choice",
    options: [
      { id: "wrong_decision", label: "They may make a wrong or risky decision", value: 10, tags: ["risk_guardrail", "next_best_action"] },
      { id: "compliance_breach", label: "Compliance violation or missing required step", value: 10, tags: ["risk_guardrail"] },
      { id: "longer_resolution", label: "They may take longer to resolve the issue", value: 8, tags: ["next_best_action", "contextual_insight"] },
      { id: "worse_experience", label: "The experience is slightly worse, but manageable", value: 5, tags: ["conversational_guidance"] },
      { id: "nothing", label: "Nothing meaningful changes", value: 0 },
    ]
  },
  {
    id: "system_help_nature",
    text: "What is the system actually helping with?",
    subtext: "This helps determine the category of the suggestion.",
    type: "single_choice",
    options: [
      { id: "next_action", label: "Choosing the next best action", value: 10, tags: ["next_best_action"] },
      { id: "phrasing", label: "Figuring out how to phrase something", value: 8, tags: ["conversational_guidance"] },
      { id: "interpretation", label: "Understanding what a situation means (interpreting data)", value: 8, tags: ["contextual_insight"] },
      { id: "display_data", label: "Simply showing data (Information)", value: 2 },
    ]
  },
  {
    id: "actionability",
    text: "Is there a clear, single action the user should take?",
    type: "single_choice",
    options: [
      { id: "yes_clear", label: "Yes, a specific step or button press", value: 10, tags: ["next_best_action"] },
      { id: "yes_soft", label: "Yes, a general strategy or approach", value: 7, tags: ["contextual_insight", "conversational_guidance"] },
      { id: "no", label: "No, it's just helpful context", value: 3 },
    ]
  },
  {
    id: "specialist_variability",
    text: "Does the value of this guidance change based on specialist experience?",
    subtext: "Personalization strengthens the candidacy of a suggestion.",
    type: "single_choice",
    options: [
      { id: "highly_variable", label: "Critical for new hires, optional for experts", value: 10, tags: ["personalization"] },
      { id: "universal_value", label: "Universally valuable (e.g., safety/compliance)", value: 8 },
      { id: "interference_risk", label: "Might interfere with an expert's flow", value: 2 },
    ]
  },
  {
    id: "customer_outcome_clarity",
    text: "What is the primary customer benefit?",
    subtext: "AI suggestions should explicitly advance customer outcomes.",
    type: "single_choice",
    options: [
      { id: "faster_resolution", label: "Clearer and faster resolution", value: 10, tags: ["next_best_action"] },
      { id: "reduced_frustration", label: "Reduced frustration or anxiety", value: 9, tags: ["conversational_guidance"] },
      { id: "increased_confidence", label: "Increased confidence in the process", value: 8, tags: ["contextual_insight"] },
      { id: "operational_only", label: "Operational efficiency only", value: 5 },
    ]
  },
  {
    id: "data_complexity",
    text: "Does this require combining multiple data points?",
    subtext: "E.g., history + current sentiment + account status.",
    type: "single_choice",
    options: [
      { id: "complex_synthesis", label: "Yes, it synthesizes multiple signals", value: 9, tags: ["contextual_insight", "real_time_health"] },
      { id: "simple_lookup", label: "No, it's a direct 1:1 mapping (If A, then B)", value: 7 },
      { id: "no_data", label: "No data required", value: 5 },
    ]
  },
  {
    id: "timeliness",
    text: "How time-sensitive is this guidance?",
    type: "single_choice",
    options: [
      { id: "critical_moment", label: "Crucial to have at the exact decision moment", value: 10 },
      { id: "within_workflow", label: "Useful anytime during the specific workflow", value: 7 },
      { id: "anytime", label: "Can be reviewed at the end of the day", value: 4, tags: ["post_call_coaching"] },
    ]
  }
];

// Logic to determine category and recommendation
function evaluateAssessment(responses: Record<string, string>) {
  let score = 0;
  const tagCounts: Record<string, number> = {};
  
  // 1. Calculate Score and Count Tags
  Object.entries(responses).forEach(([questionId, optionId]) => {
    const question = QUESTIONS.find(q => q.id === questionId);
    if (!question) return;
    
    const option = question.options.find(o => o.id === optionId);
    if (!option) return;
    
    score += option.value;
    
    if (option.tags) {
      option.tags.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    }
  });

  const maxPossibleScore = 77; // Sum of max values of all 8 questions
  const normalizedScore = (score / maxPossibleScore) * 100;
  
  let isRecommended = normalizedScore > 50; // Threshold for recommendation
  let category = "Information / Tooling"; // Default fallback
  let reasoning = "This use case appears to be more informational than directional.";
  let example = "Show a static card with the relevant account details.";
  let visualType = "insight_panel";

  // 2. Determine Category based on dominant tags
  if (isRecommended) {
    // Sort tags by frequency
    const sortedTags = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]);
    const topTag = sortedTags.length > 0 ? sortedTags[0][0] : null;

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
        example = "Trigger: Frustrated sentiment detected. Suggestion: 'I know this is frustrating. Let’s work through this step-by-step together.'";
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
  
  // GET /api/questions
  app.get(api.questions.list.path, (_req, res) => {
    // Map to the public API shape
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

  // POST /api/assessments
  app.post(api.assessments.create.path, async (req, res) => {
    try {
      const input = api.assessments.create.input.parse(req.body);
      
      // Calculate results
      const result = evaluateAssessment(input.responses);
      
      // Save to DB
      const assessment = await storage.createAssessment({
        title: input.title,
        description: input.description,
        answers: input.responses,
        score: result.score,
        category: result.category,
        isRecommended: result.isRecommended,
        reasoning: result.reasoning
      });
      
      // Return combined DB object + transient result data (like example and visualType)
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

  // GET /api/assessments
  app.get(api.assessments.list.path, async (_req, res) => {
    const list = await storage.listAssessments();
    res.json(list);
  });
  
  // GET /api/assessments/:id
  app.get(api.assessments.get.path, async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(404).json({ message: "Invalid ID" });
    
    const assessment = await storage.getAssessment(id);
    if (!assessment) {
      return res.status(404).json({ message: "Assessment not found" });
    }
    
    // Re-evaluate to get the example text (since we didn't store it)
    // In a real app, you might store the generated example too.
    const result = evaluateAssessment(assessment.answers as Record<string, string>);
    
    res.json({
        ...assessment,
        example: result.example,
        visualType: result.visualType
    });
  });

  return httpServer;
}
