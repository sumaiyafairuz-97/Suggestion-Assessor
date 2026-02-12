import { db } from "./db";
import { assessments, type Assessment } from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Assessment Operations
  createAssessment(assessment: typeof assessments.$inferInsert): Promise<Assessment>;
  getAssessment(id: number): Promise<Assessment | undefined>;
  listAssessments(): Promise<Assessment[]>;
}

export class DatabaseStorage implements IStorage {
  async createAssessment(assessment: typeof assessments.$inferInsert): Promise<Assessment> {
    const [created] = await db.insert(assessments).values(assessment).returning();
    return created;
  }

  async getAssessment(id: number): Promise<Assessment | undefined> {
    const [found] = await db.select().from(assessments).where(eq(assessments.id, id));
    return found;
  }

  async listAssessments(): Promise<Assessment[]> {
    return await db.select().from(assessments).orderBy(desc(assessments.createdAt));
  }
}

export const storage = new DatabaseStorage();
