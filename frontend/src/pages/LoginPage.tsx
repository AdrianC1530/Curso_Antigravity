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
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-600 via-indigo-700 to-purple-800 p-4 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-purple-500/30 blur-[100px]" />
                <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-indigo-500/30 blur-[100px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row relative z-10"
            >
                {/* Left Side - Form */}
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative">
                    <div className="mb-8 text-center md:text-left">
                        <h1 className="text-3xl font-bold text-white mb-2">Bienvenido de nuevo 👋</h1>
                        <p className="text-indigo-100">Ingresa tus credenciales para acceder a tu cuenta.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="bg-red-500/20 border border-red-500/50 text-white p-3 rounded-lg text-sm flex items-center gap-2 backdrop-blur-sm"
                            >
                                <span className="w-1.5 h-1.5 bg-red-400 rounded-full" />
                                {error}
                            </motion.div>
                        )}

                        <div className="relative">
                            <Mail className="absolute left-4 top-3.5 text-indigo-200 w-5 h-5" />
                            <Input
                                placeholder="correo@ejemplo.com"
                                type="email"
                                className="pl-11 bg-white/10 border-white/10 text-white placeholder:text-indigo-200/70 focus:bg-white/20 focus:ring-white/50 focus:border-white/30"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-4 top-3.5 text-indigo-200 w-5 h-5" />
                            <Input
                                placeholder="••••••••"
                                type="password"
                                className="pl-11 bg-white/10 border-white/10 text-white placeholder:text-indigo-200/70 focus:bg-white/20 focus:ring-white/50 focus:border-white/30"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 text-indigo-100 cursor-pointer hover:text-white transition-colors">
                                <input type="checkbox" className="rounded border-white/30 bg-white/10 text-indigo-500 focus:ring-indigo-500/50" />
                                Recordarme
                            </label>
                            <a href="#" className="text-indigo-200 font-medium hover:text-white transition-colors">¿Olvidaste tu contraseña?</a>
                        </div>

                        <Button
                            type="submit"
                            isLoading={loading}
                            className="bg-white text-indigo-600 hover:bg-indigo-50 hover:shadow-lg hover:shadow-indigo-500/20 border-none"
                        >
                            <LogIn className="w-5 h-5" />
                            Iniciar Sesión
                        </Button>
                    </form>

                    <p className="mt-8 text-center text-sm text-indigo-200">
                        ¿No tienes una cuenta?{' '}
                        <a href="/register" className="text-white font-semibold hover:underline decoration-2 underline-offset-4">Regístrate gratis</a>
                    </p>
                </div>

                {/* Right Side - Image/Decoration */}
                <div className="hidden md:block w-1/2 bg-black/20 relative overflow-hidden backdrop-blur-sm">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-12 text-center z-10">
                        <div className="w-20 h-20 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 flex items-center justify-center mb-6 shadow-xl">
                            <span className="text-4xl">🚀</span>
                        </div>
                        <h2 className="text-4xl font-bold mb-4 drop-shadow-lg">Curso Antigravity</h2>
                        <p className="text-lg text-white/80 leading-relaxed font-light">
                            "La única forma de aprender a programar es programando."
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};
