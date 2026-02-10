import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            <Helmet>
                <title>Nosotros | Fundus Arquitectura</title>
                <meta name="description" content="Conoce al equipo de arquitectos liderado por Agustina Di Prinzio y Martín López." />
            </Helmet>

            {/* Premium Hero Section */}
            <section className="about-hero">
                <div className="container-full about-hero-grid">
                    <motion.div
                        className="about-hero-text"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1>Creando Espacios con <br /><span className="italic-serif">Propósito.</span></h1>
                        <p className="hero-subtext">
                            En Fundus, unimos la brecha entre la arquitectura visionaria y el mantenimiento meticuloso.
                            Nuestro estudio se dedica a crear entornos que son tan duraderos como hermosos.
                        </p>
                        <div className="hero-est">
                            <span className="line"></span>
                            <span className="est-text">EST. 2014</span>
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-hero-image-wrap"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                    >
                        <div className="main-hero-img" style={{ backgroundImage: 'url(/images/banner1.jpg)' }}></div>
                        <div className="quote-box">
                            <p>"La arquitectura trata sobre los detalles, pero el mantenimiento trata sobre el legado."</p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Philosophy & Partners Section */}
            <section className="philosophy-section">
                <div className="container">
                    <div className="philosophy-grid">
                        <div className="philosophy-content">
                            <span className="section-label">NUESTRA FILOSOFÍA</span>
                            <h2>El Arte de Construir y Preservar</h2>
                            <div className="philosophy-text">
                                <p>
                                    Liderado por Agustina Di Prinzio y Martín López, Fundus nació de una visión singular:
                                    los edificios no solo deben diseñarse para su primer día, sino para toda su vida útil.
                                    Creemos que el verdadero lujo reside en la armonía entre forma y función, respaldada por un compromiso riguroso con la calidad.
                                </p>
                                <p>
                                    Nuestro equipo reúne una experiencia diversa en diseño residencial, remodelaciones comerciales
                                    y estrategias de mantenimiento especializado. No solo entregamos llaves; aseguramos que cada estructura que tocamos
                                    continúe rindiendo al máximo e inspirando a quienes la habitan.
                                </p>
                            </div>
                        </div>

                        <div className="partners-showcase">
                            <div className="partner-item">
                                <div className="partner-full-img" style={{ backgroundImage: 'url(/images/arq.jpg)' }}></div>
                                <div className="partner-info">
                                    <h3>Agustina Di Prinzio</h3>
                                    <span>SOCIA FUNDADORA & ARQUITECTA PRINCIPAL</span>
                                </div>
                            </div>
                            <div className="partner-item second-partner">
                                <div className="partner-full-img" style={{ backgroundImage: 'url(/images/team1.png)' }}></div>
                                <div className="partner-info">
                                    <h3>Martín López</h3>
                                    <span>SOCIO & JEFE DE OBRA</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Associated Team Section */}
            <section className="team-section bg-warm">
                <div className="container">
                    <div className="section-header centered">
                        <span className="subtitle">EQUIPO</span>
                        <h2>Equipo Asociado</h2>
                        <p className="team-intro">Arquitectos y profesionales que integran nuestra red de colaboración.</p>
                    </div>

                    <div className="partners-grid-simple">
                        <div className="team-card">
                            <div className="team-img" style={{ backgroundImage: 'url(/images/team2.png)' }}></div>
                            <h3>Arq. Sofía Mendieta</h3>
                            <p>Diseño de Interiores</p>
                        </div>
                        {/* More team members can be added here */}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
