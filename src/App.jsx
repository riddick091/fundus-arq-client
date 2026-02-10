import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout title="Inicio | Fundus"><Home /></Layout>} />
        <Route path="/proyectos" element={<Layout title="Proyectos | Fundus"><Projects /></Layout>} />
        <Route path="/proyectos/:id" element={<Layout title="Obra | Fundus"><ProjectDetail /></Layout>} />
        <Route path="/servicios" element={<Layout title="Servicios | Fundus"><Services /></Layout>} />
        <Route path="/nosotros" element={<Layout title="Nosotros | Fundus"><About /></Layout>} />
        <Route path="/contacto" element={<Layout title="Contacto | Fundus"><Contact /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;
