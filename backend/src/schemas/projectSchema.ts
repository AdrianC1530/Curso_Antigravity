import { z } from 'zod';

export const createProjectSchema = z.object({
    title: z.string().min(3, 'El título debe tener al menos 3 caracteres'),
    description: z.string().optional(),
    imageUrl: z.string().url('URL de imagen inválida').optional().or(z.literal('')),
    status: z.enum(['PLANNING', 'IN_PROGRESS', 'COMPLETED']).optional(),
});

export const updateProjectSchema = createProjectSchema.partial();
