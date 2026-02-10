import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Maximize2, MapPin, Calendar, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { projectsData } from '../data/projects';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import './FeaturedProjects.css';

const FeaturedProjects = () => {
    // We only want to show a few featured projects on home
    const featuredProjects = projectsData.slice(0, 3);

    return (
        <section className="featured-projects-section">
            <div className="container-full">
                <div className="section-header-minimal">
                    <span className="subtitle">EXPLORAR</span>
                    <h2>Proyectos Destacados</h2>
                </div>

                <Swiper
                    modules={[Navigation, Autoplay, EffectFade]}
                    effect="fade"
                    fadeEffect={{ crossFade: true }}
                    spaceBetween={0}
                    slidesPerView={1}
                    loop={true}
                    speed={1000}
                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                    navigation={{
                        nextEl: '.swiper-button-next-custom',
                        prevEl: '.swiper-button-prev-custom',
                    }}
                    className="featured-swiper"
                >
                    {featuredProjects.map((project) => (
                        <SwiperSlide key={project.id}>
                            <div className="featured-project-slide">
                                <div className="project-image-side">
                                    <div
                                        className="image-bg"
                                        style={{ backgroundImage: `url(${project.image})` }}
                                    ></div>
                                    <div className="project-category-tag">{project.category}</div>
                                </div>

                                <div className="project-info-side">
                                    <motion.div
                                        className="project-info-card"
                                        initial={{ opacity: 0, x: 50 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.8 }}
                                    >
                                        <div className="info-card-header">
                                            <h3>{project.title}</h3>
                                            <Plus size={20} className="plus-accent" />
                                        </div>

                                        <p className="project-short-desc">
                                            {project.shortDescription}
                                        </p>

                                        <div className="project-specs-icons">
                                            <div className="spec-icon-item">
                                                <Maximize2 size={18} />
                                                <span>{project.m2} m²</span>
                                            </div>
                                            <div className="spec-icon-item">
                                                <MapPin size={18} />
                                                <span>{project.location}</span>
                                            </div>
                                            <div className="spec-icon-item">
                                                <Calendar size={18} />
                                                <span>{project.year}</span>
                                            </div>
                                        </div>

                                        <div className="info-card-footer">
                                            <Link to={`/proyectos/${project.id}`} className="ver-mas-btn">
                                                VER PROYECTO <span className="btn-line"></span>
                                            </Link>
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Custom Navigation Buttons */}
                <div className="swiper-button-prev-custom">
                    <ChevronLeft size={24} />
                </div>
                <div className="swiper-button-next-custom">
                    <ChevronRight size={24} />
                </div>
            </div>
        </section>
    );
};

export default FeaturedProjects;
