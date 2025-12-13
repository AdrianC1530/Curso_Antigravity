import axios from 'axios';
import type { Project, CreateProjectData } from '../types';

const API_URL = 'http://localhost:3000/api/projects';

const getAuthHeader = () => {
    const token = localStorage.getItem('token');
    return { headers: { Authorization: `Bearer ${token}` } };
};

export const getProjects = async (): Promise<Project[]> => {
    const response = await axios.get(API_URL, getAuthHeader());
    return response.data;
};

export const createProject = async (data: CreateProjectData): Promise<Project> => {
    const response = await axios.post(API_URL, data, getAuthHeader());
    return response.data;
};

export const updateProject = async (id: string, data: Partial<CreateProjectData>): Promise<Project> => {
    const response = await axios.put(`${API_URL}/${id}`, data, getAuthHeader());
    return response.data;
};

export const deleteProject = async (id: string): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`, getAuthHeader());
};
