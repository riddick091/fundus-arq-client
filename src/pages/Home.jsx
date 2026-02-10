import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import FeaturedProjects from '../components/FeaturedProjects';
import './Home.css';

const Home = () => {
    const heroSlides = [
        {
            image: '/images/slider3.jpg',
            title: "Arquitectura Contemporánea",
            subtitle: "Diseño y funcionalidad en armonía con el entorno.",
            link: "/proyectos"
        },
        {
            image: '/images/slider2.jpg',
            title: "Remodelaciones Integrales",
            subtitle: "Transformamos espacios existentes en nuevos hogares.",
            link: "/servicios"
        },
        {
            image: '/images/slider1.jpg',
            title: "Diseño de Interiores",
            subtitle: "Detalles que marcan la diferencia en cada ambiente.",
            link: "/proyectos"
        }
    ];

    /* New minimalistic services for Home */
    const specialties = [
        {
            title: "Diseño & Planificación",
            description: "Diseño arquitectónico integral, desde bocetos conceptuales hasta planos técnicos, asegurando que cada detalle se alinee con su visión.",
            icon: (
                <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
                    <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
                    <path d="M2 2l7.5 1.5"></path>
                    <path d="M14 11l-4-4"></path>
                </svg>
            )
        },
        {
            title: "Gestión de Obra",
            description: "Supervisión experta del proceso de construcción, manteniendo los más altos estándares de calidad y cumpliendo estrictamente con los plazos.",
            icon: (
                <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
            )
        },
        {
            title: "Mantenimiento",
            description: "Preservación continua de la integridad arquitectónica mediante mantenimiento profesional y soporte técnico especializado.",
            icon: (
                <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
                </svg>
            )
        }
    ];

    return (
        <div className="home-page">
            {/* Hero Slider */}
            <HeroSlider slides={heroSlides} />

            {/* Specialties Section - New Minimalist Style */}
            <section className="section bg-warm">
                <div className="container-wider">
                    <div className="section-header centered">
                        <span className="subtitle">Especialidades</span>
                        <h2>Nuestros Servicios</h2>
                    </div>

                    <div className="specialties-grid">
                        {specialties.map((item, index) => (
                            <motion.div
                                key={index}
                                className="specialty-item"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                            >
                                <div className="icon-diamond">
                                    <div className="diamond-shape"></div>
                                    <div className="icon-wrap">{item.icon}</div>
                                </div>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="view-more-center">
                        <Link to="/servicios" className="link-underlined">Ver todos los servicios</Link>
                    </div>
                </div>
            </section>

            {/* Parallax Banner Section */}
            <section className="parallax-banner" style={{ backgroundImage: 'url(/images/banner1.jpg)' }}>
                <div className="banner-overlay">
                    <div className="container banner-content">
                        <h2>Arquitectura para la vida</h2>
                        <Link to="/contacto" className="btn btn-outline" style={{ borderColor: 'white', color: 'white', marginTop: '1rem' }}>
                            Contáctanos
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Projects Carousel Section */}
            <FeaturedProjects />
        </div>
    );
};

export default Home;
