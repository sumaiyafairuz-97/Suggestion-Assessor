import { z } from 'zod';
import { assessments } from './schema';

// ============================================
// SHARED ERROR SCHEMAS
// ============================================
export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

// ============================================
// API CONTRACT
// ============================================
export const api = {
  questions: {
    list: {
      method: 'GET' as const,
      path: '/api/questions' as const,
      responses: {
        200: z.array(z.object({
          id: z.string(),
          text: z.string(),
          subtext: z.string().optional(),
          type: z.enum(['single_choice', 'multi_select', 'boolean', 'slider']),
          options: z.array(z.object({
            id: z.string(),
            label: z.string(),
            value: z.number(),
          }))
        })),
      },
    },
  },
  assessments: {
    create: {
      method: 'POST' as const,
      path: '/api/assessments' as const,
      input: z.object({
        title: z.string().min(1, "Title is required"),
        description: z.string().optional(),
        responses: z.record(z.string(), z.union([z.string(), z.array(z.string())])),
      }),
      responses: {
        201: z.custom<typeof assessments.$inferSelect>(), // Returns the full assessment with results
        400: errorSchemas.validation,
      },
    },
    list: {
      method: 'GET' as const,
      path: '/api/assessments' as const,
      responses: {
        200: z.array(z.custom<typeof assessments.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/assessments/:id' as const,
      responses: {
        200: z.custom<typeof assessments.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
};

// ============================================
// HELPER
// ============================================
export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
