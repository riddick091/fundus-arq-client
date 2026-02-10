import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import ProjectCard from '../components/ProjectCard';
import './Projects.css';

const Projects = () => {
    const [filter, setFilter] = useState('all');

    // Dummy data - In a real app this comes from API
    const projectsData = [
        {
            id: 2,
            title: "Reforma Loft San Telmo",
            location: "CABA",
            m2: 85,
            category: "Remodelación",
            image: "/images/loft.jpg",
            shortDescription: "Puesta en valor de unidad en edificio histórico, recuperando materiales originales."
        },
        {
            id: 3,
            title: "Oficinas Corporativas",
            location: "Vicente López",
            m2: 320,
            category: "Obra Nueva",
            image: "/images/oficinacoorporativa.png",
            shortDescription: "Espacios de trabajo flexibles con integración de tecnología y áreas de relax."
        },
        {
            id: 4,
            title: "Casa del Lago",
            location: "Nordelta",
            m2: 240,
            category: "Obra Nueva",
            image: "/images/casa.jpg",
            shortDescription: "Vivienda moderna con vistas panorámicas al lago y muelle privado."
        },
    ];

    const filteredProjects = filter === 'all'
        ? projectsData
        : projectsData.filter(p => {
            if (filter === 'nueva') return p.category === 'Obra Nueva';
            if (filter === 'remodelacion') return p.category === 'Remodelación' || p.category === 'Refacción';
            return true;
        });

    return (
        <div className="projects-page">
            <Helmet>
                <title>Proyectos | Fundus - Obras y Mantenimiento</title>
                <meta name="description" content="Galería de proyectos de arquitectura, obras nuevas y remodelaciones realizadas por Fundus." />
            </Helmet>

            <div className="page-header">
                <div className="container">
                    <h1>Nuestros Proyectos</h1>
                    <p>Explora nuestra colección de obras y remodelaciones.</p>
                </div>
            </div>

            <div className="container">
                {/* Filters */}
                <div className="filters-container">
                    <button
                        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        Todos
                    </button>
                    <button
                        className={`filter-btn ${filter === 'nueva' ? 'active' : ''}`}
                        onClick={() => setFilter('nueva')}
                    >
                        Obras Nuevas
                    </button>
                    <button
                        className={`filter-btn ${filter === 'remodelacion' ? 'active' : ''}`}
                        onClick={() => setFilter('remodelacion')}
                    >
                        Remodelaciones
                    </button>
                </div>

                {/* Grid */}
                <motion.div layout className="projects-grid">
                    <AnimatePresence>
                        {filteredProjects.map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
};

export default Projects;
