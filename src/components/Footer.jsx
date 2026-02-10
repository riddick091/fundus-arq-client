import './Footer.css';
import { Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer-minimal">
            <div className="container-full footer-minimal-grid">
                {/* Left side: Copyright */}
                <div className="footer-left">
                    <span className="copyright-text">
                        © 2024 FUNDUS DP STUDIO. TODOS LOS DERECHOS RESERVADOS.
                    </span>
                </div>

                {/* Center: Logo */}
                <div className="footer-center">
                    <div className="footer-logo-minimal">
                        <span className="logo-main">FUNDUS</span>
                        <span className="logo-tag">OBRAS Y MANTENIMIENTO</span>
                    </div>
                </div>

                {/* Right side: Links & Social */}
                <div className="footer-right">
                    <div className="minimal-links">
                        <a href="#" className="min-link">PRIVACIDAD</a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="min-link social-link">
                            <Instagram size={14} /> INSTAGRAM
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="min-link social-link">
                            <Linkedin size={14} /> LINKEDIN
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Layer: Developer Credit */}
            <div className="footer-credit-layer">
                <span className="dev-credit">
                    Diseñado por <a href="https://fenixlabs.io" target="_blank" rel="noopener noreferrer">FenixLabs</a>
                </span>
            </div>
        </footer>
    );
};

export default Footer;
