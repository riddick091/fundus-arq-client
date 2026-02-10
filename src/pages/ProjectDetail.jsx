import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, MapPin, Calendar, Ruler } from 'lucide-react';
import { projectsData } from '../data/projects';

// Swiper imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Lightbox imports
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

import './ProjectDetail.css';

const ProjectDetail = () => {
    const { id } = useParams();
    const project = projectsData.find(p => p.id === parseInt(id));
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    if (!project) {
        return <div className="container" style={{ padding: '5rem' }}>Proyecto no encontrado. <Link to="/proyectos">Volver</Link></div>;
    }

    // Combine main image and gallery for the slider
    const allImages = [project.image, ...(project.gallery || [])].filter(Boolean);

    // Preparation for lightbox slides
    const slides = allImages.map(src => ({ src }));

    const handleImageClick = (idx) => {
        setIndex(idx);
        setOpen(true);
    };

    return (
        <div className="project-detail-page">
            <Helmet>
                <title>{project.title} | Fundus Arquitectura</title>
                <meta name="description" content={project.shortDescription} />
            </Helmet>

            <div className="container hero-controls">
                <Link to="/proyectos" className="back-link"><ArrowLeft size={18} /> Volver a Proyectos</Link>
            </div>

            {/* Header Slider */}
            <div className="project-hero-slider">
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    navigation
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 5000 }}
                    loop={allImages.length > 1}
                    className="mySwiper"
                >
                    {allImages.map((img, idx) => (
                        <SwiperSlide key={idx} onClick={() => handleImageClick(idx)}>
                            <div
                                className="slider-image"
                                style={{ backgroundImage: `url(${img})` }}
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            <div className="container project-container">
                {/* Main Content */}
                <div className="project-content">
                    <header className="project-header">
                        <div className="header-titles">
                            <span className="category-label">{project.category}</span>
                            <h1>{project.title}</h1>
                        </div>
                        <div className="header-meta">
                            <div className="meta-item">
                                <MapPin size={18} />
                                <div>
                                    <span className="meta-label">Ubicación</span>
                                    <span className="meta-value">{project.location}</span>
                                </div>
                            </div>
                            <div className="meta-item">
                                <Calendar size={18} />
                                <div>
                                    <span className="meta-label">Año</span>
                                    <span className="meta-value">{project.year}</span>
                                </div>
                            </div>
                            <div className="meta-item">
                                <Ruler size={18} />
                                <div>
                                    <span className="meta-label">Superficie</span>
                                    <span className="meta-value">{project.m2} m²</span>
                                </div>
                            </div>
                        </div>
                    </header>

                    <div className="description-section">
                        <p>{project.description}</p>
                    </div>

                    {/* Photo Gallery - Optional if already in slider, but user wanted it clickable/expandable */}
                    <div className="gallery-section">
                        <h3>Galería de Obra</h3>
                        <div className="gallery-grid">
                            {allImages.map((img, idx) => (
                                <div key={idx} className="gallery-item" onClick={() => handleImageClick(idx)}>
                                    <img src={img} alt={`${project.title} - ${idx}`} />
                                    <div className="item-overlay">Ver Pantalla Completa</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Blueprints Section */}
                    {project.blueprints && project.blueprints.length > 0 && (
                        <div className="blueprints-section">
                            <h3>Planos y Cortes</h3>
                            <div className="blueprints-grid">
                                {project.blueprints.map((bp, bpIndex) => (
                                    <div key={bpIndex} className="blueprint-item" onClick={() => {
                                        setIndex(allImages.length + bpIndex);
                                        setOpen(true);
                                    }}>
                                        <img src={bp} alt={`Plano ${bpIndex + 1}`} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar Info (Minimized) */}
                <aside className="project-sidebar">
                    <div className="tech-specs">
                        <h3>Ficha Técnica</h3>
                        <ul>
                            {project.specs && project.specs.map((spec, i) => (
                                <li key={i}><strong>{spec.label}:</strong> {spec.value}</li>
                            ))}
                        </ul>
                    </div>
                </aside>
            </div>

            <Lightbox
                open={open}
                close={() => setOpen(false)}
                index={index}
                slides={[...slides, ...(project.blueprints || []).map(src => ({ src }))]}
            />
        </div>
    );
};

export default ProjectDetail;
