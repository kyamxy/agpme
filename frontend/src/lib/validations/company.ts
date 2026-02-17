import { z } from 'zod'

export const companySchema = z.object({
  name: z
    .string()
    .min(1, 'Le nom est requis')
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(100, 'Le nom ne peut pas dépasser 100 caractères'),
  description: z
    .string()
    .max(500, 'La description ne peut pas dépasser 500 caractères')
    .optional(),
  logo: z
    .string()
    .url('URL invalide')
    .optional()
    .or(z.literal('')),
})

export type CompanyFormData = z.infer<typeof companySchema>

export const addMemberSchema = z.object({
  email: z
    .string()
    .min(1, 'L\'email est requis')
    .email('Email invalide'),
  role: z.enum(['COMPANY_ADMIN', 'MANAGER', 'MEMBER'] as const),
})

export type AddMemberFormData = z.infer<typeof addMemberSchema>