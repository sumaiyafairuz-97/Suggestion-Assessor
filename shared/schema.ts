import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
export const assessments = pgTable("assessments", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(), // The use case name being evaluated
  description: text("description"),
  
  // Store the raw Q&A for record keeping
  answers: jsonb("answers").notNull(), 
  
  // The calculated results
  score: integer("score").notNull(),
  category: text("category"), // e.g., "Next Best Action", "Conversational Guidance"
  isRecommended: boolean("is_recommended").notNull(),
  reasoning: text("reasoning"), // "Why this fits"
  
  createdAt: timestamp("created_at").defaultNow(),
});

// === SCHEMAS ===
export const insertAssessmentSchema = createInsertSchema(assessments).omit({ 
  id: true, 
  createdAt: true,
  score: true,           // Calculated on backend
  category: true,        // Calculated on backend
  isRecommended: true,   // Calculated on backend
  reasoning: true        // Calculated on backend
});

// === DOMAIN TYPES ===

// We'll define the structure of the Quiz/Decision flow here so both ends agree
export type QuestionType = 'single_choice' | 'multi_select' | 'boolean' | 'slider';

export interface AnswerOption {
  id: string;
  label: string;
  value: number; // Base weight for generic scoring
  tags?: string[]; // Tags to help determine specific categories (e.g. "risk", "emotion")
}

export interface Question {
  id: string;
  text: string;
  subtext?: string;
  type: QuestionType;
  options: AnswerOption[];
}

export interface AssessmentResult {
  category: string | null;
  isRecommended: boolean;
  score: number;
  reasoning: string;
  example: string | null;
}

// Request/Response types
export type CreateAssessmentRequest = {
  title: string;
  description?: string;
  responses: Record<string, string | string[]>; // questionId -> optionId(s)
};

export type AssessmentResponse = typeof assessments.$inferSelect;
