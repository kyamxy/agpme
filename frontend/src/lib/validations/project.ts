import { z } from 'zod'

export const projectSchema = z.object({
  name: z
    .string()
    .min(1, 'Le nom est requis')
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(100, 'Le nom ne peut pas dépasser 100 caractères'),
  description: z
    .string()
    .max(1000, 'La description ne peut pas dépasser 1000 caractères')
    .optional(),
  startDate: z
    .string()
    .optional()
    .or(z.literal('')),
  endDate: z
    .string()
    .optional()
    .or(z.literal('')),
  color: z
    .string()
    .regex(/^#[0-9A-F]{6}$/i, 'Couleur invalide (format HEX requis)')
    .optional()
    .or(z.literal('')),
  companyId: z
    .string()
    .min(1, 'L\'entreprise est requise'),
})

export type ProjectFormData = z.infer<typeof projectSchema>

export const addProjectMemberSchema = z.object({
  email: z
    .string()
    .min(1, 'L\'email est requis')
    .email('Email invalide'),
  role: z
    .string()
    .min(1, 'Le rôle est requis'),
})

export type AddProjectMemberFormData = z.infer<typeof addProjectMemberSchema>

export const projectFiltersSchema = z.object({
  status: z.string().optional(),
  search: z.string().optional(),
  companyId: z.string().optional(),
})

export type ProjectFiltersData = z.infer<typeof projectFiltersSchema>