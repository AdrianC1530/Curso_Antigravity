import { Response } from 'express';
import prisma from '../db';
import { createProjectSchema, updateProjectSchema } from '../schemas/projectSchema';

// Helper interface for authenticated requests
interface AuthRequest extends Request {
    user?: { userId: string };
}

export const getProjects = async (req: any, res: Response) => {
    try {
        const userId = req.user?.userId;
        const projects = await prisma.project.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' }
        });
        res.json(projects);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener proyectos' });
    }
};

export const createProject = async (req: any, res: Response) => {
    try {
        const result = createProjectSchema.safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({ error: (result.error as any).errors.map((e: any) => e.message) });
        }

        const { title, description, imageUrl, status } = result.data;
        const userId = req.user?.userId;

        const project = await prisma.project.create({
            data: {
                title,
                description,
                imageUrl,
                status,
                userId
            }
        });

        res.status(201).json(project);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al crear proyecto' });
    }
};

export const updateProject = async (req: any, res: Response) => {
    try {
        const { id } = req.params;
        const userId = req.user?.userId;

        // Verify ownership
        const existingProject = await prisma.project.findFirst({
            where: { id, userId }
        });

        if (!existingProject) {
            return res.status(404).json({ error: 'Proyecto no encontrado' });
        }

        const result = updateProjectSchema.safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({ error: (result.error as any).errors.map((e: any) => e.message) });
        }

        const project = await prisma.project.update({
            where: { id },
            data: result.data
        });

        res.json(project);
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar proyecto' });
    }
};

export const deleteProject = async (req: any, res: Response) => {
    try {
        const { id } = req.params;
        const userId = req.user?.userId;

        const existingProject = await prisma.project.findFirst({
            where: { id, userId }
        });

        if (!existingProject) {
            return res.status(404).json({ error: 'Proyecto no encontrado' });
        }

        await prisma.project.delete({ where: { id } });
        res.json({ message: 'Proyecto eliminado exitosamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar proyecto' });
    }
};
