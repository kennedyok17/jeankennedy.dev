import { FaArrowUp, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

import "./Footer.css";
import logo from "../../assets/logos/logo-jk.png";
import { navigation, siteConfig } from "../../data/portfolio";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-brand">
                    <img src={logo} alt="" width="54" height="54" loading="lazy" />
                    <div><h2>Jean Kennedy</h2><p>Desarrollo de Software · Redes y Telecomunicaciones · Análisis de Datos</p></div>
                </div>

                <nav className="footer-nav" aria-label="Navegación del pie de página">
                    {navigation.filter((item) => item.href !== "#home").map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
                </nav>

                <div className="footer-social" aria-label="Redes profesionales">
                    <a href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub de Jean Kennedy"><FaGithub /></a>
                    <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn de Jean Kennedy"><FaLinkedin /></a>
                    <a href={`mailto:${siteConfig.email}`} aria-label="Correo de Jean Kennedy"><FaEnvelope /></a>
                    <a href="#home" aria-label="Volver arriba"><FaArrowUp /></a>
                </div>
            </div>
            <div className="footer-bottom"><span>Diseñado y desarrollado por Jean Kennedy.</span><span>© {new Date().getFullYear()} Jean Kennedy. Todos los derechos reservados.</span></div>
        </footer>
    );
}

export default Footer;
