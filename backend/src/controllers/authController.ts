import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../db';
import { registerSchema, loginSchema } from '../schemas/authSchema';

export const register = async (req: Request, res: Response) => {
    try {
        // 1. Validar datos de entrada
        const result = registerSchema.safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({ error: (result.error as any).errors.map((e: any) => e.message) });
        }

        const { email, password, name } = result.data;

        // 2. Verificar si el usuario ya existe
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: 'El usuario ya existe' });
        }

        // 3. Hashear contraseña
        const hashedPassword = await bcrypt.hash(password, 10);

        // 4. Crear usuario
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name,
            },
        });

        // 5. Generar Token (Opcional: Login automático al registrarse)
        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET as string, { expiresIn: '1d' });

        res.status(201).json({ message: 'Usuario registrado exitosamente', token, user: { id: user.id, email: user.email, name: user.name } });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        // 1. Validar datos
        const result = loginSchema.safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({ error: (result.error as any).errors.map((e: any) => e.message) });
        }

        const { email, password } = result.data;

        // 2. Buscar usuario
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        // 3. Verificar contraseña
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        // 4. Generar Token
        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET as string, { expiresIn: '1d' });

        res.json({ message: 'Login exitoso', token, user: { id: user.id, email: user.email, name: user.name } });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};
