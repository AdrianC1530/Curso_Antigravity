import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

import authRoutes from './routes/authRoutes';
import projectRoutes from './routes/projectRoutes';

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);

// Routes
app.get('/', (req, res) => {
    res.json({ message: '🚀 Antigravity API is running!' });
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date() });
});

// Start Server
app.listen(PORT, () => {
    console.log(`\n⚡ Server running on http://localhost:${PORT}`);
});
