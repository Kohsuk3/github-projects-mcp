import { z } from 'zod';

export const ProjectFieldSchema = z.object({
  id: z.string(),
  name: z.string(),
  dataType: z.enum(['TEXT', 'NUMBER', 'DATE', 'SINGLE_SELECT', 'MULTI_SELECT']),
  options: z.array(z.object({
    id: z.string(),
    name: z.string()
  })).optional()
});

export const ProjectItemSchema = z.object({
  id: z.string(),
  content: z.object({
    id: z.string(),
    title: z.string(),
    body: z.string().optional(),
    state: z.enum(['OPEN', 'CLOSED']).optional(),
    assignees: z.array(z.object({
      login: z.string()
    })).optional(),
    labels: z.array(z.object({
      name: z.string()
    })).optional()
  }),
  fieldValues: z.array(z.object({
    fieldId: z.string(),
    value: z.unknown()
  }))
});

export const ProjectSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string().optional(),
  closed: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  owner: z.object({
    login: z.string()
  }),
  fields: z.array(ProjectFieldSchema),
  items: z.array(ProjectItemSchema).optional()
});

export const CreateProjectItemInputSchema = z.object({
  projectId: z.string(),
  title: z.string(),
  body: z.string().optional(),
  assigneeIds: z.array(z.string()).optional(),
  labelIds: z.array(z.string()).optional(),
  fieldValues: z.record(z.unknown()).optional()
});

export const UpdateProjectItemInputSchema = z.object({
  itemId: z.string(),
  title: z.string().optional(),
  body: z.string().optional(),
  assigneeIds: z.array(z.string()).optional(),
  labelIds: z.array(z.string()).optional(),
  fieldValues: z.record(z.unknown()).optional()
});

export type ProjectField = z.infer<typeof ProjectFieldSchema>;
export type ProjectItem = z.infer<typeof ProjectItemSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type CreateProjectItemInput = z.infer<typeof CreateProjectItemInputSchema>;
export type UpdateProjectItemInput = z.infer<typeof UpdateProjectItemInputSchema>;
