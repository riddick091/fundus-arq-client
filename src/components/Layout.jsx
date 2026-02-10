import { Helmet, HelmetProvider } from 'react-helmet-async';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children, title = "Fundus - Obras y Mantenimiento", description = "Estudio de arquitectura, obras y mantenimiento." }) => {
    return (
        <HelmetProvider>
            <div className="layout">
                <Helmet>
                    <title>{title}</title>
                    <meta name="description" content={description} />
                </Helmet>
                <Header />
                <main>{children}</main>
                <Footer />
            </div>
        </HelmetProvider>
    );
};

export default Layout;
