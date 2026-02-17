import { z } from 'zod'

export const taskSchema = z.object({
  title: z
    .string()
    .min(1, 'Le titre est requis')
    .min(3, 'Le titre doit contenir au moins 3 caractères')
    .max(200, 'Le titre ne peut pas dépasser 200 caractères'),
  description: z
    .string()
    .max(2000, 'La description ne peut pas dépasser 2000 caractères')
    .optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT'], {
    required_error: 'La priorité est requise',
  }),
  dueDate: z
    .string()
    .optional()
    .or(z.literal('')),
  projectId: z
    .string()
    .min(1, 'Le projet est requis'),
})

export type TaskFormData = z.infer<typeof taskSchema>

export const assignTaskSchema = z.object({
  email: z
    .string()
    .min(1, 'L\'email est requis')
    .email('Email invalide'),
})

export type AssignTaskFormData = z.infer<typeof assignTaskSchema>

export const taskFiltersSchema = z.object({
  status: z.string().optional(),
  priority: z.string().optional(),
  search: z.string().optional(),
  assignedToMe: z.boolean().optional(),
})

export type TaskFiltersData = z.infer<typeof taskFiltersSchema>