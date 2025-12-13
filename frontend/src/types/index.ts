export interface Project {
    id: string;
    title: string;
    description?: string;
    imageUrl?: string;
    status: 'PLANNING' | 'IN_PROGRESS' | 'COMPLETED';
    createdAt: string;
}

export interface CreateProjectData {
    title: string;
    description?: string;
    imageUrl?: string;
    status?: 'PLANNING' | 'IN_PROGRESS' | 'COMPLETED';
}
