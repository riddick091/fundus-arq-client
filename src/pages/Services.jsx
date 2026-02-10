import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Plus } from 'lucide-react';
import './Services.css';

const servicesData = [
    {
        id: 1,
        title: "Construcción",
        category: "RESIDENCIAL",
        desc: "Ejecución de obra nueva llaves en mano con equipos especializados y los más altos estándares de calidad.",
        mainDesc: "Desde la cimentación hasta los acabados finales.",
        image: "/images/banner1.jpg",
        layout: "large"
    },
    {
        id: 2,
        title: "Renovación de Interiores",
        category: "INTERIOR",
        desc: "Transformamos espacios existentes en ambientes modernos, funcionales y estéticamente superiores.",
        mainDesc: "Diseño y ejecución de reformas integrales.",
        image: "/images/interior.jpg",
        layout: "shifted"
    },
    {
        id: 3,
        title: "Mantenimiento Industrial",
        category: "INDUSTRIAL",
        desc: "Servicios de mantenimiento preventivo y correctivo para naves industriales y grandes superficies.",
        mainDesc: "Gestión técnica de activos inmobiliarios.",
        image: "/images/loft.jpg",
        layout: "large"
    },
    {
        id: 4,
        title: "Diseño y Planificación",
        category: "PROYECTO",
        desc: "Desarrollo de proyectos arquitectónicos desde la conceptualización hasta la documentación técnica.",
        mainDesc: "Arquitectura que inspira y perdura.",
        image: "/images/arq.jpg",
        layout: "shifted"
    }
];

const Services = () => {
    return (
        <div className="services-page">
            <Helmet>
                <title>Servicios | Fundus Arquitectura</title>
                <meta name="description" content="Servicios integrales de arquitectura, construcción y mantenimiento." />
            </Helmet>

            <header className="page-header bg-off-white">
                <div className="container">
                    <h1>Nuestros Servicios</h1>
                    <p>Soluciones integrales para cada etapa de su proyecto.</p>
                </div>
            </header>

            <section className="services-grid-asym">
                <div className="container-wide">
                    {servicesData.map((service, index) => (
                        <motion.div
                            key={service.id}
                            className={`service-asym-item ${service.layout} ${index % 2 !== 0 ? 'reverse' : ''}`}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                        >
                            <div className="service-asym-image">
                                <img src={service.image} alt={service.title} />
                                <div className="service-category">{service.category}</div>
                            </div>

                            <div className="service-asym-info">
                                <div className="service-info-content">
                                    <div className="info-header">
                                        <h3>{service.title}</h3>
                                        <Plus className="plus-icon" size={24} />
                                    </div>
                                    <p className="service-desc-main">{service.desc}</p>
                                    <p className="service-desc-secondary">{service.mainDesc}</p>
                                    <a href="#" className="ver-mas">ver mas <span className="line"></span></a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Services;
