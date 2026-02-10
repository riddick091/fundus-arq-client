import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <div className="contact-page">
            <Helmet>
                <title>Contacto | Fundus Arquitectura</title>
                <meta name="description" content="Contacta a Fundus para tu próximo proyecto de arquitectura, obra o mantenimiento." />
            </Helmet>

            <div className="page-header">
                <div className="container">
                    <h1>Hablemos de tu Proyecto</h1>
                    <p>Estamos listos para hacer realidad tus ideas.</p>
                </div>
            </div>

            <div className="container contact-container">
                {/* Contact Info & Map */}
                <div className="contact-info">
                    <div className="info-card">
                        <h3>Información de Contacto</h3>
                        <ul className="info-list">
                            <li>
                                <MapPin className="info-icon" />
                                <div>
                                    <strong>Dirección</strong>
                                    <p>Av. Libertador 1234, CABA</p>
                                </div>
                            </li>
                            <li>
                                <Phone className="info-icon" />
                                <div>
                                    <strong>Teléfono</strong>
                                    <p>+54 9 11 1234 5678</p>
                                </div>
                            </li>
                            <li>
                                <Mail className="info-icon" />
                                <div>
                                    <strong>Email</strong>
                                    <p>info@fundusarq.com</p>
                                </div>
                            </li>
                            <li>
                                <Clock className="info-icon" />
                                <div>
                                    <strong>Horario</strong>
                                    <p>Lun - Vie: 9:00 - 18:00</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="map-container">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13136.066850016401!2d-58.450!3d-34.603!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDM2JzEwLjgiUyA1OMKwMjcnMDAuMCJX!5e0!3m2!1ses-419!2sar!4v1620000000000!5m2!1ses-419!2sar"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            title="Ubicación Fundus"
                        ></iframe>
                    </div>
                </div>

                {/* Contact Form */}
                <motion.div
                    className="contact-form-wrapper"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <h3>Envíanos un mensaje</h3>
                    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="form-group">
                            <label htmlFor="name">Nombre Completo</label>
                            <input type="text" id="name" placeholder="Tu nombre" />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" placeholder="tucorreo@ejemplo.com" />
                        </div>

                        <div className="form-group">
                            <label htmlFor="phone">Teléfono (Opcional)</label>
                            <input type="tel" id="phone" placeholder="+54 11..." />
                        </div>

                        <div className="form-group">
                            <label htmlFor="interest">Estoy interesado en</label>
                            <select id="interest">
                                <option value="obra-nueva">Obra Nueva</option>
                                <option value="remodelacion">Remodelación</option>
                                <option value="mantenimiento">Mantenimiento</option>
                                <option value="otro">Otro</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Mensaje</label>
                            <textarea id="message" rows="5" placeholder="Cuéntanos sobre tu proyecto..."></textarea>
                        </div>

                        <button type="submit" className="btn btn-submit">Enviar Mensaje</button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
