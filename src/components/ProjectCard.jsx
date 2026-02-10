import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Ruler, MapPin } from 'lucide-react';
import './ProjectCard.css';

const ProjectCard = ({ project, index }) => {
    return (
        <motion.div
            className="project-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
        >
            <div className="card-image-wrapper">
                <img src={project.image} alt={project.title} className="card-image" />
                <div className="card-overlay">
                    <Link to={`/proyectos/${project.id}`} className="btn btn-outline card-btn">Ver Obra</Link>
                </div>
                <div className="card-badge">{project.category}</div>
            </div>

            <div className="card-content">
                <h3 className="card-title">{project.title}</h3>
                <div className="card-meta">
                    <div className="meta-item">
                        <MapPin size={16} />
                        <span>{project.location}</span>
                    </div>
                    <div className="meta-item">
                        <Ruler size={16} />
                        <span>{project.m2} m²</span>
                    </div>
                </div>
                <p className="card-desc">{project.shortDescription}</p>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
