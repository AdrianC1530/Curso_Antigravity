import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { login as loginService } from '../services/authService';
import { Button, Input } from '../components/ui';
import { motion } from 'framer-motion';
import { LogIn, Lock, Mail } from 'lucide-react';

export const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const data = await loginService({ email, password });
            login(data.token, data.user);
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.error || 'Error al iniciar sesión');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl shadow-xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row"
            >
                {/* Left Side - Form */}
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <div className="mb-8 text-center md:text-left">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Bienvenido de nuevo 👋</h1>
                        <p className="text-gray-500">Ingresa tus credenciales para acceder a tu cuenta.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="bg-red-50 text-red-600 p-3 rounded-lg text-sm flex items-center gap-2"
                            >
                                <span className="w-1.5 h-1.5 bg-red-600 rounded-full" />
                                {error}
                            </motion.div>
                        )}

                        <div className="relative">
                            <Mail className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
                            <Input
                                placeholder="correo@ejemplo.com"
                                type="email"
                                className="pl-11"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
                            <Input
                                placeholder="••••••••"
                                type="password"
                                className="pl-11"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
                                <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                                Recordarme
                            </label>
                            <a href="#" className="text-indigo-600 font-medium hover:text-indigo-500">¿Olvidaste tu contraseña?</a>
                        </div>

                        <Button type="submit" isLoading={loading}>
                            <LogIn className="w-5 h-5" />
                            Iniciar Sesión
                        </Button>
                    </form>

                    <p className="mt-8 text-center text-sm text-gray-600">
                        ¿No tienes una cuenta?{' '}
                        <a href="/register" className="text-indigo-600 font-semibold hover:text-indigo-500">Regístrate gratis</a>
                    </p>
                </div>

                {/* Right Side - Image/Decoration */}
                <div className="hidden md:block w-1/2 bg-gradient-to-br from-indigo-600 to-purple-700 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-12 text-center">
                        <h2 className="text-4xl font-bold mb-6">Curso Antigravity 🚀</h2>
                        <p className="text-lg text-indigo-100 leading-relaxed">
                            Desarrolla aplicaciones Full Stack de alto nivel con las mejores prácticas de la industria.
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};
