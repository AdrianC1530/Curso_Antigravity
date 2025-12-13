import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getProjects, createProject, deleteProject } from '../services/projectService';
import type { Project } from '../types';
import { Button, Input } from '../components/ui';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Layout, LogOut, Search, FolderOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const DashboardPage = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newProjectTitle, setNewProjectTitle] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {
        try {
            const data = await getProjects();
            setProjects(data);
        } catch (error) {
            console.error('Error loading projects:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateProject = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await createProject({ title: newProjectTitle, status: 'PLANNING' });
            setNewProjectTitle('');
            setIsModalOpen(false);
            loadProjects();
        } catch (error) {
            console.error('Error creating project:', error);
        }
    };

    const handleDeleteProject = async (id: string) => {
        if (window.confirm('¿Estás seguro de eliminar este proyecto?')) {
            try {
                await deleteProject(id);
                loadProjects();
            } catch (error) {
                console.error('Error deleting project:', error);
            }
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const filteredProjects = projects.filter(p =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navbar */}
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center gap-2">
                            <div className="bg-indigo-600 p-2 rounded-lg">
                                <Layout className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold text-gray-900">Antigravity</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="hidden md:flex items-center gap-2 text-sm text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full">
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                {user?.email}
                            </div>
                            <button
                                onClick={handleLogout}
                                className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Cerrar Sesión"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header & Actions */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Mis Proyectos</h1>
                        <p className="text-gray-500">Gestiona y organiza tu portafolio.</p>
                    </div>
                    <div className="flex gap-3 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Buscar proyecto..."
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <Button onClick={() => setIsModalOpen(true)} className="w-auto px-6">
                            <Plus className="w-5 h-5" />
                            <span className="hidden sm:inline">Nuevo</span>
                        </Button>
                    </div>
                </div>

                {/* Content Grid */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                    </div>
                ) : filteredProjects.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
                        <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FolderOpen className="w-10 h-10 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">No hay proyectos aún</h3>
                        <p className="text-gray-500 mb-6">Comienza creando tu primer proyecto.</p>
                        <Button onClick={() => setIsModalOpen(true)} variant="outline" className="w-auto mx-auto">
                            Crear Proyecto
                        </Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <AnimatePresence>
                            {filteredProjects.map((project) => (
                                <motion.div
                                    key={project.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group"
                                >
                                    <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-500 relative">
                                        <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-md px-2 py-1 rounded text-xs font-medium text-white">
                                            {project.status}
                                        </div>
                                    </div>
                                    <div className="p-5">
                                        <h3 className="text-lg font-bold text-gray-900 mb-1">{project.title}</h3>
                                        <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                                            {project.description || 'Sin descripción'}
                                        </p>
                                        <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                                            <span className="text-xs text-gray-400">
                                                {new Date(project.createdAt).toLocaleDateString()}
                                            </span>
                                            <button
                                                onClick={() => handleDeleteProject(project.id)}
                                                className="text-gray-400 hover:text-red-500 transition-colors p-1"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </main>

            {/* Create Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl"
                        >
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Nuevo Proyecto</h2>
                            <form onSubmit={handleCreateProject} className="space-y-4">
                                <Input
                                    placeholder="Título del proyecto"
                                    value={newProjectTitle}
                                    onChange={(e) => setNewProjectTitle(e.target.value)}
                                    autoFocus
                                    required
                                />
                                <div className="flex gap-3 mt-6">
                                    <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>
                                        Cancelar
                                    </Button>
                                    <Button type="submit">
                                        Crear
                                    </Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};
